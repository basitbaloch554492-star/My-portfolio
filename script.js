/* ===== 1. YOUR PROJECTS (paste your links in "link") ===== */
const projects = [
  {title:"Project One",   desc:"This is my first responsive website, designed and developed using HTML and CSS. I created this project to practice my front-end web development skills and understand how to build websites with clean layouts and attractive designs.", tags:["","",""],  link:" https://basitbaloch554492-star.github.io/MY-FIRST-WEB-PROJECT/", img: "images/Elevate Your Everyday Style.png"},
  {title:"Project Two",   desc:"This is a simple and interactive Counter App built using HTML, CSS, and JavaScript. It allows users to increase, decrease, and reset the counter value with the help of buttons.",           tags:["",""],     link:"https://basitbaloch554492-star.github.io/counter-javascript/", img :"images/Modern Counter App Showcase.png"},
  {title:"Project Three", desc:"This is an interactive CSS Border Generator built using HTML, CSS, and JavaScript. It allows users to customize border properties such as border width, style, radius, and color and see the changes in real time.",                    tags:["Node","MongoDB"],  link:" https://basitbaloch554492-star.github.io/js-border-generator/", img: "images/border.png"},
  {title:"Project Four",  desc:"This is a simple and interactive Image Changer project built using HTML, CSS, and jQuery. It allows users to change images by clicking buttons, making the website more interactive and user-friendly.",       tags:["UI/UX","Figma"],   link:"https://basitbaloch554492-star.github.io/image-change-jss/", img :"images/img-chng.png"},
  {title:"Project Five",  desc:"A new project is currently under development! I'm working on improving my web development skills and exploring new technologies. Stay tuned for something exciting.",      tags:["Python"],          link:"https://example.com", img: "images/coming-soon.png"}
];
/* ===== 2. YOUR EMAIL (contact form) and ROLES (typing text) ===== */
const myEmail = "basitbaloch554492@gmail.com";
const roles = ["Web Developer", ];


/* ===== LIGHT / DARK MODE ===== */

const themeToggle = document.getElementById("themeToggle");

// Get previously saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Default theme is dark
document.documentElement.dataset.theme =
    savedTheme === "light" ? "light" : "dark";

// Update button icon
function updateThemeButton() {

    const isLight =
        document.documentElement.dataset.theme === "light";

    themeToggle.textContent = isLight ? "🌙" : "☀️";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

// Button click event
if (themeToggle) {

    updateThemeButton();

    themeToggle.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.dataset.theme;

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;

        // Save selected theme
        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton();

    });
}


/* ---------- Mobile 3-line menu ---------- */
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
function toggleMenu(open){
  burger.classList.toggle("open", open);
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.setAttribute("aria-hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
}
burger.onclick = () => toggleMenu(!menu.classList.contains("open"));
document.addEventListener("keydown", e => { if(e.key === "Escape") toggleMenu(false); });

/* ---------- Typing effect ---------- */
const typeEl = document.getElementById("type");
if(typeEl){
let ri = 0, ci = 0, del = false;
(function tick(){
  const w = roles[ri];
  typeEl.textContent = w.slice(0, ci += del ? -1 : 1);
  let d = del ? 45 : 95;
  if(!del && ci === w.length){ del = true; d = 1400; }
  else if(del && ci === 0){ del = false; ri = (ri + 1) % roles.length; d = 350; }
  setTimeout(tick, d);
})();
}

/* ---------- Number count-up (About page) ---------- */
function countUp(){
  document.querySelectorAll("[data-n]").forEach(el => {
    const end = +el.dataset.n; let n = 0;
    const id = setInterval(() => { n += Math.max(1, Math.round(end / 25)); if(n >= end){ n = end; clearInterval(id); } el.textContent = n + "+"; }, 40);
  });
}
const statsEl = document.querySelector(".stats");
if(statsEl) new IntersectionObserver((e, o) => { if(e[0].isIntersecting){ countUp(); o.disconnect(); } }, {threshold:.5}).observe(statsEl);

/* ---------- Projects slider ---------- */
const track = document.getElementById("track");
if(track){
const sdots = document.getElementById("sdots");
track.innerHTML = projects.map(p => `
  <article class="card">
    <div class="thumb"><img src="${p.img}" alt="${p.title} preview" loading="lazy"></div>
    <div class="cb">
      <h3>${p.title}</h3>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <p>${p.desc}</p>
      <a class="btn" href="${p.link}" target="_blank" rel="noopener">View project</a>
    </div>
  </article>`).join("");
const cards = [...track.children];
sdots.innerHTML = cards.map((_, i) => `<button aria-label="Project ${i+1}"></button>`).join("");
const sd = [...sdots.children];
const step = () => cards[0].offsetWidth + 21;
function updateDots(){
  const i = Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
  sd.forEach((d, n) => d.classList.toggle("on", n === i));
}
sd.forEach((d, i) => d.onclick = () => track.scrollTo({left: i * step(), behavior:"smooth"}));
document.getElementById("next").onclick = () => track.scrollBy({left: step(), behavior:"smooth"});
document.getElementById("prev").onclick = () => track.scrollBy({left: -step(), behavior:"smooth"});
track.addEventListener("scroll", updateDots, {passive:true});
track.addEventListener("keydown", e => {
  if(e.key === "ArrowRight") track.scrollBy({left: step(), behavior:"smooth"});
  if(e.key === "ArrowLeft") track.scrollBy({left: -step(), behavior:"smooth"});
});
updateDots();
}

/* ---------- Contact form (opens email app) ---------- */

// Your Gmail address

const myemail = "YOUR_GMAIL@gmail.com";

const formEl = document.getElementById("form");

if (formEl) {
    formEl.addEventListener("submit", function(e) {
        e.preventDefault();

        const f = new FormData(e.target);

        const name = f.get("name");
        const email = f.get("email");
        const message = f.get("msg");

        const subject = "Portfolio message from " + name;

        const body = `${message}

From: ${name}
Email: ${email}`;

        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(myEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.open(gmailLink, "_blank");
    });
}

/* ---------- Cursor glow (desktop) ---------- */
const glow = document.querySelector(".glow");
window.addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, {passive:true});

/* ---------- Menu links: close mobile menu + highlight current section ---------- */
document.querySelectorAll(".desk a, .menu a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));
const spySections = [...document.querySelectorAll("main > section[id]")];
if(spySections.length > 1){
  const menuLinks = document.querySelectorAll(".desk a, .menu a");
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if(en.isIntersecting) menuLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }), {rootMargin:"-45% 0px -50% 0px"});
  spySections.forEach(s => spy.observe(s));
}