	/*-------------------------------------------
    No transition animation when loading screen
	-------------------------------------------*/
		$("body").addClass("preload");
		$(window).on('load pageshow', function() {
			$("body").removeClass("preload");
		});
	
	
	/*-------------------------------------------
    header menu
	-------------------------------------------*/
	$(function(){

	// Panel toggle script
	$('.js-navi').on('click', function(event) {
		event.stopPropagation();

		// If the hamburger menu is open, close it.る
		if ($('#header').hasClass('navOpen')) {
			$('.menu_trigger').trigger('click');
		}

		// Panel opening/closing process
		$(this).toggleClass('is-active');
		$(this).parents('.btn_langage').find('.panel').slideToggle('is-active');
	});

	$(document).on('click', function(event) {
		if (!$(event.target).closest('.btn_langage').length) {
			$('.btn_langage .panel').slideUp();
			$('.js-navi').removeClass('is-active');
		}
	});

	// Hamburger menu script
	var state = false;
	var scrollpos;

	$('.menu_trigger').click(function() {
		if(state == false) {
			scrollpos = $(window).scrollTop();
			//$('body').addClass('fixed').css({'top': -scrollpos});
			$('#header').addClass('navOpen');
			state = true;
		} else {
			//$('body').removeClass('fixed').css({'top': 0});
			window.scrollTo( 0 , scrollpos );
			$('#header').removeClass('navOpen');
			state = false;
		}
	});

	$('#header_nav a , .footer .footer_top a').click(function(){
		if(state == true) {
			$('.menu_trigger').trigger("click");
		}
	});

	$(window).on('load resize', function() {
		var breakpoint = 960;
		if (window.innerWidth > breakpoint) {
			//$('body').removeClass('fixed').css({'top': 0});
			$('#header').removeClass('navOpen');
			state = false;
		}
	});

});


/*-------------------------------------------
  smooth scroll
-------------------------------------------*/
$(function(){
  var headerHeight = $('#header .wrap').outerHeight();
  var urlHash = location.hash;
  if(urlHash) {
      $('body,html').stop().scrollTop(0);
      setTimeout(function(){
        var target = $(urlHash);
        var position = target.offset().top - headerHeight;
        $('body,html').stop().animate({scrollTop:position}, 500);
      }, 100);
  }
  $('a[href^="#"]').click(function() {
      var target = $(this.hash);
      var position = target.offset().top - headerHeight;
      $('body,html').stop().animate({scrollTop:position}, 500);
      return false;
  });
});



/*-------------------------------------------
  slider
-------------------------------------------*/
/* img slider */
$(function(){
	function sliderSetting(){
			$('.img_slider').each(function () {
					var slider = $(this);

					slider.slick({
							autoplay: true,
							autoplaySpeed: 3000,
							cssEase: 'ease',
							speed: 2500,
							dots: true,
							arrows: false,
							dotsClass: 'slick-dots',
							focusOnSelect: false,
							pauseOnHover: false,
							pauseOnFocus: false,
							appendDots: slider.parent().find('.js_img_operation'),
					});

					// Add play/pause button functionality
					slider.parent().find(".slick_pause").addClass("paused").text("再生");
					slider.parent().find(".slick_pause").on("click", function() {
							var button = $(this);
							if(button.hasClass("paused")){
									slider.slick("slickPlay");
									button.removeClass("paused").text("停止");
							} else {
									slider.slick("slickPause");
									button.addClass("paused").text("再生");
							}
					});
			});
	}
	sliderSetting();
});

/* areainfo slider */
$(function(){
	$('.areainfo_slider').slick({
			autoplay: false,
			autoplaySpeed: 3000,
			cssEase: 'ease',
			speed: 2500,
			dots: true,
			arrows: true,
			slidesToShow: 1,
			variableWidth: true,
			focusOnSelect: false,
			pauseOnHover: false,
			pauseOnFocus: false,
			centerMode: true,
			prevArrow: '<button class="slide-arrow prev-arrow"></button>',
			nextArrow: '<button class="slide-arrow next-arrow"></button>',
			responsive: [{
					breakpoint: 960,
					settings: {
						centerPadding: "0",
						speed: 1500,
					}
			}],
			appendDots: $('.areainfo_slider').parent().find('.js_areainfo_operation'),
	});

	// Add play/pause button functionality
	$('.areainfo_slider').parent().find(".slick_pause").addClass("paused").text("再生");
	$('.areainfo_slider').parent().find(".slick_pause").on("click", function() {
			var button = $(this);
			var slider = $('.areainfo_slider');
			if(button.hasClass("paused")){
					slider.slick("slickPlay");
					button.removeClass("paused").text("停止");
			} else {
					slider.slick("slickPause");
					button.addClass("paused").text("再生");
			}
	});
});


