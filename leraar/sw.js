// Teacher app's own service worker (scope /leraar/), so its push subscription is separate from the
// student app's (/huiswerk/). Same behaviour: only shows notifications.
importScripts("/huiswerk/sw.js");
