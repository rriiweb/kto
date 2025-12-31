$(function () {
  $('a').click(function (e) {
    if ($(this).attr('href') === '#') {
      e.preventDefault();
    }
  })

  /* header */
  // header에서 depth1 까지의 높이
  let headerHeight = $('header').outerHeight();

  // 1️⃣ 마우스 올렸을때
  $('header > .gnb > .gnb-wrap > nav .depth1 > li').mouseenter(function () {
    // 검색 누른 상태면 검색화면 꺼지도록
    $('header').removeClass('search');
    $('.search-area').removeClass('on');
    // 기본세팅
    $('html').addClass('hidden');  // 스크롤 없애기
    $('header').addClass('on');    // header 안의 글자 컬러 바꾸기
    // a 글자색, 밑줄 넣기
    $('header > .gnb > .gnb-wrap > nav .depth1 > li').removeClass('on');
    $(this).addClass('on');
    // header 흰배경 넣기 (높이에 따라)
    let depthHeight = $(this).find('.depth2').outerHeight();
    $('header').css({
      height: depthHeight + headerHeight,
      background: 'white',
    })
    // sub 보이게
    $('header > .gnb > .gnb-wrap > nav .depth1 > li .sub').css({
      opacity: '0',
      visibility: 'hidden',
    })
    $(this).find('.sub').css({
      opacity: '1',
      visibility: 'visible',
    })
    // 검은 뒷배경
    $('.headerbg').fadeIn(300);
  })

  // 2️⃣ 마우스 나갔을때
  $('header').mouseleave(function () {
    if ($('header').hasClass('search')) {
      // 검색 누른상태면 아래 코드 실행x
      return;
    }
    // 기본세팅
    $('html').removeClass('hidden');  // 스크롤 나타나게
    $('header').removeClass('on');    // header 안의 글자 컬러 되돌리기
    // a 글자색, 밑줄 빼기
    $('header > .gnb > .gnb-wrap > nav .depth1 > li').removeClass('on');
    // header 흰배경 빼기
    $('header').css({
      height: headerHeight,
      background: 'none',
    });
    // sub 사라지게
    $('header > .gnb > .gnb-wrap > nav .depth1 > li .sub').css({
      opacity: '0',
      visibility: 'hidden',
    })
    // 검은 뒷배경
    $('.headerbg').fadeOut(300);
  })

  // 3️ 검색 눌렀을때
  $('header .gnb-btns .search').click(function () {
    /* 기본세팅 */
    // 스크롤 나타나게
    $('html').removeClass('hidden');
    // a 글자색, 밑줄 빼기
    $('header > .gnb > .gnb-wrap > nav .depth1 > li').removeClass('on');
    // sub 사라지게
    $('header > .gnb > .gnb-wrap > nav .depth1 > li .sub').css({
      opacity: '0',
      visibility: 'hidden',
    })
    /* 검색관련 세팅 */
    // hd 사라지고, 아이콘 X로 변경
    $('header').toggleClass('search');
    // 검색창 나오도록
    $('.search-area').toggleClass('on');
    if ($('header').hasClass('search')) {
      // 헤더 높이, 배경색
      $('header').css({
        height: '312px',
        background: 'white',
      })
      // header 안의 글자 컬러 바꾸기
      $('header').addClass('on');
    } else {
      // 헤더 높이, 배경색
      $('header').css({
        height: headerHeight,
        background: 'none',
      });
      // header 안의 글자 컬러 되돌리기
      $('header').removeClass('on');
    }
  })

  $(".hd-minus").click(function () {
    const zoom = Number($("body").css("zoom"));
    if (zoom === 1) {
      alert("더 이상 축소가 되지 않습니다.");
    } else {
      $("body").css("zoom", zoom - 0.1);
    }
  })

  $(".hd-plus").click(function () {
    const zoom = Number($("body").css("zoom"));
    if (zoom === 1.5) {
      alert("더 이상 확대가 되지 않습니다.");
    } else {
      $("body").css("zoom", zoom + 0.1);
    }
  })

  /* hero */
  $('.hero-depth1 > li > a').click(function () {
    let i = $(this).parent('li').index();
    $('.hero-pagination .swiper-pagination-bullet').eq(i).trigger('click');

    $('.hero .slide-loading-bar').removeClass('active');
    $('.hero .slide-loading-bar').outerWidth();  // reflow 발생
    $('.hero .slide-loading-bar').addClass('active');

    $('.hero-depth1 > li').removeClass('on');
    $(this).parent('li').addClass('on');
  })

  $('.hero-depth1 > li > a').eq(0).trigger('click');

  $('.hero .btn-play').click(function () {
    $('.hero .btn-play').toggleClass('play');
    if ($(this).hasClass('play')) {
      heroSlide.autoplay.stop();
    } else {
      heroSlide.autoplay.start();
    }
  })

  // 자동 슬라이드시 탭에 on 클래스 추가/제거
  window.updateHeroPagination = (i) => {
    $('.hero-depth1 > li').removeClass('on');
    $('.hero-depth1 > li').eq(i).addClass('on');
  }

  /* news */
  $('.news .news-slide-control .n-slide-btn').click(function () {
    $('.news .news-slide-control .n-slide-btn').toggleClass('play');
    if ($(this).hasClass('play')) {
      newsSlide.autoplay.stop();
    } else {
      newsSlide.autoplay.start();
    }
  })

  /* business */
  $('.business .b-card').click(function () {
    $('.business .b-card').removeClass('on');
    $(this).addClass('on');
  })

  $('.business .b-card').eq(0).trigger('click');

  // go-top
  $('.go-top').click(function (e) {
    e.preventDefault();
    $('html, body').animate({
      scrollTop: 0,
    }, 300)
  })

  // popup
  $('.family-site').click(function () {
    $('.popup-bg').show();
    $('.popup').show();
    $('html').addClass('hidden');
  })

  $('.close-popup-btn').click(function () {
    $('.popup-bg').hide();
    $('.popup').hide();
    $('html').removeClass('hidden');
  })
})