/* gourmet slider */
$(function() {
	function sliderSetting() {
		var width = $(window).width();

		$('.gourmet_slider').each(function() {
			var slider = $(this);

			if (width <= 940) {
				slider.slick({
					autoplay: false,
					autoplaySpeed: 3000,
					cssEase: 'ease',
					speed: 2500,
					dots: true,
					arrows: true,
					slidesToShow: 1,
					variableWidth: true,
					focusOnSelect: false,
					pauseOnHover: false,
					pauseOnFocus: false,
					centerMode: true,
					centerPadding: "0",
					prevArrow: '<button class="slide-arrow prev-arrow"></button>',
					nextArrow: '<button class="slide-arrow next-arrow"></button>',
					responsive: [{
							breakpoint: 960,
							settings: {
								speed: 1500,
							}
					}],
					appendDots: slider.parent().find('.js_gourmet_operation'),
				});

				// Add play/pause button functionality for this slider
				slider.parent().find(".slick_pause").addClass("paused").text("再生");
				slider.parent().find(".slick_pause").on("click", function() {
					var button = $(this);
					if (button.hasClass("paused")) {
						slider.slick("slickPlay");
						button.removeClass("paused").text("停止");
					} else {
						slider.slick("slickPause");
						button.addClass("paused").text("再生");
					}
				});
			} else {
				// Unslick if width is greater than 960
				if (slider.hasClass('slick-initialized')) {
					slider.slick('unslick');
				}
			}
		});
	}

	// Initial setting
	sliderSetting();

	// Re-run on window resize
	$(window).resize(function() {
		sliderSetting();
	});
});


/* stay slider */
$(function(){
	$('.stay_slider').slick({
			autoplay: false,
			autoplaySpeed: 3000,
			cssEase: 'ease',
			speed: 2500,
			dots: true,
			arrows: true,
			slidesToShow: 1,
			variableWidth: true,
			focusOnSelect: false,
			pauseOnHover: false,
			pauseOnFocus: false,
			centerMode: true,
			prevArrow: '<button class="slide-arrow prev-arrow"></button>',
			nextArrow: '<button class="slide-arrow next-arrow"></button>',
			responsive: [{
					breakpoint: 960,
					settings: {
						centerPadding: "0",
						speed: 1500,
					}
			}],
			appendDots: $('.stay_slider').parent().find('.js_stay_operation'),
	});

	// Add play/pause button functionality
	$('.stay_slider').parent().find(".slick_pause").addClass("paused").text("再生");
	$('.stay_slider').parent().find(".slick_pause").on("click", function() {
			var button = $(this);
			var slider = $('.stay_slider');
			if(button.hasClass("paused")){
					slider.slick("slickPlay");
					button.removeClass("paused").text("停止");
			} else {
					slider.slick("slickPause");
					button.addClass("paused").text("再生");
			}
	});
});


/* modelcourse slider */
$(function() {
	function sliderSetting() {
		var width = $(window).width();

		$('.modelcourse_slider').each(function() {
			var slider = $(this);

			if (width <= 940) {
				slider.slick({
					autoplay: false,
					autoplaySpeed: 3000,
					cssEase: 'ease',
					speed: 1500,
					dots: true,
					arrows: true,
					slidesToShow: 1,
					variableWidth: true,
					focusOnSelect: false,
					pauseOnHover: false,
					pauseOnFocus: false,
					centerMode: true,
					centerPadding: "0",
					prevArrow: '<button class="slide-arrow prev-arrow"></button>',
					nextArrow: '<button class="slide-arrow next-arrow"></button>',
					appendDots: slider.parent().find('.js_modelcourse_operation'),
				});

				// Add play/pause button functionality for this slider
				slider.parent().find(".slick_pause").addClass("paused").text("再生");
				slider.parent().find(".slick_pause").on("click", function() {
					var button = $(this);
					if (button.hasClass("paused")) {
						slider.slick("slickPlay");
						button.removeClass("paused").text("停止");
					} else {
						slider.slick("slickPause");
						button.addClass("paused").text("再生");
					}
				});
			} else {
				// Unslick if width is greater than 960
				if (slider.hasClass('slick-initialized')) {
					slider.slick('unslick');
				}
			}
		});
	}

	// Initial setting
	sliderSetting();

	// Re-run on window resize
	$(window).resize(function() {
		sliderSetting();
	});
});


