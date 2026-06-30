/*スムーススクロール*/
$(function(){
   $("a[href ^='#']").click(function() {
      var speed = 400; // ミリ秒
      var href= $(this).attr("href");
      var target = $(href == "#" || href == "" ? 'html' : href);
      var position = target.offset().top;
      $('body,html').animate({scrollTop:position}, speed, 'swing');
      return false;
   });
});

//ページトップへ
$(function() {
	var topBtn = $('#pageTop');	
	topBtn.hide();
	//スクロールが100に達したらボタン表示
	$(window).scroll(function () {
		if ($(this).scrollTop() > 100) {
			topBtn.fadeIn();
		} else {
			topBtn.fadeOut();
		}
	});
	//スクロールしてトップ
    topBtn.click(function () {
		$('body,html').animate({
			scrollTop: 0
		}, 500);
		return false;
    });
});

$(function(){
  const $slider = $(".photoSlider");
  
  // 左右の透過の2周目ががたつく対応
$slider.on("beforeChange", (event, slick, currentSlide, nextSlide) => {
  $slider.find(".slick-slide").each((index, el) => {
    const $this = $(el),
      slickindex = $this.attr("data-slick-index");
    if (nextSlide == slick.slideCount - 1 && currentSlide == 0) {
      // 現在のスライドが最初のスライドでそこから最後のスライドに戻る場合
      if (slickindex == "-1") {
        // 最後のスライドに対してクラスを付与
        $this.addClass("is-active-next");
      } else {
        // それ以外は削除
        $this.removeClass("is-active-next");
      }
    } else if (nextSlide == 0) {
      // 次のスライドが最初のスライドの場合
      if (slickindex == slick.slideCount) {
        // 最初のスライドに対してクラスを付与
        $this.addClass("is-active-next");
      } else {
        // それ以外は削除
        $this.removeClass("is-active-next");
      }
    } else {
      // それ以外は削除
      $this.removeClass("is-active-next");
    }
  });
});
	//main slider	
    $slider.slick({
			asNavFor: '.txtSlider',
      slidesToShow: 1, 
      slidesToScroll: 1, 
      centerMode:true,
      centerPadding: '22%',
      dots: true, 
      arrows: true, 
			//fade: true, 
			autoplay: false,
			autoplaySpeed: 3000,// 自動再生や左右の矢印でスライドするスピード
			speed: 1000,// 自動再生や左右の矢印でスライドするスピード
      responsive: [{
        breakpoint: 769,
        settings: {
          centerPadding: '34px',
         }
      },{
         breakpoint: 480,
           settings: {
             centerPadding: '0',
          }
        }
      ]
    });	
 $('.txtSlider').slick({
	 autoplay: false,
    asNavFor: '.photoSlider',
	 dots: false, 
      arrows: false, 
			fade: true
});
  /*-slick end-*/
});

//時刻表
$(function() {
  $('.acc_box dt.active').next('dd').show();
	$(".acc_box dt").click(function() {
		$(this).toggleClass('active');
		$(this).next('dd').slideToggle();
	});
});


//料金（spのみ）
$(document).ready(function(){
if ($(window).width() < 769) { //SP
		//$('.price dt.active').next('dd').show();
		$(".price dt").click(function() {
				$(this).toggleClass('active');
				$(this).next('dd').slideToggle();
			}); 
}
});

//言語選択
$(function() {
 $(".lang_body").hover(function(){
	$(".lang_selects").toggleClass("is-active");
 });
$(".lang_body").on('touchstart',function() {
	$(".lang_selects").toggleClass("is-active");
 });	
})


/*フッタボタン*/
$(function() {

	
    $(window).scroll(function() { //スクロールしたら処理を開始する

        var pagetop = $("#pagetop");
        var scroll = $(window).scrollTop() + $(window).height(); //ページトップから現在の画面下部までの高さ
        var footer = $("footer").offset().top; //ページトップからfooterまでの高さ
        var absoluteBottom = $("footer").outerHeight(); //footerの高さ(margin、padding、borderの値を含める)

        if ($(window).scrollTop() > $(window).height()) { //ページトップから1画面の高さ分、下にスクロールしたら

            pagetop.fadeIn(); //「ページトップへ戻る」ボタンをフェードインさせる

        } else {

            pagetop.fadeOut(); //ページトップから1画面の高さ以内でスクロールしている場合はフェードアウト

        }

        if (scroll > footer) { //画面下部からfooterが現れたら

            pagetop.css({
                "position": "absolute", //固定表示を解除する
                "bottom": absoluteBottom, //bottomはfooterの高さ分あける
                "text-align": "right",
                "width": "100%"
            });
					
					$("#nav").addClass('fit');

        } else {

            pagetop.css({　 //画面下部にfooterが現れるまでは
                "position": "fixed", //固定表示する
                "bottom": "0", //画面の最下部に
                "text-align": "right",
                "width": "100%"
            });
$("#nav").removeClass('fit')
        }
   

		});
});




