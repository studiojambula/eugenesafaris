import "./styles.css";
import "./nav.js";
import "./weather.js";
import "./weather.css";

// Create dataLayer FIRST
window.dataLayer = window.dataLayer || [];
window.gtag = function () {
  window.dataLayer.push(arguments);
};

// Load gtag script
const script = document.createElement("script");
script.async = true;
script.src = "https://www.googletagmanager.com/gtag/js?id=G-F2CBZHQXX1";

// Optional but cleaner: wait for script before config
script.onload = () => {
  window.gtag("js", new Date());
  window.gtag("config", "G-F2CBZHQXX1", {
    page_path: window.location.pathname,
  });
};

document.head.appendChild(script);

// Carousel

const track = document.getElementById("testimonialTrack");
const prevButton = document.getElementById("testimonialPrev");
const nextButton = document.getElementById("testimonialNext");

if (track && prevButton && nextButton) {
  function scrollReviews(direction) {
    const card = track.querySelector(".review-card");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  }

  prevButton.addEventListener("click", () => scrollReviews(-1));
  nextButton.addEventListener("click", () => scrollReviews(1));
}
