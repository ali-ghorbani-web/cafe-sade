let btnShowPara = document.querySelector(".btn-show-para");
let paraElemShow = document.getElementById("paraElemShow");
let bannerImgElem = document.querySelectorAll(".banner-img");
let leftProductArrow = document.querySelector(".fa-caret-left");
let rightProductArrow = document.querySelector(".fa-caret-right");
let productCardsElem = document.querySelector(".product-cards");
let cardElem = document.querySelector(".product-card");

let bannerImg = [
  "./image/banner/بنر سایت 1.png",
  "./image/banner/بنر سایت 2.png",
];
let bannerElem = document.querySelector(".banner");
let indexImg = 0;

// click btn for show para in header
btnShowPara.addEventListener("click", function (e) {
  btnShowPara.classList.toggle("show-para-btn");
  paraElemShow.classList.toggle("show-para-p");
});

// banner slider
let slider = setInterval(function () {
  if (window.innerWidth >= 768) {
    clearInterval(slider);
    bannerImgElem[0].setAttribute("src", bannerImg[0]);
    bannerImgElem[1].setAttribute("src", bannerImg[1]);
  } else {
    indexImg++;
    if (indexImg > bannerImg.length - 1) {
      indexImg = 0;
    }

    bannerImgElem.forEach(function (imgChild) {
      bannerElem.style.transition = "all 0.5s ease-in-out";
      bannerElem.style.transform = "translateX(300%)";

      setTimeout(() => {
        bannerElem.style.transform = "translateX(0)";
        imgChild.setAttribute("src", bannerImg[indexImg]);
        imgChild.setAttribute("alt", `banner ${indexImg + 1}`);
      }, 500);
    });
  }
}, 5000);

// scroll product cards
leftProductArrow.addEventListener("click", function (e) {
  cardElemWidth = cardElem.clientWidth + 15;
  productCardsElem.scrollBy(-cardElemWidth, 0);
});

rightProductArrow.addEventListener("click", function (e) {
  cardElemWidth = cardElem.clientWidth + 15;
  productCardsElem.scrollBy(cardElemWidth, 0);
});
