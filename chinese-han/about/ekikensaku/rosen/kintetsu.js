function winOpen(url,target,width,height) {
	param = 'SCROLLBARS=1,RESIZABLE=1,WIDTH='+width+',HEIGHT='+height;
	winObj = window.open(url,target,param);
	winObj.focus();
	//return false;
}

function wOpen(url){
	target ="_rosen";
	width  =660;
	height =240;
	winOpen(url,target,width,height)
	
}

function changeRadio(nm) {
	if (nm == 0) {
		document.myFORM.SF_R.checked = true;
		document.myFORM.ST_R.checked = false;
	} else {
		document.myFORM.SF_R.checked = false;
		document.myFORM.ST_R.checked = true;

	}
}

function setData(theData) {
	fc = document.myFORM.myFunc.value;//時刻表か乗り換えか？
	if (fc == 'norikae') {
		sr = document.myFORM.SF_R.checked;
		if (sr) {
			document.myFORM.sf.value = theData;
			document.myFORM.SF_R.checked = false;
			document.myFORM.ST_R.checked = true;
		} else {
			document.myFORM.st.value = theData;
			document.myFORM.SF_R.checked = true;
			document.myFORM.ST_R.checked = false;
		}
	} else {
			document.myFORM.sf.value = theData;
	}
	document.body.scrollTop = 0;
}