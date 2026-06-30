$(function(){
  //lang
	$('.currentLang').on('click', function()  {
    if ($('.otherLang').css('display') == 'none') {
      $('.otherLang').stop().slideDown();
    } else {
      $('.otherLang').stop().slideUp();
    }
  });
  
	//header  
  $(window).on('scroll load resize', function () {
    var scrollTop = $(window).scrollTop();
    var scrollHeight = $(document).height();
    var scrollPosition = $(window).height() + scrollTop; 
    var footHeight = $('.copyRight').innerHeight();
    var offsetTop = $('.mainMenuWrap').offset().top;
    var	menuHeight = $('.mainMenuInner').outerHeight();

    if (window.matchMedia( '(max-width: 599px)' ).matches) {
      $('.mainMenuInner').addClass('smpFixed');
      $('.mainMenuInner').removeClass('pcFixed');
      $('.mainMenuInner').removeClass('fit');
        if (scrollHeight - scrollPosition  <= footHeight) {
          $('.mainMenuInner').addClass('fit');
          $('.mainMenuInner').removeClass('smpFixed');
        } else {
          $('.mainMenuInner').removeClass('fit');
          $('.mainMenuInner').addClass('smpFixed');
        }
      }
    else {
      $('.mainMenuInner').removeClass('smpFixed');
      $('.mainMenuInner').removeClass('fit');
      if(scrollTop > offsetTop){
        $('.mainMenuInner').addClass('pcFixed');
        $('.mainMenuWrap').css('padding-top', menuHeight + 'px');
      } else{
        $('.mainMenuInner').removeClass('pcFixed');
        $('.mainMenuWrap').css('padding-top', 0);
      }
    } 
  }); 
  
  //tab
	$('.tabBtn').on('click', function()  {
		var num = $('.tabBtn').index(this);
    $('.tabBtn').removeClass('activeBtn');
    $(this).addClass('activeBtn');
		$('.tabItem').removeClass('activeItem');
		$('.tabItem').eq(num).addClass('activeItem');
	});
  
  //toggle
  $('.toggleBtn').on('click', function() {
    if ($('.toggleArea').css('display') == 'none') {
      $('.toggleArea').stop().slideDown();
      $('.toggleBtn').removeClass('open');
      $('.toggleBtn').html('Close');
    } else {
      $('.toggleArea').stop().slideUp();
      $('.toggleBtn').addClass('open');
      $('.toggleBtn').html('Open');
    }
  });  
    
  //match height
  if($('.matchHeight').length) {
    $('.matchHeight').matchHeight();
  }
  
  //smooth scroll
  $('.smoothScroll').on('click', function() {
    var speed = 400;
    var href= $(this).attr("href");
    var target = $(href === "#" || href === "" ? 'html' : href);
    var position = target.offset().top;
    $('body,html').animate({scrollTop:position}, speed, 'swing');
    return false;
  });
  
  //fadein
  $('.fadein').each(function(){
      $(this).addClass('scrollin');
  });
  
  $(window).scroll(function (){
    $('.fadein02').each(function(){
      var elemPos = $(this).offset().top;
      var scroll = $(window).scrollTop();
      var windowHeight = $(window).height();
      if (scroll > elemPos - windowHeight + 65){
          $(this).addClass('scrollin');
      }
    });
  });
});

//zoom
function setScale(sc){
  $('.routeMap').width(sc*mapW);
  $('.routeMap').height(sc*mapH);
  nowsc = sc;
}

if (window.matchMedia( '(max-width: 959px)' ).matches) {
  var nowsc = 1.0;
  var count = 0;
  var mapW =  $('.routeMap').width();
  var mapH =  $('.routeMap').height();  

  $(window).on('load',function(){
    mapW =  $('.routeMap').width();
    mapH =  $('.routeMap').height();  
    $('.mapWrapper').css('max-height',mapH);
  });  

  $('#zoomInBtn').on('click', function() {
    if(count <= 9){
      setScale(nowsc*1.1);
      count++;
    }
  });  

  $('#zoomOutBtn').on('click', function() {
    if(count > 0){
      setScale(nowsc*(10/11));
      count--;
    }
  });  

  var resizeTimer = null;
  $(window).on('resize',function(){
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      $('.routeMap').css('width','100%');
      $('.routeMap').css('height','100%');
      mapW =  $('.routeMap').width();
      mapH =  $('.routeMap').height();  
      $('.mapWrapper').css('max-height',mapH);
      nowsc = 1.0;
      count = 0;
    }, 200);

  }); 
}