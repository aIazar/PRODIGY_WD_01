const nav = document.getElementById("site-nav");

const toggleScrolled = () => {
  const offset = window.scrollY || document.documentElement.scrollTop;
  nav.classList.toggle("scrolled", offset > 10);
};

toggleScrolled();
document.addEventListener("scroll", toggleScrolled, { passive: true });

