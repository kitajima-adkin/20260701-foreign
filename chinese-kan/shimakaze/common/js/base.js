// UTF-8
/**
 * scrollsmoothly.js
 * Copyright (c) 2008 KAZUMiX
 * http://d.hatena.ne.jp/KAZUMiX/20080418/scrollsmoothly
 * Licensed under the MIT License:
 * http://www.opensource.org/licenses/mit-license.php
 *
*/

(function(){var easing=0.25;var interval=20;var d=document;var targetX=0;var targetY=0;var targetHash="";var scrolling=false;var splitHref=location.href.split("#");var currentHref_WOHash=splitHref[0];var incomingHash=splitHref[1];var prevX=null;var prevY=null;addEvent(window,"load",init);function init(){setOnClickHandler();if(incomingHash){if(window.attachEvent&&!window.opera){setTimeout(function(){scrollTo(0,0);setScroll("#"+incomingHash)},50)}else{scrollTo(0,0);setScroll("#"+incomingHash)}}}function addEvent(eventTarget,eventName,func){if(eventTarget.addEventListener){eventTarget.addEventListener(eventName,func,false)}else{if(window.attachEvent){eventTarget.attachEvent("on"+eventName,function(){func.apply(eventTarget)})}}}function setOnClickHandler(){var links=d.links;for(var i=0;i<links.length;i++){var link=links[i];var splitLinkHref=link.href.split("#");if(currentHref_WOHash==splitLinkHref[0]&&d.getElementById(splitLinkHref[1])){addEvent(link,"click",startScroll)}}}function startScroll(event){if(event){event.preventDefault()}else{if(window.event){window.event.returnValue=false}}setScroll(this.hash)}function setScroll(hash){var targetEle=d.getElementById(hash.substr(1));if(!targetEle){return}var ele=targetEle;var x=0;var y=0;while(ele){x+=ele.offsetLeft;y+=ele.offsetTop;ele=ele.offsetParent}var maxScroll=getScrollMaxXY();targetX=Math.min(x,maxScroll.x);targetY=Math.min(y,maxScroll.y);targetHash=hash;if(!scrolling){scrolling=true;scroll()}}function scroll(){var currentX=d.documentElement.scrollLeft||d.body.scrollLeft;var currentY=d.documentElement.scrollTop||d.body.scrollTop;var vx=(targetX-currentX)*easing;var vy=(targetY-currentY)*easing;var nextX=currentX+vx;var nextY=currentY+vy;if((Math.abs(vx)<1&&Math.abs(vy)<1)||(prevX===currentX&&prevY===currentY)){scrollTo(targetX,targetY);scrolling=false;location.hash=targetHash;prevX=prevY=null;return}else{scrollTo(parseInt(nextX),parseInt(nextY));prevX=currentX;prevY=currentY;setTimeout(function(){scroll()},interval)}}function getDocumentSize(){return{width:Math.max(document.body.scrollWidth,document.documentElement.scrollWidth),height:Math.max(document.body.scrollHeight,document.documentElement.scrollHeight)}}function getWindowSize(){var result={};if(window.innerWidth){var box=d.createElement("div");with(box.style){position="absolute";top="0px";left="0px";width="100%";height="100%";margin="0px";padding="0px";border="none";visibility="hidden"}d.body.appendChild(box);var width=box.offsetWidth;var height=box.offsetHeight;d.body.removeChild(box);result={width:width,height:height}}else{result={width:d.documentElement.clientWidth||d.body.clientWidth,height:d.documentElement.clientHeight||d.body.clientHeight}}return result}function getScrollMaxXY(){if(window.scrollMaxX&&window.scrollMaxY){return{x:window.scrollMaxX,y:window.scrollMaxY}}var documentSize=getDocumentSize();var windowSize=getWindowSize();return{x:documentSize.width-windowSize.width,y:documentSize.height-windowSize.height}}}());


