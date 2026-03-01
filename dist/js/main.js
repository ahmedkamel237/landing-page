window.addEventListener("scroll", function () {
  var bannerImage = document.querySelector(".banner-image");
  var bannerImageTop = bannerImage.getBoundingClientRect().top;
  var bannerImageVisible =
    bannerImageTop < window.innerHeight &&
    bannerImageTop + bannerImage.offsetHeight > 0;
  if (bannerImageVisible) {
    bannerImage.classList.add("scroll-animation");
  } else {
    bannerImage.classList.remove("scroll-animation");
  }
});
