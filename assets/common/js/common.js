var com_breakPoint_cont = 1200;
var com_breakPoint_tb = 768;
var com_breakPoint_sp = 480;
var widthFlag = "";
$(function() {
  var eveTimer = null;
  var responsiveFlag = false;

  //widow幅共通
  function_smoothScroll();
  //windowごとに分岐のあるイベント
  $(window).on("load", function() {
    function_txtCount();
    function_accordion();
    function_backToTop();
    function_tab();
    function_randomShow();

    $(".passZoneCont").colorbox({
      inline: true,
      maxWidth: "90%",
      maxHeight: "90%",
      opacity: 0.7
    });

    $(".iframeSp").colorbox({
      width: "98%",
      height: "98%",
      iframe: true,
      fixed:true
    });
    $(".iframePc").colorbox({
      width: "70%",
      height: "80%",
      iframe: true
    });

    $(".loading-anime")
      .find(".loadingMap")
      .addClass("loadEnd");
    $(".loading-anime")
      .delay(2000)
      .fadeOut(700);
    $("body:not(.top) .kvArea .kvSlide").slick({
      autoplay: true,
      autoplaySpeed: 5500,
      speed: 1500,
      fade: true
    });
    $(".p-passtypeArea .passBox .passInner").heightLine();
    $(".howto-howto .l-gridWrap .elem .c-title_sM").matchHeight();
    $(".limitedexpress-ticket .p-linkWrap a").heightLine({
      minWidth: 768
    });
    $(".howto .c-textBox").heightLine();
    $(".wifi .otherLink .c-picBox").heightLine();
    $(".mouseover").each(function() {
      var src_off = $(this)
        .find("img")
        .attr("src");
      var src_on = src_off.replace("_off", "_on");
      $("<img />").attr("src", src_on);
      $(this).hover(
        function() {
          $(this)
            .find("img")
            .attr("src", src_on);
        },
        function() {
          $(this)
            .find("img")
            .attr("src", src_off);
        }
      );
    });

    $(".mapLink a").hover(
      function(e) {
        var linkClass = $(this).attr("class");
        var linkClassFind = $(".mapBg #japan-map").find("." + linkClass);
        // console.log(linkClassFind);
        $(linkClassFind).attr("class", function(index, classNames) {
          return classNames + " -active";
        });
      },
      function(e) {
        $(".mapBg #japan-map .item").attr("class", function(index, classNames) {
          return classNames.replace(" -active", "");
        });
      }
    );

    var findGallery = $("main").find("#spotGallery");
    if (findGallery.length) {
      // View a list of images
      // var gallery = new Viewer(document.getElementById("spotGallery"));
      var img = document.getElementById("spotGallery");
      var viewer = new Viewer(img, {
        navbar: false, //画像のサムネイルの表示
        title: [1, img === "${image.alt}"],
        keyboard: true, //キーボードによる操作を有効に
        movable: false, //画像の移動可能にするかどうか
        rotatable: false, //画像の回転を可能にするかどうか
        toolbar: true,
        tooltip: false,
        transition: true //ポップアップ時のアニメーション有無
      });
    }

    $("img[usemap]").rwdImageMaps();
    function_spotReadMore();
  });

  // ウインドウの横幅を保持
  var currentWidth = window.innerWidth;
  window.addEventListener("resize", function() {
    if (currentWidth == window.innerWidth) {
      return;
    }
    // 横幅を更新
    currentWidth = window.innerWidth;
    // alert("ウインドウがリサイズしました。");
    function_spotReadMore();
  });

  $(window).on("load resize", function() {
    clearTimeout(eveTimer);
    eveTimer = setTimeout(function() {
      function_navOther();
      $(".container").css({
        "margin-top": 0 + "px"
      });
      // $(".p-subMenuArea .subMenuSlider .cardBox-title").heightLine();

      function_subMenuSlider();
      // function_headerFix();

      if (
        window.matchMedia("(max-width:" + com_breakPoint_cont + "px)")
          .matches &&
        widthFlag != "sp"
      ) {
        function_nav_sp();
        function_navOther_setting();
        // console.log("widthFlagsp");
      }
      if (
        window.matchMedia("(min-width:" + com_breakPoint_cont + "px)")
          .matches &&
        widthFlag != "pc"
      ) {
        function_nav_pc();
        function_navOther_setting();
        // console.log("widthFlagpc");

        // ページ内に.archiveList-cardが存在した場合
        // if ($('.archiveList-card').size()) {}
      }
    }, 300);
  });
});

