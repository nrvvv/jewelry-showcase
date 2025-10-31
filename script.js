// script.js
// Dynamic jewelry showcase for Ursmar Jewelry 💍

// ====== HOMEPAGE SLIDER ======
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

const products = [
  {
    id: 1,
    name: "Golden Necklace",
    price: 129,
    description:
      "A handcrafted golden necklace made from premium 18k gold — elegant and timeless.",
    image: "images/necklace.png",
  },
  {
    id: 2,
    name: "Lea Silver Ring",
    price: 199,
    description:
      "A delicate silver ring inspired by minimalist elegance, designed to complement any style.",
    image: "images/lea_ring.png",
  },
  {
    id: 3,
    name: "BXL Silver Ring",
    price: 90,
    description:
      "A sleek silver ring inspired by Brussels — refined, modern, and full of character.",
    image: "images/bxl_ring.png",
  },
];

// Get query parameter (like ?id=2)
function getQueryParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// If on the product page, show the correct product
if (window.location.pathname.includes("product.html")) {
  const productId = parseInt(getQueryParam("id"));
  const product = products.find((p) => p.id === productId);

  if (product) {
    document.title = `${product.name} | Ursmar Jewelry`;

    const container = document.querySelector(".product");
    container.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="info">
        <h2>${product.name}</h2>
        <p class="price">€${product.price}</p>
        <p class="desc">${product.description}</p>

        <div class="buttons">
          <a href="mailto:ener.erdogan@gmail.com?subject=Order: ${encodeURIComponent(
            product.name
          )}" class="btn">💌 Contact to Buy</a>
          <a href="https://www.instagram.com/ursmar.jewelry/" class="btn">📸 Instagram</a>
        </div>
      </div>
    `;
  } else {
    document.querySelector(".product").innerHTML =
      "<p>Product not found 🥲</p>";
  }
}

// Optional fade-in animation for smooth page loads
document.addEventListener("DOMContentLoaded", () => {
  document.body.style.opacity = 0;
  setTimeout(() => (document.body.style.transition = "opacity 0.5s"));
  setTimeout(() => (document.body.style.opacity = 1), 50);
});