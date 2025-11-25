
vars.height = window.screen.height;
vars.width = window.screen.width;
console.log("Screen height: " + vars.height);
console.log("Screen width: " + vars.width);

$(document).ready(function() {

	if (checkCookies() != true) {
		openCookies();
	}
	readPreferences();
	window.addEventListener("orientationchange", orientationChanged, false);
	if (navigator.userAgent.includes("Android") || navigator.userAgent.includes("Mobile")) {
		addTouchEventListener(document.getElementById("ElevationContainer"));
	// Process all events since iPad broadcasts MAC OS X	
	} else {
		addMouseEventListener(document.getElementById("ElevationContainer"));
		addTouchEventListener(document.getElementById("ElevationContainer"));		
	}
	resetAll();
	trimContent();
	setLanguage();
	playSound(true, false);
	
	$("#Track").change(function(){
		console.log("Selection complete");
		var gpxfile = document.forms["trackForm"]["Track"].files[0];
		console.log("Filename: " + gpxfile.name);
		readFile(gpxfile);
		$("#Track").val("");
	});
	showToast("ElevationContainer", strings_nls.tlgf);
	ping("https://grogu.spdns.de/favicon.jpg");
//	isServerOnline("https://grogu.spdns.de", "favicon.ico" );
});

var ping = function(request) {

    $("#OMapi").css("visibility", "hidden");
    $("#UPdele").css("visibility", "hidden");
	var started = new Date().getTime();
	var http = new XMLHttpRequest();

	http.open("GET", request, true);
	http.onreadystatechange = function() {
		if (http.readyState == 4) {
			var ended = new Date().getTime();
			var milliseconds = ended - started;
			console.log("ping time: " + milliseconds);
			console.log("Request Status: " + http.status);
			if (http.status == 404) {
				$("#OMapi").css("visibility", "visible");
				$("#UPdele").css("visibility", "visible");
			}	
		}
	}
	try {
		http.send();
	} catch(exception) {
		console.log("HTTP GET Exception !!!");
	}
};

var isServerOnline = function(url, fn) {
    
    $("#OMapi").css("visibility", "hidden");
	var i = new Image( );
    i.src = url + "/" + fn;
    
    i.onload = function() {
		console.log( "server is online!" );
		$("#OMapi").css("visibility", "visible");
	}	
    i.onerror = function() {
		console.log( "server is offline!" );
		$("#OMapi").css("visibility", "hidden");
	}
};

var clearPage = function() {
	location.reload();
};	
	
var removeLinefeed = function(str) {

    let newstr = "";
	var crlf = true;
    if (str.indexOf("\r\n") == -1){
			crlf = false;
	}		
    for (let i = 0; i < str.length; i++) {
        if (!(str[i] == "\n")){
			newstr += str[i];
		} else {
			if (crlf == false) {
				newstr += "\r";
			}	
		}	
	}	
    return newstr;
};

var orientationChanged = function() {
	setTimeout(trimContent, 400);
	switch (window.orientation) {
	case 0:
	case 180:
	showToast("ElevationContainer", strings_nls.tlgf);
		break;
	default:
		break;
	}
};

var trimContent = function() {

	$("#OMapi").css("padding-left", "32px");
	$("#OEapi").css("padding-left", "32px");
	$("#UPdele").css("padding-left", "32px");
	$("#OMmark").css("left", "256px");
	$("#OEmark").css("left", "256px");
	$("#UPmark").css("left", "256px");

	switch (window.orientation) {
	case 0:
	case 180:
		$("#Spacer").css("height", "24px");
		$("#Drawer").css("left", "5%");
		$("#Logo").css("right", "5%");
		$("#About").css("top", "96px");
		$("#Sidebar").css("height", "48%");
		break;
	default:
		$("#Spacer").css("height", "0px");
		$("#Drawer").css("left", "18%");
		$("#Logo").css("right", "18%");
		$("#About").css("top", "52px");
		$("#Sidebar").css("height", "78%");
		break;
	}
};

var openCookies = function() {
	if (eval(vars.modal) != true) {
		Cookies.style.display = "block";
		vars.cookies = true;
		vars.modal = true;
	}
};

var closeCookies = function() {
	Cookies.style.display = "none";
	vars.cookies = false;
	vars.modal = false;
};

