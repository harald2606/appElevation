var preferences = {
		country : "en", 
		toasts : true,
		sound : true
};

var storePreferences = function() {
	setCookie("preferences.country", preferences.country, 10);
	setCookie("preferences.toasts", preferences.toasts, 10);
	setCookie("preferences.sound", preferences.sound, 10);
};

var readPreferences = function() {
	if (getCookie("preferences.country") != false) {
		preferences.country = getCookie("preferences.country");
		console.log("Country = " + preferences.country);
		preferences.toasts = getCookie("preferences.toasts");
		console.log("Toasts = " + preferences.toasts);
		preferences.sound = getCookie("preferences.sound");
		console.log("Sound = " + preferences.sound);
	} else {
		console.log("No storedPreferences found...using Default");
		storePreferences();
	}
};

var vars = {
		height : 0,
		width : 0,
		modal : false,
		sidebar : false,
		settings : false,
		about : false,
		cookies : false,
		help : false,
		exit : false,
		controls : false
};
