/*-------------------------------------------
  Plug-in Dummy (Error Bypass)
-------------------------------------------*/
if (typeof $.fn.readmore !== 'function') {
  $.fn.readmore = function() {
    return this;
  };
}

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
$(function() {
  // Panel toggle script
  $('.js-navi').on('click', function(event) {
    event.stopPropagation();
    if ($('#header').hasClass('navOpen')) {
      $('.menu_trigger').trigger('click');
    }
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
    if (state == false) {
      scrollpos = $(window).scrollTop();
      $('#header').addClass('navOpen');
      state = true;
    } else {
      window.scrollTo(0, scrollpos);
      $('#header').removeClass('navOpen');
      state = false;
    }
  });

  $('#header_nav a , .footer .footer_top a').click(function() {
    if (state == true) {
      $('.menu_trigger').trigger("click");
    }
  });

  $(window).on('load resize', function() {
    var breakpoint = 960;
    if (window.innerWidth > breakpoint) {
      $('#header').removeClass('navOpen');
      state = false;
    }
  });
});

/*-------------------------------------------
  smooth scroll
-------------------------------------------*/
$(function() {
  var headerHeight = $('#header .wrap').outerHeight() || 0;
  var urlHash = location.hash;

  if (urlHash) {
    var target = $(urlHash);
    if (target.length) {
      $('body,html').stop().scrollTop(0);
      setTimeout(function() {
        var position = target.offset().top - headerHeight;
        $('body,html').stop().animate({scrollTop: position}, 500);
      }, 100);
    }
  }

  $('a[href^="#"]').click(function() {
    var target = $(this.hash === "" || this.hash === "#" ? 'html' : this.hash);
    if (target.length) {
      var position = target.offset().top - headerHeight;
      $('body,html').stop().animate({scrollTop: position}, 500);
      return false;
    }
  });
});

/*-------------------------------------------
  slider (Total Fix version)
-------------------------------------------*/
$(function() {
  function initSlickWithGuard(selector, dotsSelector, options) {
    $(selector).each(function() {
      var $slider = $(this);
      var $container = $slider.parent();
      var $dotsTarget = $container.find(dotsSelector);

      if ($dotsTarget.length) {
        options.appendDots = $dotsTarget;
      } else {
        options.dots = false;
      }

      $slider.slick(options);

      var $pauseBtn = $container.find(".slick_pause");
      if ($pauseBtn.length) {
        $pauseBtn.addClass("paused").text("再生");
        $pauseBtn.on("click", function() {
          if ($pauseBtn.hasClass("paused")) {
            $slider.slick("slickPlay");
            $pauseBtn.removeClass("paused").text("停止");
          } else {
            $slider.slick("slickPause");
            $pauseBtn.addClass("paused").text("再生");
          }
        });
      }
    });
  }

  initSlickWithGuard('.img_slider', '.js_img_operation', {
    autoplay: true, autoplaySpeed: 3000, cssEase: 'ease', speed: 2500,
    dots: true, arrows: false, dotsClass: 'slick-dots',
    focusOnSelect: false, pauseOnHover: false, pauseOnFocus: false
  });

  initSlickWithGuard('.areainfo_slider', '.js_areainfo_operation', {
    autoplay: false, speed: 2500, dots: true, arrows: true,
    slidesToShow: 1, variableWidth: true, centerMode: true,
    prevArrow: '<button class="slide-arrow prev-arrow"></button>',
    nextArrow: '<button class="slide-arrow next-arrow"></button>',
    responsive: [{ breakpoint: 960, settings: { centerPadding: "0", speed: 1500 } }]
  });

  function responsiveSliders() {
    var width = $(window).width();
    var targets = [
      { sel: '.gourmet_slider', dots: '.js_gourmet_operation' },
      { sel: '.modelcourse_slider', dots: '.js_modelcourse_operation' }
    ];
    targets.forEach(function(item) {
      $(item.sel).each(function() {
        var $s = $(this);
        if (width <= 940) {
          if (!$s.hasClass('slick-initialized')) {
            initSlickWithGuard($s, item.dots, {
              autoplay: false, speed: 1500, dots: true, arrows: true,
              slidesToShow: 1, variableWidth: true, centerMode: true, centerPadding: "0",
              prevArrow: '<button class="slide-arrow prev-arrow"></button>',
              nextArrow: '<button class="slide-arrow next-arrow"></button>'
            });
          }
        } else {
          if ($s.hasClass('slick-initialized')) { $s.slick('unslick'); }
        }
      });
    });
  }
  responsiveSliders();
  $(window).resize(responsiveSliders);

  initSlickWithGuard('.stay_slider', '.js_stay_operation', {
    autoplay: false, speed: 2500, dots: true, arrows: true,
    slidesToShow: 1, variableWidth: true, centerMode: true,
    prevArrow: '<button class="slide-arrow prev-arrow"></button>',
    nextArrow: '<button class="slide-arrow next-arrow"></button>',
    responsive: [{ breakpoint: 960, settings: { centerPadding: "0", speed: 1500 } }]
  });
});

/*-------------------------------------------
  matchHeight
-------------------------------------------*/
$(function() {
  $('.area_list').each(function() { $(this).find('.item .txt_wrap').matchHeight(); });
  $('.areainfo_detail').each(function() { $(this).find('.item .txt_wrap').matchHeight(); });
  $('.areainfo_detail').each(function() { $(this).find('.item .access_wrap').matchHeight(); });
  $('.sec_gourmet').each(function() { $(this).find('.item a').matchHeight(); });
  $('.stay_slider').each(function() { $(this).find('.item').matchHeight(); });
  $('.stay_slider').each(function() { $(this).find('.item .headline').matchHeight(); });
  $('.sec_modelcourse').each(function() { $(this).find('.item .headline').matchHeight(); });
  $('.sec_modelcourse').each(function() { $(this).find('.item .txt_wrap').matchHeight(); });
  $('.sec_modelcourse').each(function() { $(this).find('.item .coursename').matchHeight(); });
});

