
var startX = null;
var endX = null;
var startY = null;
var endY = null;
var offset = 100; //at least 100px are a swipe
var swipestart;
var swipeend;
var duration;

var handleMouseEvent = function(event) {
	
	var source = event.srcElement.id;
	console.log("Source = " + source);

	var swipelimit = 500;
	console.log("Event type: " + event.type + ", X = " + event.clientX + ", Y = " + event.clientY);
	if (event.type == "mousedown") {
		startX = event.clientX;
		startY = event.clientY;
		var date = new Date();
		swipestart = date.getTime();
	}
	if (event.type == "mouseup") {
		endX = event.clientX;
		endY = event.clientY;
		var resultX = endX - startX;
		var resultY = endY - startY;
		console.log("X = " + resultX);
		console.log("Y = " + resultY);
		var date = new Date();
		swipeend = date.getTime();
		duration = swipeend - swipestart;
		console.log("Swipe took " + duration + "ms");

		if ((resultX > 0 && resultX > resultY) || (resultX < 0 && resultX < resultY)) {
			if (duration < swipelimit) {
				if (endX > startX + offset) {
					console.log("drag to right");
					openSidebar();
				}
				if (endX < startX - offset ) {
					console.log("drag to left");
					closeSidebar();
				}
			}
		} else {
			if (endY > startY + offset) {
				console.log("drag to bottom");
				resetAll();
			}
			if (endY < startY - offset ) {
				console.log("drag to top");
			}
		}	
	}
};

var handleTouchEvent = function(event) {
	
	var source = event.srcElement.id;
	console.log("Source = " + source);
	
	var swipelimit = 250;
	console.log("Event type: " + event.type);
	if (event.type == "touchstart") {
		if (event.touches.length == 1) {
		//just one finger touched
			startX = event.touches.item(0).clientX;
			startY = event.touches.item(0).clientY;
			var date = new Date();
			swipestart = date.getTime();

		} else {
		//a second finger hit the screen, abort the touch
		start = null;
		}
	}
	if (event.type == "touchend") {
		if (startX != null) {
			endX = event.changedTouches.item(0).clientX;
			endY = event.changedTouches.item(0).clientY;
			var resultX = endX - startX;
			var resultY = endY - startY;
			console.log("X = " + resultX);
			console.log("Y = " + resultY);
			var date = new Date();
			swipeend = date.getTime();
			duration = swipeend - swipestart;
			console.log("Swipe took " + duration + "ms");

			if ((resultX > 0 && resultX > resultY) || (resultX < 0 && resultX < resultY)) {
				if (duration < swipelimit) {
					if (endX > startX + offset) {
						console.log("swipe to right");
						openSidebar();
					}
					if (endX < startX - offset ) {
						console.log("swipe to left");
						closeSidebar();
					}
				}
			} else {
				if (endY > startY + offset) {
					console.log("swipe to bottom");
					resetAll();
				}
				if (endY < startY - offset ) {
					console.log("swipe to top");
				}
			}	
		} 
	}
};

var addEventListeners = function(element) {
	var mouseEvents = [ "click", "dblclick", "mouseup", "mousedown" ];
	var touchEvents = [ "touchstart", "touchend", "touchcancel", "touchmove" ];
	var dragEvents = [ "drag", "dragstart", "dragend", "dragover", "dragenter",
			"dragleave", "drop" ];

	for (var i = 0; i < mouseEvents.length; i++) {
		window.addEventListener(mouseEvents[i], function() {
			handleEvent(event)
		}, false);
		window.addEventListener(touchEvents[i], function() {
			handleEvent(event)
		}, false);
		window.addEventListener(dragEvents[i], function() {
			handleEvent(event)
		}, false);
	}
};

var addMouseEventListener = function(element) {
	var mouseEvents = [ "mousedown", "mouseup" ];
	for (var i = 0; i < mouseEvents.length; i++) {
		window.addEventListener(mouseEvents[i], function() {
			handleMouseEvent(event)
		}, false);
	}
};

var addTouchEventListener = function(element) {
	var touchEvents = [ "touchstart", "touchend" ];
	for (var i = 0; i < touchEvents.length; i++) {
		window.addEventListener(touchEvents[i], function() {
			handleTouchEvent(event)
		}, false);
	}
};