var xmlDoc;
var lineNumbers;
var ascending;
var descending;
var trkCount;
var previous;
var cgiTarget = "target="
var cgiOM = "openMeteo";
var cgiOT = "openTopo";
var cgiOE = "openElevation";
var cgiGE = "googleElevation";
var cgiLat = "&latitude="
var cgiLon = "&longitude="
var elevation;
var fileName;

var resetAll = function() {
	$("[id$=ascend]").text("0000");
	$("[id$=descend]").text("0000");
	$("[id$=trkCount]").text("0000");
	$("#OM").prop("checked", false);
	$("#OE").prop("checked", false);
	$("#UP").prop("checked", false);
	ascending = 0;
	descending = 0;
	trkCount = 0;
	previous = 0;
};

var elevationAPI = function(cgiElevationRequest, lineCount) {
	
	console.log(request);
	var request = new XMLHttpRequest();
	request.open("GET", cgiElevationRequest);
	request.addEventListener('load', function(event) {
		if (request.status >= 200 && request.status < 300) {
			var response = request.responseText;
			elevation = response;
//			console.log("Elevation API: " + elevation);
			processLine(lineCount);
		} else {
			console.warn(request.statusText, request.responseText);
		}
	});
	request.send();
};	

var mergeGPX = function() {
	
	var cgiMergeGPXPrefix = "https://grogu.spdns.de/cgi/MergeGPX.exe?";
	var cgiMergeGPXRequest;

	cgiMergeGPXRequest = cgiMergeGPXPrefix + "&fname=" + fileName;
	console.log(cgiMergeGPXRequest);
	var request = new XMLHttpRequest();
	request.open("GET", cgiMergeGPXRequest);
	request.addEventListener('load', function(event) {
		if (request.status >= 200 && request.status < 300) {
			var response = request.responseText;
		} else {
			console.warn(request.statusText, request.responseText);
		}
	});
	request.send();
};	
	
var readFile = function(gpxfile) {

	var cgiPostwritePrefix = "https://grogu.spdns.de/cgi/Postwrite.exe?";
	var cgiPostwriteRequest;

	console.log("Reading File...");
	fileName = gpxfile.name;

	var fileObj = gpxfile;
	var index;
	var lineCount;
	var delay = 100;
	ascending = 0;
	descending = 0;
	trkCount = 0;
	previous = 0;
	console.log("FileName = " + fileName);
	const reader = new FileReader();
//	reader.addEventListener('load', (event) => {
	reader.addEventListener('load', function(event) {

		const result = event.target.result;
		var lines = result;

		if ($("#UP").is(":checked") == true) {

			/* For unknown reason the linefeed character blocks the http request */
		    lines = removeLinefeed(lines);
			lines = lines.trim();
			
			cgiPostwriteRequest = cgiPostwritePrefix + "fname=" + fileName;
			var request = new XMLHttpRequest();
			request.open("POST", cgiPostwriteRequest);
			request.addEventListener('load', function(event) {
				if (request.status >= 200 && request.status < 300) {
					console.log("Post Result: " + request.responseText);
				} else {
					console.warn(request.statusText, request.responseText);
				}
			});
			request.send(lines);
		}

		var parser = new DOMParser();
		xmlDoc = parser.parseFromString(result, "text/xml");
		lineNumbers = xmlDoc.getElementsByTagName("trkpt").length;
		console.log("Number of Elements: " + lineNumbers);
		var lines = result.split("\n");
		console.log("Number of Lines = " + lines.length);
		$("#openFile").css("visibility", "hidden");
		$("#progressContainer").css("visibility", "visible");
		$("#progressIndicator").css("visibility", "visible");
		if ($("#OE").is(":checked") == true) {
			delay = 500;
		} else if ($("#OM").is(":checked") == true) {
			delay = 200;
		}
		getElevation(0);
		for (lineCount = 1; lineCount < lineNumbers; lineCount++) {
			setTimeout(getElevation, lineCount*delay, lineCount);
		}
	});

//	reader.readAsArrayBuffer(fileObj);
	reader.readAsText(fileObj);
	return false;
};

function writeSource(cgiRequest) {
	$.get(cgiRequest, function(responseText) {
	});
};
	