/*-------------------------------------------
  matchHeight
-------------------------------------------*/
$(function() {
	$('.area_list .item .txt_wrap').matchHeight();
	$('.areainfo_detail .item .txt_wrap').matchHeight();
	$('.areainfo_detail .item .access_wrap').matchHeight();
	$('.sec_gourmet .item a').matchHeight();
	$('.stay_slider .item').matchHeight();
	$('.stay_slider .item .headline').matchHeight();
	//$('.stay_slider .item .txt_wrap').matchHeight();
	//$('.stay_slider .item .access_wrap').matchHeight();
	//$('.slider .item .txt_wrap').matchHeight();
	$('.sec_modelcourse .item .headline').matchHeight();
	$('.sec_modelcourse .item .txt_wrap').matchHeight();
	$('.sec_modelcourse .item .coursename').matchHeight();
});


/*-------------------------------------------
  modal
-------------------------------------------*/
$(window).on('load',function(){
$('.popup-image').magnificPopup({
  type: 'image',
  mainClass: 'mfp-fade',
  removalDelay: 300,
  fixedContentPos: true,
  fixedBgPos: true,
  image: {	
  cursor: null, 
  titleSrc: 'title'
  }
});
});  


/*-------------------------------------------
  js-pagetop
-------------------------------------------*/
$(window).on('load scroll', function(){
  if($(this).scrollTop() > 100) {
      $('.js-pagetop').fadeIn();
  }else{
      $('.js-pagetop').fadeOut();
  }
});

$('.js-pagetop').on('click', function(event) {
    event.preventDefault();
    $('html, body').animate({scrollTop: 0}, 500);
});


/*-------------------------------------------
  css swicher
-------------------------------------------*/
function css_browser_selector(u){
  var ua=u.toLowerCase(),
  is=function(t){return ua.indexOf(t)>-1},
  e='edge',g='gecko',w='webkit',s='safari',o='opera',m='mobile',
  h=document.documentElement,
  b=[
    ( !(/opera|webtv/i.test(ua)) && /msie\s(\d)/.test(ua))? ('ie ie'+RegExp.$1) :
      !(/opera|webtv/i.test(ua)) && is('trident') && /rv:(\d+)/.test(ua)? ('ie ie'+RegExp.$1) :
      is('edge/')? e:
      is('firefox/2')?g+' ff2':
      is('firefox/3.5')? g+' ff3 ff3_5' :
      is('firefox/3.6')?g+' ff3 ff3_6':is('firefox/3')? g+' ff3' :
      is('gecko/')?g:
      is('opera')? o+(/version\/(\d+)/.test(ua)? ' '+o+RegExp.$1 :
      (/opera(\s|\/)(\d+)/.test(ua)?' '+o+RegExp.$2:'')) :
      is('konqueror')? 'konqueror' :
      is('blackberry')?m+' blackberry' :
      is('android')?m+' android' :
      is('chrome')?w+' chrome' :
      is('iron')?w+' iron' :
      is('applewebkit/')? w+' '+s+(/version\/(\d+)/.test(ua)? ' '+s+RegExp.$1 : '') :
      is('mozilla/')? g:
      '',
      is('j2me')?m+' j2me':
      is('iphone')?m+' iphone':
      is('ipod')?m+' ipod':
      is('ipad')?m+' ipad':
      is('mac')?'mac':
      is('darwin')?'mac':
      is('webtv')?'webtv':
      is('win')? 'win'+(is('windows nt 6.0')?' vista':''):
      is('freebsd')?'freebsd':
      (is('x11')||is('linux'))?'linux':
      '',
      'js'];
  c = b.join(' ');
  h.className += ' '+c;
  return c;
};
css_browser_selector(navigator.userAgent);

