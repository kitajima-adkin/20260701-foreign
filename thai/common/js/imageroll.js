
function disable(){
	var img1o = new Image();  img1o.src = "../common/image/menu1o.gif";
	var img1 = new Image(); img1.src = "../image/menu1.gif";
	var img2o = new Image();  img2o.src = "../image/menu2o.gif";
	var img2 = new Image(); img2.src = "../image/menu2.gif";
	var img3o = new Image();  img3o.src = "../image/menu3o.gif";
	var img3 = new Image(); img3.src = "../image/menu3.gif";
	var img4o = new Image();  img4o.src = "../image/menu4o.gif";
	var img4 = new Image(); img4.src = "../image/menu4.gif";


	// onMouse‚Ìˆ— 
	function On(name) { 
		if (document.images) { 
			document.images[name].src = eval(name + 'o.src'); 
		} 
	}

	// offMouse‚Ìˆ— 
	function Off(name) { 
		if (document.images) { 
			document.images[name].src = eval(name + '.src'); 
		} 
	}

}