/* navOther
----------------------------------------------------------------------------*/
function function_navOther_setting() {
  // var navLinkH = $(".menuWrap").height();
  var navLinkH = jQuery(".languageChange").offset().top + 51; // グローバルメニューの位置

  $(".languageChange .list").css({
    top: navLinkH + "px",
    height: "auto",
    "overflow-y": "visible"
  });
}

function function_navOther() {
  // //touchstartに対応してたらtouchstart、してなければclick
  // var mytap = window.ontouchstart === null ? "touchstart" : "click";

  $(".languageChange .pulldown").off("click");
  $(".languageChange .pulldown").on("click", function(event) {
    var pos = $(this).offset();
    // var posL = pos.left;
    // var findMenu = $(this).next(".list");
    // var menuWidthOrigin = $(findMenu).width();
    // var thisWidth = menuWidthOrigin / 2 - 5;
    // var findBefore = $(findMenu).find(":before");
    var thisWidthOrigin = $(this).width();
    var thisWidth02 = thisWidthOrigin / 2;
    // $(findBefore).css({
    // 	left: posL + thisWidth02
    // });
    if (
      $(".languageChange .pulldown")
        .not(this)
        .hasClass("is_Open")
    ) {
      $(".languageChange .pulldown").removeClass("is_Open");
      $(".languageChange .list")
        .stop(true)
        .slideUp();
    }
    if ($(this).hasClass("is_Open")) {
      $(this).removeClass("is_Open");
      $(this)
        .next(".list")
        .stop(true)
        .slideUp();
    } else {
      $(this).addClass("is_Open");
      $(this)
        .next(".list")
        .stop(true)
        .delay(350)
        .slideDown(400);
    }
    // console.log("other click");
    return false;
  });
}

/* function_nav_sp
----------------------------------------------------------------------------*/
function function_nav_sp() {
  widthFlag = "sp";
  headerHeight = $(".l-header").outerHeight(); //
  navigationHeight = $(window).innerHeight() - headerHeight;

  function handleTouchMove(event) {
    event.preventDefault();
  }
  var navFlag = "";

  $(".l-navigation").css({
    top: headerHeight,
    height: navigationHeight
  });
  $(".first_level.-subOn").off("mouseover mouseleave");
  $(".menu-trigger").on("click", function() {
    // console.log("ok");
    if ($(this).hasClass("active")) {
      navFlag = "";
      //スクロールする
      // document.removeEventListener("touchmove", handleTouchMove, {
      //   passive: false
      // });
      $(this).removeClass("active");
      $(".l-navigation").slideUp();
      $("body").removeClass("scroll-prevent");
    } else {
      $("body").addClass("scroll-prevent");

      navFlag = "true";
      //スクロールしない
      // document.addEventListener("touchmove", handleTouchMove, {
      //   passive: false
      // });
      $(this).addClass("active");
      $(".l-navigation").slideDown();
    }
    return false;
  });
  $(".first_level.-subOn .first_link").on("click", function() {
    var pull = $(this).next(".second_level");
    $(this)
      .parent(".first_level")
      .toggleClass("active");
    $(pull)
      .stop()
      .slideToggle("200")
      .toggleClass("-active");
    return false;
  });







// 第三階層のアコーディオン
$(".second_level_item.-subOn .second_link").on("click", function() {
    var pull = $(this).next(".third_level");
    $(this).parent(".second_level_item").toggleClass("active");
    $(pull).stop().slideToggle("200").toggleClass("-active");
    return false;
});









}

