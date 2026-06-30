jQuery(function($){
	"use strict";

	var $window = $(window);
	var $body = $('body');
	var $btPagetop = $('.btPagetop');
	//var $footerSns = $('#footer .sns');
	var $footer = $('#footer');

	var stopScroll = function(ev){
		ev.preventDefault();
	};

	document.addEventListener('touchmove', stopScroll, {passive: false});

	$('#wrap').imagesLoaded({ background: true }, function(){
		$('.loading').fadeOut(function(){
			$('.loading').remove();
			$body.addClass('ready');

			document.removeEventListener('touchmove', stopScroll);
		})
	});

	$window.on('scroll resize', function () {
		var scrollTop = $window.scrollTop();
		
		if (scrollTop > 100) {
			$btPagetop.removeClass('off');
		} else {
			$btPagetop.addClass('off');
		}

	}).trigger('scroll');

	$('a[href^=#]').smoothScroll();
	
	AOS.init();
	
	photoswipeSimplify.init({
		history: false,
		focus: false,
		shareEl: false,
	});
});
