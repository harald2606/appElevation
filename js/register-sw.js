
console.log('Test availability of Service Worker');
if ('serviceWorker' in navigator) {
console.log('Availabe !!!');
	window.addEventListener('load', () => {
		console.log('Event Listener added !!!');
		navigator.serviceWorker.register('serviceworker.js')
			.then((reg) => {
				console.log('Service worker registered.', reg);
		});
	});
}
