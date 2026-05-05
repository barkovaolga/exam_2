// galery
document.addEventListener("DOMContentLoaded", () => {
  const lightbox = new SimpleLightbox(".gallery__grid a", {
    captions: false,
    nav: true,
    showCounter: true,
    animationSpeed: 250,
  });
  const btn = document.querySelector(".gallery__btn");
  const grid = document.querySelector(".gallery__grid");
  const images = [
    "./assets/img/fife_slider.png",
    "./assets/img/7.png",
    "./assets/img/8.png",
    "./assets/img/first_slider.png",
    "./assets/img/10.png",
  ];
  btn.addEventListener("click", () => {
    images.forEach((src) => {
      const item = document.createElement("div");
      item.classList.add("gallery__item");

      item.innerHTML = `
                <a href="${src}">
                    <img src="${src}" alt="">
                </a>
            `;

      grid.appendChild(item);
    });

    lightbox.refresh();
  });
});
("use strict");

// map
const lat = 40.732264580834;
const lng = -74.06977926501499;

const map = L.map("map", {
  scrollWheelZoom: false,
}).setView([lat, lng], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

const redPinIcon = L.icon({
  iconUrl: "./assets/img/pin.png",
  iconSize: [106, 106],
  iconAnchor: [70, 106],
  popupAnchor: [0, -106],
});
const popupContent = `
    <div style="font-family: sans-serif; line-height: 1.4; color: #333;">
        <h3 style="margin: 0 0 5px; font-weight: bold;">High Line Park</h3>
        <p style="margin: 0; font-size: 13px;">New York, NY 10011</p>
        <p style="margin: 0; font-size: 13px;">+001 356 868 2454</p>
    </div>
`;
const marker = L.marker([lat, lng], { icon: redPinIcon }).addTo(map);

marker
  .bindPopup(popupContent, {
    className: "custom-popup",
    maxWidth: 250,
    minWidth: 200,
  })
  .openPopup();

// form
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact__form");
  const popup = document.querySelector("#popup");
  const popupText = document.querySelector(".popup__text");
  const popupClose = document.querySelector(".popup__close");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.elements["name"].value.trim();

    if (!name) return;

    popupText.textContent = `Привіт, ${name}! Ми зв'яжемось з вами!`;
    popup.classList.add("active");

    form.reset();
  });

  popupClose.addEventListener("click", () => {
    popup.classList.remove("active");
  });
});
const buttons = document.querySelectorAll(".scroll-down");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const currentSection = btn.closest("section");
    const nextSection = currentSection.nextElementSibling;

    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

document.querySelectorAll(".projects__btn").forEach((button) => {
  button.addEventListener("click", () => {
    const content = button.previousElementSibling;

    content.classList.toggle("active");

    // смена текста кнопки
    if (content.classList.contains("active")) {
      button.textContent = "Hide";
    } else {
      button.textContent = "More details";
    }
  });
});

const items = document.querySelectorAll(".projects__item");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.3,
  },
);

items.forEach((item) => observer.observe(item));

const burger = document.getElementById("burger");
const menu = document.querySelector(".menu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  menu.classList.toggle("active");
});
