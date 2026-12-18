
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = Number(el.dataset.target);
      let current = 0;
      const increment = Math.ceil(target / 60);

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + "+";
      }, 25);

      observer.unobserve(el);
    }
  });
});

counters.forEach(counter => observer.observe(counter));

document.getElementById("contactForm")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;

  document.getElementById("response").textContent =
    "Thank you, " + name + "! Your demo message was received.";

  this.reset();
});