/* function_nav_pc
----------------------------------------------------------------------------*/
function function_nav_pc() {
  widthFlag = "pc";

  $(".l-navigation").removeAttr("style");
  headerHeight = $(".l-header").outerHeight(); //

  //外側の要素にマウスを乗せたら発動

  $(".first_level.-subOn")
    .on("mouseover", function() {
      var pull = $(this).find(".second_level");
      //マウスオーバー時のアクションを記述
      $(pull)
        .stop()
        .fadeIn("200")
        .addClass("-active");
      // $(".overlay").addClass('-active');
    })
    .on("mouseleave", function() {
      var pull = $(this).find(".second_level");
      //マウスアウト時のアクションを記述
      $(pull)
        .stop()
        .fadeOut("200")
        .removeClass("-active");
      // $(".overlay").removeClass('-active');
    });





// 第三階層のホバー
$(".second_level_item.-subOn").on("mouseover", function() {
    $(this).find(".third_level").stop().fadeIn("200").addClass("-active");
}).on("mouseleave", function() {
    $(this).find(".third_level").stop().fadeOut("200").removeClass("-active");
});







}

/* header fix
----------------------------------------------------------------------------*/
function function_headerFix() {
  var navPos = jQuery(".l-header").offset().top; // グローバルメニューの位置
  var navHeight = jQuery(".l-header").outerHeight(); // グローバルメニューの高さ
  jQuery(window).on("scroll", function() {
    if (jQuery(this).scrollTop() > navPos) {
      jQuery("body").css("padding-top", navHeight);
      jQuery(".l-header").addClass("-headerFix");
    } else {
      jQuery("body").css("padding-top", 0);
      jQuery(".l-header").removeClass("-headerFix");
    }
  });
}

/* pageTop
----------------------------------------------------------------------------*/
function function_backToTop() {
  bttH = $(".backToTop").height(); // フッターの高さ
  topBtn = $(".backToTop");
  eveTimer = null;
  topBtn_fadeSpeed = 300;
  footHeight = $("footer").innerHeight(); // フッターの高さ
  floatingMenuHeight = $(".floatingMenu").outerHeight(); // フッターの高さ
  scrollHeight = $(document).innerHeight();
  scrollPosition = $(window).innerHeight() + $(window).scrollTop(); // ウィンドウの高さ+スクロールし
  if ($(this).scrollTop() > 400) {
    //スクロール400以上に達したら
    $(topBtn)
      .stop()
      .fadeIn(topBtn_fadeSpeed)
      .css({
        position: "fixed",
        bottom: 20 + floatingMenuHeight
      });
    if (scrollHeight - scrollPosition <= footHeight) {
      //スクロール300以上でfooterにかかったら
      $(topBtn).css({
        position: "absolute",
        bottom: footHeight + bttH
      });
    }
  } else {
    $(topBtn)
      .stop()
      .fadeOut(topBtn_fadeSpeed);
  }
  $(window).scroll(function(e) {
    scrollHeight = $(document).innerHeight();
    scrollPosition = $(window).innerHeight() + $(window).scrollTop(); // ウィンドウの高さ+スクロールした高さ→ 現在のトップからの位置
    //		footAreaBottomHeight = $(".footer_area-bottom").innerHeight() - 30;
    if ($(this).scrollTop() > 400) {
      //スクロール400以上に達したら
      $(topBtn)
        .stop()
        .fadeIn(topBtn_fadeSpeed)
        .css({
          position: "fixed",
          bottom: 20 + floatingMenuHeight
        });
      if (scrollHeight - scrollPosition <= footHeight) {
        //スクロール300以上でfooterにかかったら
        $(topBtn).css({
          position: "absolute",
          bottom: footHeight + bttH
        });
      }
    } else {
      $(topBtn)
        .stop()
        .fadeOut(topBtn_fadeSpeed);
    }
  });

  // トップへスムーススクロール
  $(".backToTop,.backToTop_article").click(function() {
    $("body,html").animate(
      {
        scrollTop: 0
      },
      500
    );
    // ページのトップへ 500 のスピードでスクロールする
    return false;
  });
}