/* --------------------------------------------------------------------------
last update: 09/06/16
created by edo.
This script attach the rollover effect to image on 'imgover' class.
This is distributed by the MIT license.
URL: http://css-eblog.com/
----------------------------------------------------------------------------- */

(function(){function b(){if(!document.getElementById){return}var g=new Array();var c;var j=document.getElementsByTagName("img");for(var e=0;e<j.length;e++){if(j[e].className=="imgover"){var h=j[e].getAttribute("src");var d=h.substring(h.lastIndexOf("."),h.length);var f=h.replace(d,"_over"+d);j[e].setAttribute("hsrc",f);g[e]=new Image();g[e].src=f;j[e].onmouseover=function(){c=this.getAttribute("src");this.setAttribute("src",this.getAttribute("hsrc"))};j[e].onmouseout=function(){if(!c){c=this.getAttribute("src").replace("_over"+d,d)}this.setAttribute("src",c)}}}}try{window.addEventListener("load",b,false)}catch(a){window.attachEvent("onload",b)}})();


/*
 * fixHeight - jQuery Plugin
 *
 * Author Koji Kimura @ STARRYWORKS inc.
 * http://www.starryworks.co.jp/
 *
 * Licensed under the MIT License
 *
 */

(function(b){function j(a){a=b(a);if(a.data("fixHeightChildrenGroups"))return a.data("fixHeightChildrenGroups");var e=[],c=a.find(".fixHeightChild");c.length&&e.push(c);c=a.find("*[class*='fixHeightChild']:not(.fixHeightChild)");if(c.length){var f={};c.each(function(){var a=b(this).attr("class").split(" "),c,e=a.length,d;for(c=0;c<e;c++)if(d=a[c].match(/fixHeightChild[a-z0-9_-]+/i))(d=d.toString())&&(f[d]=d)});for(var d in f)e.push(a.find("."+d))}e.length||(c=a.children(),c.length&&e.push(c));a.data("fixHeightChildrenGroups",
e);g.push(a);return e}function k(){h||(h=!0,d=b(document).append('<div style="position:absolute;left:-9999px;top:-9999px;">s</div>'),setInterval(b.checkFixHeight,1E3),b(window).resize(b.checkFixHeight),b.checkFixHeight(),b(window).load(function(){b.checkFixHeight(!0)}))}var h=!1,g=[],i=0,d;b.fn.fixHeight=function(){this.each(function(){var a=j(this);b.each(a,function(){var a=b(this);if(a.filter(":visible").length){var c=[],d=0;a.each(function(){if(d!=b(this).position().top)b(c).sameHeight(),c=[],
d=b(this).position().top;c.push(this)});c.length&&b(c).sameHeight()}})});k();return this};b.checkFixHeight=function(a){typeof d!="undefined"&&!(d.height()==i&&a!==!0)&&(i=d.height(),b(g).fixHeight())};b.fn.sameHeight=function(){var a=0;this.css("height","auto");this.each(function(){b(this).height()>a&&(a=b(this).height())});return this.height(a)}})(jQuery);jQuery(document).ready(function(){$(".fixHeight").fixHeight()});


$(function(){
	// 透明度マウスオーバー
	$(".opover").hover(function(){ $(this).fadeTo(100,0.6);},function(){$(this).fadeTo(100,1);});
	
	// 現在地表示
	var id = $("body").attr("id");
	$("#gnav li."+id).addClass("now");	
	$("#gnav li.now img").css("opacity",0);
	
	// 多言語ボタン
	$("#langbtn").mouseover(function(){
		$("#langbox").css("display","block");
		});
		$("#langbtn").mouseout(function(){
		$("#langbox").css("display","none");
	});
});

//アコーディオン
$(function(){
    $("dl#tnav > dt").click(function(){
        if($(this).is(".open")){
            $("+dd",this).slideToggle("fast");
            $(this).removeClass("open");
        }
        else{
            $("+dd",this).slideToggle("fast");
            $(this).addClass("open");
        }
    }).next().hide()		    
});