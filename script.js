const animateElements = document.querySelectorAll("[data-animate]");

function checkAnimation() {
  animateElements.forEach((el) => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      const delay = el.getAttribute("data-delay") || "0s";
      el.style.transitionDelay = delay;
      el.classList.add("visible");
    }
  });
}

window.addEventListener("load", checkAnimation);
window.addEventListener("scroll", checkAnimation);

const testimonials = document.querySelectorAll(".testimonial");
let current = 0;

function showNextTestimonial() {
  testimonials.forEach((t) => t.classList.remove("active"));
  current = (current + 1) % testimonials.length;
  testimonials[current].classList.add("active");
}

setInterval(showNextTestimonial, 5000);
