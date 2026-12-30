// Shared header, footer, news and forms.
const FORM_ENDPOINT = ""; // e.g. a Formspree URL. Empty = opens the visitor's email app.
const EMAIL = "sarahwamala19@gmail.com";
const PAGES = [["index","Home"],["about","About"],["academics","Academics"],["admissions","Admissions"],["tuition","Fees"],["school-life","School Life"],["gallery","Gallery"],["news","News"],["contact","Contact"]];
const current = location.pathname.split("/").pop().replace(".html","") || "index";
const links = PAGES.map(([u,t]) => `<a href="${u}.html"${u===current?' class="active" aria-current="page"':''}>${t}</a>`).join("");
const brand = `<a class="brand" href="index.html"><img src="images/logo.jpg" alt="Ebenezer Junior Pre School crest" width="44" height="44"><span class="brand-text"><strong>Ebenezer Schools</strong><small>Lugazi · Since 2009</small></span></a>`;
document.querySelector("#site-header").outerHTML = `<header class="site-header"><div class="container header-inner">${brand}<button class="hamburger" aria-label="Menu" aria-expanded="false">☰</button><nav class="main-nav">${links}</nav></div></header>`;
document.querySelector("#site-footer").innerHTML = `<footer class="site-footer"><div class="container foot"><div>${brand}<p>Nursery and Primary education.</p></div><nav>${links}</nav><div><p><a href="tel:+256752948165">0752 948165</a><br><a href="mailto:${EMAIL}">${EMAIL}</a><br>Lugazi, Uganda<br><small>Contact details awaiting verification</small></p><p><small>Facebook, X and Instagram: accounts to be supplied</small></p></div></div><p class="container">© ${new Date().getFullYear()} Ebenezer Schools Lugazi</p></footer><a href="#" class="to-top" aria-label="Back to top">↑</a>`;
const toggle = document.querySelector(".hamburger");
toggle.onclick = () => toggle.setAttribute("aria-expanded", document.querySelector(".main-nav").classList.toggle("open"));

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const list = document.querySelector("#news-list");
if (list) fetch("data/news.json").then(r => r.json()).then(items => {
  list.innerHTML = items.map(n => `<article class="card">${n.image ? `<img src="${esc(n.image)}" alt="">` : '<div class="photo">Featured image</div>'}<h3>${esc(n.title)}</h3><p><small>${esc(n.type)}, ${esc(n.date)}</small></p><details><summary>Read more</summary><p>${esc(n.body)}</p></details></article>`).join("");
}).catch(() => list.textContent = "News could not be loaded.");

document.querySelectorAll(".enquiry").forEach(form => form.onsubmit = async e => {
  e.preventDefault();
  const data = new FormData(form), status = form.querySelector(".form-status");
  if (data.get("_gotcha")) return;
  if (!FORM_ENDPOINT) {
    const body = [...data].filter(([k]) => k !== "_gotcha").map(([k,v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.dataset.kind)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open. Press send there to deliver your enquiry, or call 0752 948165.";
    return;
  }
  try {
    const r = await fetch(FORM_ENDPOINT, {method:"POST", body:data, headers:{Accept:"application/json"}});
    if (!r.ok) throw 0;
    form.reset(); status.textContent = "Enquiry sent. Thank you.";
  } catch { status.textContent = "Not sent. Please try again or call 0752 948165."; }
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -9}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
