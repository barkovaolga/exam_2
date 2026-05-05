$(document).ready(function () {
  $(".slider").slick({
    autoplay: true,
    autoplaySpeed: 4500,
    slidesToShow: 1,
    speed: 1400,
    dots: true,
    arrows: false,
    fade: true,

    responsive: [
      {
        breakpoint: 992,
        settings: {
          dots: false,
          arrows: true,
          autoplaySpeed: 2000,
        },
      },
      {
        breakpoint: 768,
        settings: {
          dots: true,
          arrows: false,
          autoplaySpeed: 1000,
        },
      },
    ],
  });
});
$(".news__list").slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  dots: true,
  arrows: true,
  infinite: true,

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
});
