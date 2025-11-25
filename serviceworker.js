var cacheName = 'yoda-cache-v2';
var filesToCache = ['index.html',
					'serviceworker.js',
					'audio/SantanaPosada.mp3',
					'css/about.css',
					'css/cookies.css',
					'css/settings.css',
					'css/sidebar.css',
					'css/style.css',
					'css/toast.css',
					'img/colors.jpg',
					'img/drawer.png',
					'img/exit.png',
					'img/help.png',
					'img/gpx72.png',
					'img/settings.png',
					'img/yoda.png',
					'img/yoda96.png',
					'img/yoda72.png',
					'img/yoda128.png',
					'img/yoda144.png',
					'img/yoda152.png',
					'img/yoda192.png',
					'img/yoda256.png',
					'img/yoda384.png',
					'img/yoda512.png',
					'js/app.js',
					'js/cookies.js',
					'js/events.js',
					'js/nls.js',
					'js/preferences.js',
					'js/register-sw.js',
					'js/toast.js',
					'jquery/css/jquery.mobile-1.4.5.css',
					'jquery/css/jquery.mobile-1.4.5.min.css',
					'jquery/js/jquery.mobile-1.4.5.js',
					'jquery/js/jquery.mobile-1.4.5.min.js',
					'jquery/js/jquery.mobile-1.5.0-rc1.js',
					'jquery/js/jquery.mobile-1.5.0-rc1.min.js',
					'jquery/js/jquery-3.4.1.js',
					'jquery/js/jquery-3.4.1.min.js',
					'lib/ionic/bower.json',
					'lib/ionic/css/ionic.css',
					'lib/ionic/css/ionic.min.css',
					'lib/ionic/fonts/ionicons.eot',
					'lib/ionic/fonts/ionicons.svg',
					'lib/ionic/fonts/ionicons.ttf',
					'lib/ionic/fonts/ionicons.woff',
					'lib/ionic/js/ionic.bundle.js',
					'lib/ionic/js/ionic.bundle.min.js',
					'lib/ionic/js/ionic.js',
					'lib/ionic/js/ionic.min.js',
					'lib/ionic/js/ionic-angular.js',
					'lib/ionic/js/ionic-angular.min.js',
					'lib/ionic/scss/_action-sheet.scss',
					'lib/ionic/scss/_animations.scss',
					'lib/ionic/scss/_backdrop.scss',
					'lib/ionic/scss/_badge.scss',
					'lib/ionic/scss/_bar.scss',
					'lib/ionic/scss/_button.scss',
					'lib/ionic/scss/_button-bar.scss',
					'lib/ionic/scss/_checkbox.scss',
					'lib/ionic/scss/_form.scss',
					'lib/ionic/scss/_grid.scss',
					'lib/ionic/scss/_items.scss',
					'lib/ionic/scss/_list.scss',
					'lib/ionic/scss/_loading.scss',
					'lib/ionic/scss/_menu.scss',
					'lib/ionic/scss/_mixins.scss',
					'lib/ionic/scss/_modal.scss',
					'lib/ionic/scss/_platform.scss',
					'lib/ionic/scss/_popover.scss',
					'lib/ionic/scss/_popup.scss',
					'lib/ionic/scss/_progress.scss',
					'lib/ionic/scss/_radio.scss',
					'lib/ionic/scss/_range.scss',
					'lib/ionic/scss/_refresher.scss',
					'lib/ionic/scss/_reset.scss',
					'lib/ionic/scss/_scaffolding.scss',
					'lib/ionic/scss/_select.scss',
					'lib/ionic/scss/_slide-box.scss',
					'lib/ionic/scss/_slides.scss',
					'lib/ionic/scss/_spinner.scss',
					'lib/ionic/scss/_tabs.scss',
					'lib/ionic/scss/_toggle.scss',
					'lib/ionic/scss/_transitions.scss',
					'lib/ionic/scss/_type.scss',
					'lib/ionic/scss/_util.scss',
					'lib/ionic/scss/_variables.scss',
					'lib/ionic/scss/ionic.scss',
					'lib/ionic/scss/tsconfig.json',
					'lib/ionic/scss/ionicons/_ionicons-font.scss',
					'lib/ionic/scss/ionicons/_ionicons-icons.scss',
					'lib/ionic/scss/ionicons/_ionicons-variables.scss',
					'lib/ionic/scss/ionicons/ionicons.scss']; 

// The install handler takes care of precaching the resources we always need.
self.addEventListener('install', (event) => {
// Precache assets on install
event.waitUntil(caches.open(cacheName)
		.then((cache, response) => {
			console.log("ServiceWorker: install event cache");		
			return cache.addAll(filesToCache);
		})
		.then(() => {
			console.log("ServiceWorker: install event skip");		
			return self.skipWaiting();
		})
	);
});

// The activate handler takes care of cleaning up old caches.
self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys().then(keyList => {
			console.log("ServiceWorker: activate event");		
			return Promise.all(keyList.map(key => { 
				if (key !== cacheName) {
					return cache.delete(key);
				}
			}));
		})
	);
    return self.clients.claim();
});

// The fetch handler serves responses for same-origin resources from a cache.
// If no response is found, it populates the runtime cache with the response
// from the network before returning it to the page.
self.addEventListener('fetch', (event) => {
	event.respondWith(
		caches.match(event.request)
		.then((response) => {
			console.log("ServiceWorker: fetch event");		
			return response || fetch(event.request);
		})
	);
});