function getElevation(lineCount) {

	var trackpoint;
	var latitude;
	var longitude;
	var cgiElevationPrefix = "https://grogu.spdns.de/cgi/Elevation.exe?";
	var cgiElevationRequest;
	var oePrefix = "https://api.open-elevation.com/api/v1/lookup?locations=";
	var oeRequest;

//	console.log("Linecount: " + lineCount);
	trackpoint = xmlDoc.getElementsByTagName("trkpt")[lineCount];
	latitude = trackpoint.getAttribute("lat");
	longitude = trackpoint.getAttribute("lon");
//	console.log("Latitude =  " + latitude + ", Longitude = " + longitude);
	
	if ($("#OE").is(":checked") == true) {
		/* In case of an update request the CGI module must be called for write access */
		/* Otherwise the request can be handled directly by means of javascript        */ 	
		if ($("#UP").is(":checked") == true) {
			cgiElevationRequest = cgiElevationPrefix + cgiTarget + cgiOE + cgiLat + latitude + cgiLon + longitude + "&fname=" + fileName;
			elevationAPI(cgiElevationRequest, lineCount);
		} else {
			oeRequest = oePrefix + latitude + "%2C" + longitude;
			console.log(oeRequest);
			var request = new XMLHttpRequest();
			request.open("GET", oeRequest);
			request.addEventListener('load', function(event) {
				if (request.status >= 200 && request.status < 300) {
					var response = request.responseText;
					const responseObj = JSON.parse(response);
					elevation = responseObj.results[0].elevation;
					console.log("Open Elevation API: " + elevation);
					processLine(lineCount);
				} else {
					console.warn(request.statusText, request.responseText);
				}
			});
			request.send();
		}	

	} else if ($("#OM").is(":checked") == true) {
		var request = new XMLHttpRequest();
		cgiElevationRequest = cgiElevationPrefix + cgiTarget + cgiOM + cgiLat + latitude + cgiLon + longitude;
		if ($("#UP").is(":checked") == true) {
			cgiElevationRequest = cgiElevationRequest + "&fname=" + fileName;
		}
		console.log(cgiElevationRequest);
		elevationAPI(cgiElevationRequest, lineCount);
	} else {
		elevation = xmlDoc.getElementsByTagName("ele")[lineCount].firstChild.data;
//		console.log("Elevation = " + elevation);
		processLine(lineCount);
	}
};

function processLine(lineCount) {	
	var index;
	var progress;
	var dot;

	if (previous != 0) {
		if (elevation > previous) {
			ascending = ascending + (elevation - previous);
		}
		if (elevation < previous) {
			descending = descending + (previous - elevation);
		}
		index = lineCount + 1;
		trkCount = index.toString();
		if (index < 1000) {
			while (trkCount.length < 4) trkCount = "0" + trkCount;		
		}
		$("[id$=trkCount]").text(trkCount);
		progress = Math.round(index * (240 / lineNumbers));
		$("#progressIndicator").css("width", progress.toString() + "px");
	}
	previous = elevation;			
	if (lineCount == (lineNumbers-1)) {
		console.log("Last Line: " + lineCount);
/*		
		if ($("#UP").is(":checked") == true) {
			mergeGPX();
		}
*/	
		ascending = ascending.toString();
		descending = descending.toString();
		dot = ascending.indexOf(".");
		if (dot != -1) {
			ascending = ascending.substring(0, dot);
		}
		while (ascending.length < 4) ascending = "0" + ascending;		
		dot = descending.indexOf(".");
		if (dot != -1) {
			descending = descending.substring(0, dot);
		}	
		while (descending.length < 4) descending = "0" + descending;		
		console.log("Ascending = " + ascending);
		console.log("Descending = " + descending);
		$("[id$=ascend]").text(ascending);
		$("[id$=descend]").text(descending);
		$("#progressContainer").css("visibility", "hidden");
		$("#progressIndicator").css("width", "0%");
		$("#progressIndicator").css("visibility", "hidden");
		if ($("#UP").is(":checked") == true) {
			showToast("ElevationContainer", strings_nls.dlgpx);
			$("#buttonYes").css("visibility", "visible");
			$("#buttonNo").css("visibility", "visible");
			setTimeout(showGPX, 5000);
		} else {
			$("#openFile").css("visibility", "visible");
		}		
	}	
};