/* txtCount
----------------------------------------------------------------------------*/
function function_txtCount() {
  var num1 = 180;
  var num2 = 179;

  $(".spot .spotInfo p").each(function() {
		if($(this).hasClass("disp")){
			
		} else {
    //80文字以上になったら
    if ($(this).text().length > num1) {
      //74文字まで表示する、という設定
      $(this).text(
        $(this)
          .text()
          .substr(0, num2)
      );
      //74文字以降に表示する代替テキスト。「...」とかが一般的？
      $(this).append("…");
    }
		}
  });
}
/* random
----------------------------------------------------------------------------*/
function function_randomShow() {
  if ($("body").hasClass("-spot")) {
    // console.log('存在します');
    var url = window.location.href;
    var filename = url.match(".+/(.+?).[a-z]+([?#;].*)?$")[1];
    $(".sightseeing.-spot .p-otherMenuArea .l-gridWrap")
      .find("#" + filename)
      .remove();

    var randomContent = [];
    $(".sightseeing.-spot .p-otherMenuArea .l-gridWrap .elem").each(function() {
      randomContent.push($(this).html());
    });

    randomContent.sort(function() {
      return Math.random() - Math.random();
    });

    $(".sightseeing.-spot .p-otherMenuArea .l-gridWrap .elem").empty();
    i = 0;
    $(".sightseeing.-spot .p-otherMenuArea .l-gridWrap .elem").each(function() {
      $(this).append(randomContent[i]);
      i++;
    });
  }
}
/* tab
----------------------------------------------------------------------------*/
function function_tab() {
  $(".tab").on("click", function() {
    $(".is-active").removeClass("is-active");
    $(this)
      .addClass("is-active")
      .fadeIn();
    $(".is-show")
      .removeClass("is-show")
      .hide();
    // クリックしたタブからインデックス番号を取得
    var index = $(this).index();
    // クリックしたタブと同じインデックス番号をもつコンテンツを表示
    $(".panel")
      .eq(index)
      .addClass("is-show")
      .fadeIn();
  });
}
/* accordion
----------------------------------------------------------------------------*/
function function_accordion() {
  //アコーディオン
  var result = $("main").find(".p-accordionArea01");
  if (result.length) {
    //console.log('存在します');
    $(result)
      .find(".accoTitle")
      .prepend('<p class="accordion_icon"><span></span><span></span></p>');
    result.each(function(index, value) {
      if ($(this).hasClass("open")) {
        //console.log('open');
        $(this)
          .find(".accoTitle")
          .addClass("active");
        $(this)
          .find(".accoCont")
          .show();
      } else {
        //console.log('open');
        $(this)
          .find(".accoCont")
          .hide();
      }
    });
  }
  $(".p-accordionArea01 .accoTitle").click(function() {
    $(this)
      .next(".accoCont")
      .slideToggle();
    $(this)
      .parent(".p-accordionArea01")
      .toggleClass("open");
    $(this).toggleClass("active");
  });
}
/* spotSpShow
----------------------------------------------------------------------------*/
function function_spotReadMore() {
  $(".sightseeing.-spot .c-lead p").addClass("spotReadMore");

  if ($(window).width() < 480) {
    $(".sightseeing.-spot .c-lead p").readmore({
      collapsedHeight: 80,
      moreLink:
        '<p class="p-linkWrap"><a href="" class="link -txt">Read more</a></p>',
      lessLink:
        '<p class="p-linkWrap"><a href="" class="link -txt -close">Close</a></p>'
    });
  } else {
    $(".sightseeing.-spot .c-lead p").removeAttr("id style aria-expanded");
    $(".sightseeing.-spot .c-lead .p-linkWrap").remove();
  }
}

