const navLinks = document.querySelectorAll(".navbar a");
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 80;
  navLinks.forEach(link => {
    let section = document.querySelector(link.getAttribute("href"));
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});

const animElements = document.querySelectorAll(".animate-left, .animate-right, .animate-up");
function checkAnimation() {
  let trigger = window.innerHeight - 100;
  animElements.forEach(el => {
    let rect = el.getBoundingClientRect();
    if (rect.top < trigger) { el.classList.add("show"); }
  });
}
window.addEventListener("scroll", checkAnimation);
window.addEventListener("load", checkAnimation);

const skillBars = document.querySelectorAll(".skills .bar span");
window.addEventListener("scroll", () => {
  let trigger = window.innerHeight - 100;
  skillBars.forEach(bar => {
    let rect = bar.getBoundingClientRect();
    if (rect.top < trigger) {
      bar.style.width = bar.getAttribute("style").match(/width:\s*([^;]+)/)[1];
    }
  });
});

const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};
scrollBtn.onclick = () => { window.scrollTo({ top: 0, behavior: 'smooth' }); };