var toClipboard = function(str) {
   var elem = document.createElement('textarea');
   elem.value = str;
   elem.setAttribute('readonly', '');
   elem.style = {position: 'absolute', left: '-9999px'};
   document.body.appendChild(elem);
   elem.select();
   document.execCommand('copy');
   document.body.removeChild(elem);
};

var showGPX = function() {
	$("#buttonYes").css("visibility", "hidden");
	$("#buttonNo").css("visibility", "hidden");
	$("#openFile").css("visibility", "visible");
};

var	downloadFile = function() {

	var cgiDownloadPrefix = "https://grogu.spdns.de/GPX/";
	var cgiDownloadRequest;

	mergeGPX();
	$("#buttonYes").css("background", "#888888");
	setTimeout(function (){
		$("#buttonYes").css("background", "#cccccc");
	}, 2000);
	var newFile = fileName.substring(0, fileName.lastIndexOf("."));
	cgiDownloadRequest = cgiDownloadPrefix + newFile + "(new).gpx";
	console.log(cgiDownloadRequest);
	setTimeout(toClipboard, 2000, cgiDownloadRequest);
	setTimeout(showToast, 5000, "ElevationContainer", strings_nls.dlctc);
//	showToast("ElevationContainer", strings_nls.dlctc);
};

var openFile = function() {
	$("#Track").trigger( "click" );
	return false;
};

var openAbout = function() {
	closeSidebar();
	About.style.display = "block";
	vars.about = true;
	vars.modal = true;
};

var closeAbout = function() {
	About.style.display = "none";
	vars.about = false;
	vars.modal = false;
	resetAll();
};

var openSidebar = function() {
	if (eval(vars.modal) != true) {
		Sidebar.style.width = "224px";
		$("#Sidebar").focus();
		vars.sidebar = true;
		vars.modal = true;
	}
};

var closeSidebar = function() {
	Sidebar.style.width = "0px";
	vars.sidebar = false;
	vars.modal = false;
};

var openSettings = function() {
	closeSidebar();
	Settings.style.display = "block";
	setToggles();
	vars.settings = true;
	vars.modal = true;
};

var closeSettings = function() {
	Settings.style.display = "none";
	playSound(true, false);
	vars.settings = false;
	vars.modal = false;
};

var storeSettings = function() {
	preferences.country = $("input[name='country']:checked").val();
	preferences.toasts = $("#Toasts").is(":checked");
	preferences.sound = $("#Sound").is(":checked");
	storePreferences();
	setLanguage();
	closeSettings();
};

var showHelp = function() {
	vars.help = true;
	closeSidebar();
	showToast("ElevationContainer", strings_nls.hics);
	vars.help = false;
};

var showExit = function() {
	vars.exit = true;
	closeSidebar();
	showToast("ElevationContainer", strings_nls.cttea);
	vars.exit = false;
};

var playSound = function(play, immediate) {
	if (eval(immediate) == true) {
		var sound = $("#Sound").is(":checked");
		if (sound == true) {
			Posada.play();
		} else {
			Posada.pause();
		}
	} else {
		if (eval(play) == true && eval(preferences.sound) == true) {
			Posada.play();
		} else {
			Posada.pause();
		}
	}
};

var setToggles = function() {
	$("#Toasts").prop("checked", eval(preferences.toasts));
	$("#Sound").prop("checked", eval(preferences.sound));
	console.log("Set Toggles");
};

var logObject = function(obj, objName) {
if (objName == undefined) {
	console.log("print all properties of an object...")
	} else {
		console.log("print all properties of object '" + objName + "'")
	}
	var objPropValue;
	for ( var objPropName in obj) {
		objPropValue = obj[objPropName]
		if (typeof objPropValue == "object") {
			console.log('prop(' + objPropName + '):');
			var obj2 = objPropValue;
			for ( var objPropName2 in obj2) {
				objPropValue2 = obj2[objPropName2]
				console.log('  prop(' + objPropName2 + ') value(' + objPropValue2 + ')');
			}
		} else {
			console.log('prop(' + objPropName + ') value(' + objPropValue + ')');
		}
	}
	console.log('...end of property list')
};
