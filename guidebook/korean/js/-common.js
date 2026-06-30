/*スムーススクロール*/
$(function(){
   $("a[href ='#']").click(function() {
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

//チケット切り替え
$(function() {
  $('.kind-list li a').click(function () {
    var panel = $(this).attr('href');
   
    
    $('.kind-list li').removeClass('active');
    $('.kind-list_01 img').attr('src', 'images/kind-pass-1day.png');
    $('.kind-list_02 img').attr('src', 'images/kind-pass-2day.png');
    $('.kind-list_03 img').attr('src', 'images/kind-pass-5day.png');
    $('.kind-list_04 img').attr('src', 'images/kind-pass-5dayplus.png');
    $('.pass-detail-box').removeClass('show');
    $('.plan-list').removeClass('show');
    $('.notice-list').removeClass('show');
    var onsrc = $(this).children('img').attr('src').replace('.png', '_on.png');
    $(this).parent('li').addClass('active');
    $(this).children('img').attr('src', onsrc); 
    $(panel).addClass('show');
    if( panel == '#pass-detail_01'){
      $('.plan1').addClass('show');
      $('.plan1-2').addClass('show');
    } else if(panel == '#pass-detail_02'){
       $('.plan2').addClass('show');
      $('.plan1-2').addClass('show');      
    } else if(panel == '#pass-detail_03'){
       $('.plan3').addClass('show');
      $('.plan3-4').addClass('show');        
    } else if(panel == '#pass-detail_04'){
       $('.plan4').addClass('show');
      $('.plan3-4').addClass('show');        
    }
    return false;
    
  }
 );
  })
