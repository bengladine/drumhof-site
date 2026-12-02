// Web push helpers shared by the student page (index.html) and the teacher page (/leraar/).
// The browser gives a "subscription" (endpoint + keys); we store it in Firestore and
// scripts/push/send.mjs (GitHub Actions) uses it to send notifications.
import { VAPID_PUBLIC } from "./push-config.js";

export const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export const pushSupported = () =>
  !!(VAPID_PUBLIC && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window);
// iPhone: push only works from the home-screen app (iOS 16.4+)
export const needsHomeScreen = () => !!VAPID_PUBLIC && isIOS && !isStandalone;

const keyBytes = b64 => {
  const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - b64.length % 4) % 4));
  return Uint8Array.from(s, c => c.charCodeAt(0));
};

// Default: the worker next to this file (/huiswerk/sw.js)
let SW_URL = new URL("sw.js", import.meta.url).href;
let SW_SCOPE = new URL("./", import.meta.url).href;
export const DEFAULT_SCOPE = SW_SCOPE;
// The teacher page uses its own worker (/leraar/sw.js) so its subscription is separate from the student
// app's: turning student reminders off on the same phone must not switch off the teacher's notifications.
export function useWorker(url) {
  SW_URL = new URL(url, location.href).href;
  SW_SCOPE = new URL("./", SW_URL).href;
}

async function registration() {
  const reg = await navigator.serviceWorker.register(SW_URL, { scope: SW_SCOPE });
  // (serviceWorker.ready only works when the page is inside the worker's scope, so wait here)
  const w = reg.installing || reg.waiting;
  if (!reg.active && w) await new Promise(res => {
    const done = () => { if (w.state === "activated" || w.state === "redundant") res(); };
    w.addEventListener("statechange", done); done();
  });
  return reg;
}

export async function currentSubscription() {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration(SW_SCOPE);
  return reg ? reg.pushManager.getSubscription() : null;
}

// Asks permission (must be called from a tap/click) and returns the subscription
export async function subscribe() {
  if (!pushSupported()) throw new Error("unsupported");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("denied");
  const reg = await registration();
  return (await reg.pushManager.getSubscription()) ||
    reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_PUBLIC) });
}

export async function unsubscribe() {
  const sub = await currentSubscription();
  if (sub) await sub.unsubscribe();
  return sub;
}

// Stable document id per device (same browser = same id, so turning it on again overwrites)
export async function deviceId(sub) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(sub.endpoint));
  return Array.from(new Uint8Array(h)).map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
}

export function subData(sub) {
  const j = sub.toJSON();
  return { endpoint: j.endpoint, keys: { p256dh: j.keys.p256dh, auth: j.keys.auth } };
}