/* subMenuSlider
----------------------------------------------------------------------------*/
function function_subMenuSlider() {
  var slider = $(".subMenuSlider")
    .not(".slick-initialized")
    .slick({
      slidesToShow: 3,
      slidesToScroll: 3,
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            autoplay: false,
            autoplaySpeed: 4000,
            arrows: true,
            slidesToShow: 1,
            centerMode: true,
            centerPadding: "50px",
            focusOnSelect: true
          }
        }
      ]
    });

  $(".subMenuSlider").each(function(_e) {
    if ($(".cardBox", this).length == 1) {
      $(".slick-track", this).css("transform", "inherit");
    }
  });
  $(".tab").on("click", function() {
    slider.slick("setPosition");
    slider.slick("slickGoTo", 1);
    // console.log("click");

    /*
     * task-2: スライドが一つの場合、transformをinherit
     */
    $(".subMenuSlider").each(function(_e) {
      if ($(".cardBox", this).length == 1) {
        $(".slick-track", this).css("transform", "inherit");
      }
    });
  });

  $(".p-tabArea .panel:not(.is-show)").hide();

  $(".subMenuSlider").each(function(_e) {
    var countA = $(this).find(".cardBox").length;
    // console.log(countA);
    // console.log(this);
    if (countA <= 3) {
      $(this)
        .find(".slick-track")
        .css({
          margin: "auto"
        });
    }
  });
  $(".p-otherMenuArea .l-gridWrap").each(function(_e) {
    var countB = $(this).find(".elem").length;
    if (countB <= 3) {
      $(this).css({
        "justify-content": "center",
        "align-content": "center"
      });
    }
  });
}

/* smooth scroll
----------------------------------------------------------------------------*/
function function_smoothScroll() {
  var myEasing = function(x, t, b, c, d) {
    t /= d;
    return -c * t * (t - 2) + b;
  };

  $('a[href^="#"]' + "a:not(.non-scroll)").click(function() {
    var scrlSpd = 800,
      hH = $("header").height(),
      href = $(this).attr("href"),
      target = $(href == "#" || href == "" ? "html" : href),
      position = target.offset().top - hH;

    $("body,html").animate(
      {
        scrollTop: position
      },
      scrlSpd,
      myEasing
    );
    return false;
  });
}

/* heighLine Responsive
----------------------------------------------------------------------------*/
function heighLineResp(SetrowCnt, Target) {
  // heighLineResp(1行内のアイテム数を指定,対象);
  setTimeout(function() {
    var cnt = 1; // 行の折り返しを判断するフラグ
    var rowCnt = 1; // 上から数えた行数
    Target.each(function() {
      $(this).addClass("js-height-row" + rowCnt);
      cnt++;
      if (cnt > SetrowCnt) {
        // 左からアイテムをカウントしていき、SetrowCntに到達すると折り返し
        cnt = 1; // cntをリセット
        rowCnt++; // 行数rowCntに++
      }
    });
    for (var i = 1; i <= rowCnt; i++) {
      // 行数に到達するまで、各行に対してheightLineを実行
      $(".js-height-row" + i).heightLine();
    }
  }, 200);
}




$(function () {

  // ボタンのtop位置を画像エリアの実測高さ中央にセット
  function adjustButtonTop() {
    var imageHeight = $('.js-slider .slide-image-wrap').first().outerHeight();
    if (!imageHeight) return;
    $('.js-slider .slick-prev, .js-slider .slick-next').css({
      'top': (imageHeight / 2) + 'px',
      'transform': 'translate(0, -50%)'
    });
  }

  // init イベントは .slick() より前にバインドする必要がある
  $('.js-slider').on('init', function () {
    setTimeout(adjustButtonTop, 0);
  });

  $('.js-slider').slick({
    slidesToShow: 3,      // 初期表示枚数
    slidesToScroll: 1,    // 1クリックでずれる枚数
    infinite: false,      // 端で止まる（true にすると無限ループ）
    arrows: true,         // 左右ボタンを表示
    dots: false,          // ドットナビは非表示（必要なら true に）
    speed: 400,           // スライドアニメーション速度（ms）
    prevArrow: '<button type="button" class="slick-prev" aria-label="前へ"></button>',
    nextArrow: '<button type="button" class="slick-next" aria-label="次へ"></button>',
    // レスポンシブ対応（必要に応じて調整）
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });

  // リサイズ時に再計算（debounce で負荷軽減）
  var resizeTimer;
  $(window).on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(adjustButtonTop, 100);
  });

});
