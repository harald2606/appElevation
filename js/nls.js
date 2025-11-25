
var strings_nls;

var strings_en = {
	about : "About",
	settings : "Settings",
	help : "Help",
	exit : "Exit",
	language : "Language",
	messages : "Messages",
	sound : "Sound",
	apply: "Apply",
	cancel : "Cancel",
	about1 : "Cross Platform Elevation Analyzer",
	about2: "Created by Yoda",
	about3: "&#0169; All Rights Reseved",
	tlgf: "Tap to Load GPX File",
	cttea: "Close Tab to exit App",
	dlgpx: "Download Result File?",
	dlctc: "Download Link copied to Clipboard",
	hics: "Help is coming soon..."
};

var strings_de = {
	about : "&Uuml;ber",
	settings : "Optionen",
	help : "Hilfe",
	exit : "Ende",
	language : "Sprache",
	messages : "Hinweise",
	sound : "Sound",
	apply: "Speichern",
	cancel : "Abbrechen",
	about1 : "Multiplattform Elevation Analyzer",
	about2: "Entwickelt von Yoda",
	about3: "&#0169; Alle Rechte Vorbehalten",
	tlgf: "Zum Laden GPX antippen",
	cttea: "Zum Verlassen Tab schliessen",
	dlgpx: "Das Ergebnis herunterladen?",
	dlctc: "Download Link in die Zwischenablage kopiert",
	hics: "Hilfe kommt bestimmt bald..."
	};

var strings_it = {
	about : "Questo",
	settings : "Optioni",
	help : "Aiuto",
	exit : "Uscita",
	language : "Lingua",
	messages : "Messaggi",
	sound : "Suono",
	apply: "Applicare",
	cancel : "Annulla",
	about1 : "Multipiattaforma Elevation Analyzer",
	about2: "Sviluppato da Yoda",
	about3: "&#0169; Tutti i Diritti riservati",
	tlgf: "Toccare GPX per iniziare",
	cttea: "Chiudi la scheda per uscire",
	dlgpx: "scaricare il risultato?",
	dlctc: "Link per il download copiato negli appunti",
	hics: "Aiuto disponibile a breve..."
};

var strings_ar = {
	about : "حول",
	settings : "الإعدادات",
	help : "النجدة",
	exit : "خروج",
	language : "اختيار اللغة",
	messages : "الإخطارات",
	sound : "صوت",
	apply: "تنطبق",
	cancel : "إلغاء",
	about1 : "حاسبة الارتفاع متعددة المنصات",
	about2: "تم إنشاؤها بواسطة يودا",
	about3: "&#0169; كل الحقوق محفوظة",
	tlgf: "انقر لبدء الفيديو",
	cttea: "إغلاق علامة التبويب للخروج",
	dlgpx: "تنزيل النتيجة؟",
	dlctc: "تم نسخ رابط التنزيل إلى الحافظة",
	hics: "ستتوفر المساعدة قريبًا"
};

var labels = [
	"label",
	"about",
	"settings",
	"help",
	"exit",
	"language",
	"messages",
	"sound",
	"apply",
	"cancel",
	"about1",
	"about2",
	"about3"
];

var setLanguage = function() {
	console.log("Set Language Parts");
	console.log("Country = " + preferences.country);
	$("#" + preferences.country).prop("checked", true);
	strings_nls = eval("strings_" + preferences.country);

	/* Serve html templates */
	for (var i = 0; i < labels.length; i++) {
		$("#" + labels[i]).html(strings_nls[labels[i]]);
	}
	$("#settingsheader").html(strings_nls.settings);
};

var setLabel = function(name, value) {
	console.log("setting " + name + " to: " + value);
	strings_nls[name] = value;
};

var getLabel = function(name) {
	if (name == "*") {
		return strings_nls;
	} else {
		return strings_nls[name];
	}
};


var init = function(preferences) {
	preferences = preferences;
};


