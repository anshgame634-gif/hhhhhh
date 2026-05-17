/* ===========================================================
   Smart Art Gallery — Shared Script
   Handles navigation, SVG art rendering, dynamic listings,
   reveal animations, and checkout interactions.
   =========================================================== */
/* ---------- URL helpers ---------- */
function qs(name){ return new URLSearchParams(location.search).get(name); }
/* ---------- SVG ART RENDERER ----------
   Generates an in-browser "example photo" for every product so
   we don't depend on external images. If a real image path is
   added to data.js (image: "images/foo.jpg"), it's used instead. */
function renderArt(target, { palette = ["#5C1A1B","#C8A96B","#F8F4EE"], style = "abstract", seed = 1 } = {}){
  if (!target) return;
  // If target has data-image, use it
  const img = target.getAttribute("data-image");
  if (img){
    target.style.background = `center/cover no-repeat url("${img}")`;
    return;
  }
  const [c1,c2,c3] = palette;
  const r = (s) => { // tiny seeded random
    let x = Math.sin(seed * 9301 + s * 49297) * 233280;
    return x - Math.floor(x);
  };
  let inner = "";
  switch(style){
    case "landscape":
      inner = `
        <defs><linearGradient id="g${seed}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c2}"/>
        </linearGradient></defs>
        <rect width="100" height="100" fill="url(#g${seed})"/>
        <path d="M0,70 Q25,55 50,65 T100,60 L100,100 L0,100Z" fill="${c1}" opacity=".85"/>
        <path d="M0,80 Q30,70 55,78 T100,75 L100,100 L0,100Z" fill="${c1}"/>
        <circle cx="${20+r(1)*60}" cy="22" r="6" fill="${c2}" opacity=".8"/>`;
      break;
    case "geometric":
      inner = `
        <rect width="100" height="100" fill="${c3}"/>
        <rect x="${10+r(1)*10}" y="${10+r(2)*10}" width="${30+r(3)*20}" height="${40+r(4)*20}" fill="${c1}"/>
        <circle cx="${60+r(5)*20}" cy="${30+r(6)*15}" r="${10+r(7)*10}" fill="${c2}" opacity=".85"/>
        <rect x="${20+r(8)*30}" y="${65+r(9)*10}" width="${30+r(10)*30}" height="6" fill="${c2}"/>`;
      break;
    case "floral":
      inner = `
        <rect width="100" height="100" fill="${c3}"/>
        <g transform="translate(50,55)">
          ${Array.from({length:7}).map((_,i)=>{
            const a=(i/7)*Math.PI*2; const x=Math.cos(a)*14; const y=Math.sin(a)*14;
            return `<ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="${c1}" opacity=".75" transform="rotate(${i*51} ${x} ${y})"/>`;
          }).join("")}
          <circle r="8" fill="${c2}"/>
        </g>
        <path d="M50,68 Q48,85 45,98" stroke="${c1}" stroke-width="2" fill="none"/>`;
      break;
    case "portrait":
      inner = `
        <rect width="100" height="100" fill="${c3}"/>
        <ellipse cx="50" cy="42" rx="18" ry="22" fill="${c2}" opacity=".9"/>
        <path d="M22,100 Q50,60 78,100 Z" fill="${c1}"/>
        <ellipse cx="50" cy="58" rx="6" ry="2" fill="${c1}" opacity=".5"/>`;
      break;
    case "ornate":
      inner = `
        <rect width="100" height="100" fill="${c1}"/>
        <rect x="10" y="10" width="80" height="80" fill="none" stroke="${c2}" stroke-width="2"/>
        <rect x="16" y="16" width="68" height="68" fill="${c3}" opacity=".1"/>
        <g stroke="${c2}" stroke-width="1.2" fill="none">
          <path d="M50,20 Q60,30 50,40 Q40,30 50,20Z"/>
          <path d="M50,60 Q60,70 50,80 Q40,70 50,60Z"/>
          <path d="M20,50 Q30,60 40,50 Q30,40 20,50Z"/>
          <path d="M60,50 Q70,60 80,50 Q70,40 60,50Z"/>
        </g>
        <circle cx="50" cy="50" r="6" fill="${c2}"/>`;
      break;
    case "gilded":
      inner = `
        <defs><linearGradient id="gg${seed}" x1="0" x2="1">
          <stop offset="0" stop-color="${c2}"/><stop offset=".5" stop-color="#fff3c4"/><stop offset="1" stop-color="${c2}"/>
        </linearGradient></defs>
        <rect width="100" height="100" fill="${c1}"/>
        <rect x="6" y="6" width="88" height="88" fill="none" stroke="url(#gg${seed})" stroke-width="3"/>
        <rect x="14" y="14" width="72" height="72" fill="${c3}" opacity=".08"/>
        <circle cx="50" cy="50" r="22" fill="none" stroke="url(#gg${seed})" stroke-width="1.5"/>
        <text x="50" y="56" text-anchor="middle" font-family="Playfair Display,serif" font-size="22" fill="${c2}" font-style="italic">SA</text>`;
      break;
    case "brushstrokes":
      inner = `
        <rect width="100" height="100" fill="${c3}"/>
        ${Array.from({length:14}).map((_,i)=>{
          const x=r(i*2)*100, y=r(i*3)*100, w=10+r(i*5)*60, h=2+r(i*7)*6;
          const col=i%3===0?c1:i%3===1?c2:c1;
          return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" opacity=".75" transform="rotate(${r(i*11)*180} ${x} ${y})"/>`;
        }).join("")}`;
      break;
    case "abstract":
    default:
      inner = `
        <rect width="100" height="100" fill="${c3}"/>
        <circle cx="${20+r(1)*60}" cy="${20+r(2)*60}" r="${20+r(3)*15}" fill="${c1}" opacity=".75"/>
        <circle cx="${20+r(4)*60}" cy="${20+r(5)*60}" r="${15+r(6)*15}" fill="${c2}" opacity=".7"/>
        <path d="M0,${60+r(7)*30} Q50,${20+r(8)*40} 100,${50+r(9)*30}" stroke="${c1}" stroke-width="2" fill="none" opacity=".6"/>`;
  }
  target.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">${inner}</svg>`;
}
/* ---------- NAV ---------- */
function initNav(){
  const burger = document.querySelector(".burger");
  const links = document.querySelector(".nav-links");
  if (burger && links){
    burger.addEventListener("click", () => links.classList.toggle("open"));
  }
}
/* ---------- REVEAL ---------- */
function initReveal(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }});
  }, { threshold:.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
/* ---------- HOME: render categories + previews ---------- */
function renderHome(){
  const grid = document.getElementById("category-grid");
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map((c, i) => `
    <a class="cat-card reveal" href="category.html?cat=${c.id}" style="transition-delay:${i*60}ms">
      <div class="cat-thumb">
        <span class="cat-tag">0${i+1} · ${c.name}</span>
        <div class="art-canvas" data-art='${JSON.stringify({palette:c.palette,style:c.style,seed:i+1})}'></div>
      </div>
      <div class="cat-body">
        <h3>${c.name}</h3>
        <p>${c.tagline}</p>
        <span class="cat-link">Explore collection</span>
      </div>
    </a>
  `).join("");
  hydrateArt();
  initReveal();
}
/* ---------- CATEGORY page: render products of one category ---------- */
function renderCategory(){
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const catId = qs("cat") || "original";
  const cat = getCategory(catId);
  const list = PRODUCTS[catId] || [];
  // Header
  const head = document.getElementById("cat-head");
  if (head && cat){
    head.innerHTML = `
      <div class="crumb"><a href="index.html">Home</a> · ${cat.name}</div>
      <h1>${cat.name} Collection</h1>
      <p>${cat.description}</p>`;
    document.title = `${cat.name} Collection — Smart Art Gallery`;
  }
  grid.innerHTML = list.map((p, i) => `
    <article class="product reveal" style="transition-delay:${i*60}ms">
      <div class="product-thumb">
        <div class="art-canvas" data-art='${JSON.stringify({palette:p.palette,style:p.style,seed:i+10})}' ${p.image?`data-image="${p.image}"`:""}></div>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-row">
          <span class="price">$${p.price.toLocaleString()}</span>
          <a class="buy-btn" href="checkout.html?id=${p.id}">Buy Now</a>
        </div>
      </div>
    </article>
  `).join("");
  hydrateArt();
  initReveal();
}
/* ---------- CHECKOUT ---------- */
function renderCheckout(){
  const root = document.getElementById("checkout-root");
  if (!root) return;
  const id = qs("id");
  const p = getProduct(id) || getProduct("o1");
  let qty = 1;
  const shipping = 45;
  const update = () => {
    const subtotal = p.price * qty;
    const total = subtotal + shipping;
    root.querySelector("[data-subtotal]").textContent = "$" + subtotal.toLocaleString();
    root.querySelector("[data-total]").textContent = "$" + total.toLocaleString();
    root.querySelector("[data-qty]").textContent = qty;
  };
  root.innerHTML = `
    <div class="checkout-grid">
      <section class="panel reveal">
        <h2>Customer Details</h2>
        <p class="panel-sub">We'll use this information to deliver your artwork with white-glove care.</p>
        <form class="form" onsubmit="event.preventDefault(); confirmPurchase();">
          <div class="field"><label>First name</label><input type="text" required placeholder="Eleanor"></div>
          <div class="field"><label>Last name</label><input type="text" required placeholder="Vance"></div>
          <div class="field full"><label>Email</label><input type="email" required placeholder="you@example.com"></div>
          <div class="field full"><label>Shipping address</label><input type="text" required placeholder="221B Baker Street"></div>
          <div class="field"><label>City</label><input type="text" required placeholder="London"></div>
          <div class="field"><label>Postal code</label><input type="text" required placeholder="NW1 6XE"></div>
          <div class="field full"><label>Country</label>
            <select required>
              <option>United Kingdom</option><option>United States</option><option>France</option>
              <option>Germany</option><option>India</option><option>United Arab Emirates</option>
            </select>
          </div>
          <div class="field full"><label>Delivery notes (optional)</label><textarea rows="3" placeholder="Concierge access, preferred delivery window…"></textarea></div>
          <button type="submit" class="purchase-btn full">Complete Purchase</button>
        </form>
      </section>
      <aside class="panel reveal" style="transition-delay:120ms">
        <h2>Order Summary</h2>
        <p class="panel-sub">Review your selected artwork.</p>
        <div class="summary-item">
          <div class="summary-thumb">
            <div class="art-canvas" data-art='${JSON.stringify({palette:p.palette,style:p.style,seed:5})}' ${p.image?`data-image="${p.image}"`:""}></div>
          </div>
          <div class="summary-meta">
            <h4>${p.name}</h4>
            <span>${(p.category||"").toUpperCase()} · $${p.price.toLocaleString()}</span>
            <div class="qty">
              <button type="button" onclick="changeQty(-1)" aria-label="decrease">−</button>
              <span data-qty>1</span>
              <button type="button" onclick="changeQty(1)" aria-label="increase">+</button>
            </div>
          </div>
        </div>
        <div class="totals">
          <div class="row"><span>Subtotal</span><span data-subtotal>$${p.price.toLocaleString()}</span></div>
          <div class="row"><span>White-glove shipping</span><span>$${shipping}</span></div>
          <div class="row total"><span>Total</span><span data-total>$${(p.price+shipping).toLocaleString()}</span></div>
        </div>
      </aside>
    </div>
  `;
  window.changeQty = (d) => { qty = Math.max(1, qty + d); update(); };
  window.confirmPurchase = () => {
    alert(`Thank you! Your purchase of "${p.name}" has been received.\nA confirmation will be sent to your email.`);
    location.href = "index.html";
  };
  hydrateArt();
  initReveal();
}
/* ---------- Hydrate every .art-canvas with SVG art ---------- */
function hydrateArt(){
  document.querySelectorAll(".art-canvas").forEach((el) => {
    if (el.dataset.hydrated) return;
    el.dataset.hydrated = "1";
    let cfg = {};
    try { cfg = JSON.parse(el.getAttribute("data-art") || "{}"); } catch(e){}
    renderArt(el, cfg);
  });
}
/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  renderHome();
  renderCategory();
  renderCheckout();
  hydrateArt();
  initReveal();
});
