// utf-8

/* reload */
function checkBreakpoint() {
	var device;
	var width = window.innerWidth;
	if (960 <= width) {
	device = 'pc';
	} else if (768 <= width && width < 960) {
	device = 'pc';
	} else if (480 <= width && width < 768) {
	device = 'sp';
	} else if (width < 480) {
	device = 'sp';
	}
	return device;
}
$(function() {
	var timer = false;
	var device = checkBreakpoint();
	$(window).on('load resize', function(e) {
	if (e.type == 'resize' && device != checkBreakpoint()) {
	  if (timer !== false) {
	    clearTimeout(timer);
	  }
	  timer = setTimeout(function() {
	    location.reload();
	    return false;
	  }, 200);
	}
	});
});

/* pagetop */
function scrollPageTop(target) {
	var $target = $(target);
	$target.click(function() {
	$('body, html').stop(true, true).animate({
		  'scrollTop': 0
		}, 500);
		return false;
	});
}
$(function() {
	scrollPageTop('.pagetop');
});

/* display after scroll */
function displayAfterScroll(target) {
	var $target = $(target);
	var log = 0;
	$target.hide();
	//
	$(window).scroll(function() {
	var isValid = ($(this).scrollTop() > 100) ? 1 : 0;
	if (log != isValid) {
	  if (isValid == 1) {
	    $target.fadeIn(500);
	  } else {
	    $target.fadeOut(500);
	  }
	}
	log = isValid;
	});
}
$(function() {
	displayAfterScroll('.pagetop');
});

/* smooth scroll */
function smoothScroll(target, height) {
	var $target = ($(target).get(0)) ? $(target) : $('html');
	var position = $target.offset().top - height;
	$('body, html').animate({
		'scrollTop': position
	}, 500, 'swing');
}
$(window).on('load', function() {
	// out page
	var target = location.hash;
	if (target != '') {
		var height = (checkBreakpoint() == 'sp') ? $('header').height() : 0;
		smoothScroll(target, height);
	}
	// in page
	$("a[href^='#']").on('click', function() {
		var target = $(this).attr('href');
		var height = (checkBreakpoint() == 'sp') ? $('header').height() : 0;
		smoothScroll(target, height);
		return false;
	});
});


// ヘッダースクロールで変化
$(window).scroll(function(){
  var top = $("#support").offset().top;
  var position = top - $(window).height();
  var bottom = $("footer").offset().top;
  var position_b = bottom - $(window).height();

  if($(window).scrollTop() > position){
		$('.site-header').addClass('header-change');
  }else{
		$('.site-header').removeClass('header-change');
  }
	// フッターで非表示
  if($(window).scrollTop() > position_b){
		$('.site-header').css({'display': 'none'});
  }else{
		$('.site-header').css({'display': 'block'});
  }
})

// pagetop
$(window).scroll(function(){
  var bottom = $("footer").offset().top;
  var position_b = bottom - $(window).height();

	// フッターで位置変更
  if($(window).scrollTop() > position_b){
		$('.pagetop').addClass('pagetop_footer');
  }else{
		$('.pagetop').removeClass('pagetop_footer');
  }
})


/* menu */
function hamburgerMenu(button, target) {
	$('#screen, ' + button).click(function() {
		toggleHamburgerMenu(button, target);
	});
	$(target + ' a').click(function() {
		toggleHamburgerMenu(button, target);
	});
}
function toggleHamburgerMenu(button, target) {
	$(button + ' .icon').toggleClass('active');
	$('body').toggleClass('wrap');
	$(target).slideToggle().toggleClass('open');
		$screen = $('#screen');
	if ($(target).hasClass('open')) {
		$screen.fadeIn(500);
	} else {
		$screen.fadeOut(500);
	}
}
$(function() {
		hamburgerMenu('.btn-open,.btn-close,.icon-close,.service_list > li > label');
});


//------------------------------------------------------------------------------
/* other */
$(function() {

	// replace image
	if (checkBreakpoint() == 'pc') { // sp only
	$('.lang').each(function() {
		$('.lang li p').addClass('open')
	});
	}
	// accordion
	$('.open').click(function() {
		$(this).toggleClass('close open').next().slideToggle(200);
	});

	// phone number img
	var ua = navigator.userAgent;
	if (ua.indexOf('iPhone') > 0 && ua.indexOf('iPod') == -1 || ua.indexOf('Android') > 0 && ua.indexOf('Mobile') > 0 && ua.indexOf('SC-01C') == -1 && ua.indexOf('A1_07') == -1) {
	$('.tel-link img').each(function() {
		var alt = $(this).attr('alt');
		$(this).wrap($('<a>').attr('href', 'tel:' + alt.replace(/-/g, '')));
	});
	}

	// replace image
	if (checkBreakpoint() == 'sp') { // sp only
	$('.spimg img').each(function() {
		$(this).attr('src', $(this).attr('src').replace('_pc', '_sp'));
	});
	}

	if (checkBreakpoint() == 'sp') { // sp only
		$('#main').each(function() {
			$('header').before($('#lang'));
		});
	}


});
