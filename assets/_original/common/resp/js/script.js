// JavaScript Document

		//グロナビプルダウン
		
		//ビューポ-ト切り替え
		$(function(){
			// setViewport
			spView = 'width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=yes';
			tbView = 'width=950px,maximum-scale=1.0,user-scalable=1, user-scalable=yes';
		 
			if(navigator.userAgent.indexOf('iPhone') > 0 || navigator.userAgent.indexOf('iPod') > 0 || (navigator.userAgent.indexOf('Android') > 0 && navigator.userAgent.indexOf('Mobile') > 0)){
				$('head').prepend('<meta name="viewport" content="' + spView + '" id="viewport">');
			} else if(navigator.userAgent.indexOf('iPad') > 0 || (navigator.userAgent.indexOf('Android') > 0 && navigator.userAgent.indexOf('Mobile') == -1) || navigator.userAgent.indexOf('A1_07') > 0 || navigator.userAgent.indexOf('SC-01C') > 0){
				$('head').prepend('<meta name="viewport" content="' + tbView + '" id="viewport">');
		
			} 
		});

		//スマホ判別
		var agent = navigator.userAgent;
		if (agent.search(/iPhone/) != -1 || agent.search(/iPad/) != -1 || agent.search(/iPod/) != -1 || agent.search(/Android/) != -1) {
			$(function() {
				$('a.first_link').click(function() {
					if ( !$(this).hasClass("on") ){
						$('.second_level:not()').hide();
						$('.first_link').removeClass('on');
					}
					$(this).next().slideToggle();
					$(this).toggleClass('on');
					return false;
				});
			});
			$(function() {
				$('body').click(
					function() {
						$('.second_level').slideUp();
						$('.first_link').removeClass('on');
						//            return false;
					});
				}
			);
		} else {
			$(function() {
				$("a.first_link").hover(
					function() {$(this).addClass('on');},
					function() {$(this).removeClass('on');}
				);
				$("ul.second_level").hide();
				$("ul.gnav_all>li").hover(
					function() {$("ul:not(:animated)", this).slideDown();},
					function() {$("ul.second_level", this).slideUp();}
				);
			});
			$(function() {
				$("ul.second_level").hover(
					function() {$(this).prev().addClass('on');},
					function() {$(this).prev().removeClass('on');}
				);
			});
		}
		
		//スマホフッターメニュー開閉
		//$(function(){$(".button").on("click", function() {$(this).next().slideToggle();});});
		
	



$(function(){
	
	
	//レスポンシブ　メニュー開閉
	$("a.switch").click(function(){
		$("#spgnav").toggle(100);
		
		if ( $(this).hasClass("cls") ) {
			$(this).removeClass("cls");
		} else {
			$(this).addClass("cls");
		}	
		
	});
	
	
   // #で始まるアンカーをクリックした場合に処理
   $('a[href^=#]').click(function() {
      // スクロールの速度
      var speed = 0; // ミリ秒 当初は800
      // アンカーの値取得
      var href= $(this).attr("href");
      // 移動先を取得
      var target = $(href == "#" || href == "" ? 'html' : href);
      // 移動先を数値で取得
      var position = target.offset().top;
      // スムーススクロール
      $('body,html').animate({scrollTop:position}, speed, 'swing');
      return false;
   });
   
});