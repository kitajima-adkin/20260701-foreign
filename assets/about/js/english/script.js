$(function(){
  var slider = "#slider"; // スライダー
  var thumbnailItem = "#thumbnail-list .thumbnail-item"; // サムネイル画像アイテム
  
  // サムネイル画像アイテムに data-index でindex番号を付与
  $(thumbnailItem).each(function(){
   var index = $(thumbnailItem).index(this);
   $(this).attr("data-index",index);
  });
  
  // スライダー初期化後、カレントのサムネイル画像にクラス「thumbnail-current」を付ける
  // 「slickスライダー作成」の前にこの記述は書いてください。
  $(slider).on('init',function(slick){
   var index = $(".slide-item.slick-slide.slick-current").attr("data-slick-index");
   $(thumbnailItem+'[data-index="'+index+'"]').addClass("thumbnail-current");
  });

  //slickスライダー初期化  
   $(slider).slick({
    speed: 180,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    fade: false,
    infinite: false
  });
  //サムネイル画像アイテムをクリックしたときにスライダー切り替え 
  $(thumbnailItem).hover(function(){
    var index = $(this).attr("data-index");
    $(slider).slick("slickGoTo",index,false);
    },function(){
	});
  
  //サムネイル画像のカレントを切り替え
  $(slider).on('beforeChange',function(event,slick, currentSlide,nextSlide){
    $(thumbnailItem).each(function(){
      $(this).removeClass("thumbnail-current");
    });
    $(thumbnailItem+'[data-index="'+nextSlide+'"]').addClass("thumbnail-current");
  });
  
  $('img[usemap]').rwdImageMaps();
  
  
  // ページプラグインの埋め込みコードを返す。
    function pagePluginCode(w) {
        // 幅に応じて高さを変更する場合
        if(w > 400) {
            var h = 300;
        } else {
            var h = 200;
        }
        return '<div class="fb-page" data-href="https://www.facebook.com/KRW-En-Kintetsu-Railway-1148678761831484/" data-tabs="timeline" data-width="' + w + '" data-height="420" data-small-header="false" data-adapt-container-width="true" data-hide-cover="false" data-show-facepile="true"><blockquote cite="https://www.facebook.com/KRW-En-Kintetsu-Railway-1148678761831484/" class="fb-xfbml-parse-ignore"><a href="https://www.facebook.com/KRW-En-Kintetsu-Railway-1148678761831484/">KRW En Kintetsu Railway</a></blockquote></div>';
    }

    // ページプラグインを追加する要素
    var facebookWrap = $('.facebook-wrapper');
    var fbBeforeWidth = ''; // 前回変更したときの幅
    var fbWidth = facebookWrap.width(); // 今回変更する幅
    var fbTimer = false;
    $(window).on('load resize', function() {
        if (fbTimer !== false) {
            clearTimeout(fbTimer);
        }
        fbTimer = setTimeout(function() {
            fbWidth = facebookWrap.width(); // 変更後の幅を取得
            // 前回の幅から変更があった場合のみ処理
            // スマホだとスクロール時にリサイズが発生することがあるため
            if(fbWidth != fbBeforeWidth) {
                facebookWrap.html(pagePluginCode(fbWidth)); // ページプラグインのコード変更
                window.FB.XFBML.parse(); // ページプラグインの再読み込み
                fbBeforeWidth = fbWidth; // 今回変更分を保存しておく
            }
        }, 200);
    });
  
  $('.allLink').click(function() {
		location.href = $(this).find('a').attr('href');
	});

	$('.allLinkBlank').click(function() {
		window.open($(this).find("a").attr("href"), '_blank');
		return false;
	});
  
});