	var textDim = function(text, fontSize) {
		var text = document.createElement("div");
		document.body.appendChild(text);
		text.style.fontSize = fontSize;
		text.style.position = "absolute";
		text.innerHTML = text;
		var dim = {
			width : text.clientWidth,
			height : text.clientHeight
		};
		document.body.removeChild(text);
		text = null;
		return dim;
	};

	var showToast = function(parent, msg) {
		if ((eval(preferences.toasts) == true && eval(vars.modal) == false) 
				|| eval(vars.help) == true || eval(vars.exit) == true) {
			var fontSize;
			var top = "auto";
			var height = "auto";
			var radius = "40px";
			if (preferences.country == "ar") {
				fontSize = "20px";
			} else {
				fontSize = "16px";
			}
			var dimToast = textDim(msg, fontSize);
			console.log("Width of text for toast: " + dimToast.width);
			console.log("Parent node for toast: " + parent);
			var parent = document.getElementById(parent);
			if (parent != null) {
				var node = document.createElement("div");
				node.setAttribute("id", "Toast");
				node.style["min-width"] = (dimToast.width * 1.2) + "px";
				node.style["padding-top"] = top;
				node.style["min-height"] = height;
				node.style["border-radius"] = radius;
				node.style["font-size"] = fontSize;
				var textnode = document.createTextNode(msg);
				node.appendChild(textnode);
				parent.appendChild(node);
				node.className = "show";
				setTimeout(function() {	node.className = node.className.replace("show", ""); }, 3000);
			} else {
				console.log("Error - parent node not found, cannot display toast!!!");
			}
		}
	};