/*-------------------------------------------
  modal (Reset & Fixed)
-------------------------------------------*/
$(function() {
  $('.popup-image').magnificPopup({
    type: 'image',
    mainClass: 'mfp-fade',
    removalDelay: 300,
    fixedContentPos: true,
    fixedBgPos: true,
    disableOn: function() {
      return $(window).width() <= 960;
    }
  });

  $('.popup-image').on('click', function(e) {
    if ($(window).width() > 960) {
      e.preventDefault();
      return false;
    }
  });
});

/*-------------------------------------------
  js-pagetop
-------------------------------------------*/
$(window).on('load scroll', function() {
  if ($(this).scrollTop() > 100) {
    $('.js-pagetop').fadeIn();
  } else {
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
function css_browser_selector(u) {
  var ua = u.toLowerCase(),
    is = function(t) { return ua.indexOf(t) > -1 },
    e = 'edge', g = 'gecko', w = 'webkit', s = 'safari', o = 'opera', m = 'mobile',
    h = document.documentElement,
    b = [
      (!(/opera|webtv/i.test(ua)) && /msie\s(\d)/.test(ua)) ? ('ie ie' + RegExp.$1) :
      !(/opera|webtv/i.test(ua)) && is('trident') && /rv:(\d+)/.test(ua) ? ('ie ie' + RegExp.$1) :
      is('edge/') ? e :
      is('firefox/2') ? g + ' ff2' :
      is('firefox/3.5') ? g + ' ff3 ff3_5' :
      is('firefox/3.6') ? g + ' ff3 ff3_6' : is('firefox/3') ? g + ' ff3' :
      is('gecko/') ? g :
      is('opera') ? o + (/version\/(\d+)/.test(ua) ? ' ' + o + RegExp.$1 :
        (/opera(\s|\/)(\d+)/.test(ua) ? ' ' + o + RegExp.$2 : '')) :
      is('konqueror') ? 'konqueror' :
      is('blackberry') ? m + ' blackberry' :
      is('android') ? m + ' android' :
      is('chrome') ? w + ' chrome' :
      is('iron') ? w + ' iron' :
      is('applewebkit/') ? w + ' ' + s + (/version\/(\d+)/.test(ua) ? ' ' + s + RegExp.$1 : '') :
      is('mozilla/') ? g : '',
      is('j2me') ? m + ' j2me' :
      is('iphone') ? m + ' iphone' :
      is('ipod') ? m + ' ipod' :
      is('ipad') ? m + ' ipad' :
      is('mac') ? 'mac' :
      is('darwin') ? 'mac' :
      is('webtv') ? 'webtv' :
      is('win') ? 'win' + (is('windows nt 6.0') ? ' vista' : '') :
      is('freebsd') ? 'freebsd' :
      (is('x11') || is('linux')) ? 'linux' : '',
      'js'
    ];
  h.className += ' ' + b.join(' ');
}
css_browser_selector(navigator.userAgent);

/*-------------------------------------------
  header fixed & ImageMap scroll
-------------------------------------------*/
window.addEventListener('load', () => {
  const target = document.querySelector('#header');
  const content = document.querySelector('#nara');
  if (!target || !content) return;

  const updatePosition = () => {
    const headerHeight = target.offsetHeight;
    content.style.marginTop = `-${headerHeight}px`;
    return target.offsetTop;
  };

  let offsetTop = updatePosition();

  window.addEventListener('scroll', () => {
    if (window.scrollY >= offsetTop) {
      target.classList.add('is-fixed');
    } else {
      target.classList.remove('is-fixed');
    }
  }, { passive: true });

  let timeoutId;
  window.addEventListener('resize', () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => { offsetTop = updatePosition(); }, 100);
  });
});

// slick-theme.css 無効化
const slickStyle = document.querySelector('link[href*="slick-theme.css"]');
if (slickStyle) { slickStyle.disabled = true; }

$(function() {
  if (typeof imageMapResizer === 'function') {
    $('map').imageMapResizer();
  }

  $('area[href^="#"]').on('click', function(e) {
    e.preventDefault();
    var speed = 500;
    var target = $($(this).attr("href") == "#" || $(this).attr("href") == "" ? 'html' : $(this).attr("href"));
    var headerHeight = $('#header .wrap').outerHeight() || 0;
    if (target.length) {
      var position = target.offset().top - headerHeight;
      $('body,html').stop().animate({scrollTop: position}, speed, 'swing');
    }
  });

  $('.popup-image').on('click', function(e) {
    if ($(window).width() > 960) { e.preventDefault(); }
  });
});





// 1. 監視の設定（画面中央を判定ラインにする）
const options = {
  root: null, // ブラウザのビューポートを基準にする
  rootMargin: "-50% 0px", // 画面の上半分・下半分を無視し、中央の1線で判定
  threshold: 0
};

// 2. 実行する処理
const callback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // 現在交差しているセクションのIDを取得
      const id = entry.target.getAttribute('id');
      
      // 全てのcurrentクラスを一旦削除
      document.querySelectorAll('.gnavi li').forEach(li => {
        li.classList.remove('current');
      });

      // IDが一致するaタグを持つliにcurrentを付与
      const targetLink = document.querySelector(`.gnavi a[href="#${id}"]`);
      if (targetLink) {
        targetLink.closest('li').classList.add('current');
      }
    }
  });
};

// 3. 監視の開始
const observer = new IntersectionObserver(callback, options);
const targets = document.querySelectorAll('.js-section');
targets.forEach(target => observer.observe(target));
