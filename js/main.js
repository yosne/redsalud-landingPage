/* Carrusel */
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
let current = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  current = index;
}

function nextSlide() {
  showSlide((current + 1) % slides.length);
}

function prevSlide() {
  showSlide((current - 1 + slides.length) % slides.length);
}

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
    resetInterval();
  });
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetInterval();
});

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetInterval();
});

slideInterval = setInterval(nextSlide, 5000);

/* Menú */

const menuLinks = document.querySelectorAll(".nav a:not(.btn-primary)");
const sections = document.querySelectorAll("section[id]");

function activateMenuLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      menuLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav a[href="#${sectionId}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", activateMenuLink);

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

/* FAQ Toggle */
document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach((i) => i.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
});

/* Copyrigth footer*/
document.getElementById("year").textContent = new Date().getFullYear();

/* Pop up validaciíon*/
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    if (!name || !email || !phone || !message) {
      showPopup("Por favor, completa todos los campos.", "error");
      return;
    }
    const phonePattern = /^\+?\d{1,4}?[ -]?\(?\d+\)?[ -]?\d+[ -]?\d+$/;
    if (!phonePattern.test(phone)) {
      showPopup("Por favor, ingresa un número de teléfono válido.", "error");
      return;
    }

    showPopup("¡Gracias por contactarnos! Te responderemos pronto.", "success");

    document.getElementById("contact-form").reset();
  });

function showPopup(message, type) {
  const popup = document.createElement("div");
  popup.classList.add("popup", type);
  popup.innerHTML = `
    <div class="popup-content">
      <p>${message}</p>
      <button class="close-popup">Cerrar</button>
    </div>
  `;
  document.body.appendChild(popup);

  document.querySelector(".close-popup").addEventListener("click", function () {
    popup.remove();
  });
}
