/* =====================================================
   MARKETORACLE — app.js
   ===================================================== */

let mainChartInstance = null;

function formatCurrency(val, symbol = "₹") {
  if (symbol === "₹") {
    return "₹" + Number(val).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }
  return "$" + Number(val).toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function getSignalClass(signal) {
  if (signal === "BUY") return "sig-buy";
  if (signal === "HOLD") return "sig-hold";
  return "sig-sell";
}

function hideLoader() {
  const loader = document.getElementById("loader");
  const loadText = document.getElementById("load-text");
  if (!loader) return;
  if (loadText) loadText.textContent = "ORACLE READY";
  loader.classList.add("out");
  setTimeout(() => { loader.style.display = "none"; }, 500);
}

/* ---- HERO CANVAS ---- */
function initHeroCanvas() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, dots;

  function resize() {
    w = canvas.width = canvas.offsetWidth || window.innerWidth;
    h = canvas.height = canvas.offsetHeight || window.innerHeight;
    dots = Array.from({ length: 45 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 200, 255, 0.7)";
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const d2 = dots[j];
        const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.strokeStyle = `rgba(0, 200, 255, ${0.15 * (1 - dist / 130)})`;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize);
  draw();
}

/* ---- LIVE TICKER ---- */
function renderTicker() {
  const track = document.getElementById("ticker-track");
  if (!track) return;
  const items = [
    ...VEHICLES_DATA.slice(0, 4).map(v => ({ sym: `${v.brand.split(" ")[0].toUpperCase()} ${v.model.toUpperCase()}`, price: v.priceRange.split("–")[0].trim(), chg: `+${v.predPct}%`, up: true })),
    ...STOCKS_DATA.slice(0, 5).map(s => ({ sym: s.sym, price: formatCurrency(s.price, s.currency), chg: `${s.change >= 0 ? "+" : ""}${s.change}%`, up: s.change >= 0 })),
    ...CRYPTO_DATA.slice(0, 4).map(c => ({ sym: c.sym, price: formatCurrency(c.price, c.currency), chg: `${c.change >= 0 ? "+" : ""}${c.change}%`, up: c.change >= 0 }))
  ];
  const html = items.map(i => `<div class="ticker-item"><span class="t-sym">${i.sym}</span><span class="t-price">${i.price}</span><span class="${i.up ? "t-up" : "t-dn"}">${i.chg}</span></div>`).join("");
  track.innerHTML = html + html;
}

/* ---- VEHICLES ---- */
function initVehicles() {
  const tabsEl = document.getElementById("brand-tabs");
  if (!tabsEl) return;
  const brands = ["All", ...new Set(VEHICLES_DATA.map(v => v.brand))];
  tabsEl.innerHTML = brands.map((b, idx) => `<button class="brand-tab ${idx === 0 ? "active" : ""}" onclick="filterBrand('${b}', this)">${b}</button>`).join("");
  renderVehicles("All");
}

function filterBrand(brand, btn) {
  document.querySelectorAll(".brand-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderVehicles(brand);
}

function renderVehicles(brand) {
  const grid = document.getElementById("cars-grid");
  if (!grid) return;
  const list = brand === "All" ? VEHICLES_DATA : VEHICLES_DATA.filter(v => v.brand === brand);
  grid.innerHTML = list.map(car => {
    const sigClass = getSignalClass(car.signal);
    const pctClass = car.predPct >= 0 ? "c-green" : "c-red";
    return `
      <div class="car-card" style="--cc-color: ${car.color}" onclick="predictSpecificCar('${car.id}')">
        <div class="car-img-wrap">
          <img src="${car.image}" alt="${car.brand} ${car.model}" class="car-img" loading="lazy" onerror="this.onerror=null; this.src=CAR_FALLBACK_IMG;" />
          <span class="car-img-badge">${car.segment}</span>
        </div>
        <div class="car-body">
          <div class="car-brand-logo">${car.brand}</div>
          <div class="car-model">${car.model}</div>
          <div class="car-price">${car.priceRange}</div>
          <div class="car-price-sub">Ex-Showroom India (2026)</div>
          <div class="car-meta">
            <span class="car-tag seg">${car.segment}</span>
            <span class="car-tag fuel">${car.fuel}</span>
          </div>
          <div class="car-ai-row">
            <span class="car-ai-signal ${sigClass}">AI ${car.signal}</span>
            <span class="car-pred-pct ${pctClass}">+${car.predPct}% (1Y)</span>
          </div>
        </div>
      </div>`;
  }).join("");
}

function predictSpecificCar(carId) {
  const cat = document.getElementById("p-category");
  const asset = document.getElementById("p-asset");
  if (cat && asset) {
    cat.value = "vehicle";
    updatePredictAssets();
    asset.value = carId;
    document.getElementById("predict").scrollIntoView({ behavior: "smooth" });
    runAIPrediction();
  }
}

/* ---- STOCKS ---- */
function initStocks() {
  const tabsEl = document.getElementById("exchange-tabs");
  if (!tabsEl) return;
  const exchanges = ["All", "NSE", "NASDAQ", "NYSE"];
  tabsEl.innerHTML = exchanges.map((ex, idx) => `<button class="ex-tab ${idx === 0 ? "active" : ""}" onclick="filterExchange('${ex}', this)">${ex}</button>`).join("");
  renderStocks("All");
}

function filterExchange(ex, btn) {
  document.querySelectorAll(".ex-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderStocks(ex);
}

function renderStocks(ex) {
  const tbody = document.getElementById("stocks-tbody");
  if (!tbody) return;
  const list = ex === "All" ? STOCKS_DATA : STOCKS_DATA.filter(s => s.exchange === ex);
  tbody.innerHTML = list.map(s => `
    <tr>
      <td class="stock-co">${s.company}</td>
      <td class="stock-sym">${s.sym} · ${s.exchange}</td>
      <td class="stock-price">${formatCurrency(s.price, s.currency)}</td>
      <td class="${s.change >= 0 ? "c-green" : "c-red"}">${s.change >= 0 ? "+" : ""}${s.change}%</td>
      <td class="stock-vol">${s.vol}</td>
      <td><span class="signal-badge ${getSignalClass(s.signal)}">${s.signal}</span></td>
      <td class="pred-arrow c-green">▲ ${s.pred}</td>
    </tr>`).join("");
}

/* ---- METALS ---- */
function renderMetals() {
  const grid = document.getElementById("metals-grid");
  if (!grid) return;
  grid.innerHTML = METALS_DATA.map(m => `
    <div class="metal-card">
      <span class="metal-icon">${m.icon}</span>
      <div class="metal-name">${m.name}</div>
      <div class="metal-sym">${m.sym}</div>
      <div class="metal-price">${formatCurrency(m.price, m.currency)}</div>
      <div class="metal-change ${m.change >= 0 ? "c-green" : "c-red"}">${m.change >= 0 ? "▲ +" : "▼ "}${m.change}% (24H)</div>
      <div class="metal-stats">
        <div class="ms-item"><label>Day High</label><span>${m.high}</span></div>
        <div class="ms-item"><label>Day Low</label><span>${m.low}</span></div>
        <div class="ms-item"><label>AI Target</label><span class="c-green">${m.target}</span></div>
        <div class="ms-item"><label>Signal</label><span class="c-gold">${m.signal}</span></div>
      </div>
    </div>`).join("");
}

/* ---- CRYPTO ---- */
function renderCrypto() {
  const grid = document.getElementById("crypto-grid");
  if (!grid) return;
  grid.innerHTML = CRYPTO_DATA.map(c => `
    <div class="crypto-card">
      <div class="crypto-rank">RANK ${c.rank}</div>
      <div class="crypto-name">${c.name}</div>
      <div class="crypto-sym">${c.sym}/USD</div>
      <div class="crypto-price">${formatCurrency(c.price, c.currency)}</div>
      <div class="crypto-change ${c.change >= 0 ? "c-green" : "c-red"}">${c.change >= 0 ? "+" : ""}${c.change}%</div>
      <div class="crypto-mcap">MCap: ${c.mcap}</div>
      <span class="crypto-signal ${getSignalClass(c.signal)}">AI ${c.signal} · +${c.predPct}%</span>
    </div>`).join("");
}

/* ---- AI PREDICTION ENGINE ---- */
function updatePredictAssets() {
  const cat = document.getElementById("p-category").value;
  const select = document.getElementById("p-asset");
  if (!select) return;
  let options = [];
  if (cat === "vehicle") options = VEHICLES_DATA.map(v => ({ value: v.id, label: `${v.brand} ${v.model} (${v.priceRange})` }));
  else if (cat === "stock") options = STOCKS_DATA.map(s => ({ value: s.sym, label: `${s.company} (${s.sym})` }));
  else if (cat === "gold") options = METALS_DATA.map(m => ({ value: m.sym, label: m.name }));
  else if (cat === "crypto") options = CRYPTO_DATA.map(c => ({ value: c.sym, label: `${c.name} (${c.sym})` }));
  else options = (EXTRA_ASSETS[cat] || []).map(a => ({ value: a.name, label: a.name }));
  select.innerHTML = options.map(o => `<option value="${o.value}">${o.label}</option>`).join("");
}

function runAIPrediction() {
  const cat = document.getElementById("p-category").value;
  const assetVal = document.getElementById("p-asset").value;
  const timeframe = document.getElementById("p-time").value;
  const investAmt = parseFloat(document.getElementById("p-amount").value) || 0;

  let item = null;
  if (cat === "vehicle") {
    const v = VEHICLES_DATA.find(x => x.id === assetVal) || VEHICLES_DATA[0];
    item = { name: `${v.brand} ${v.model}`, price: v.price, currency: "₹", signal: v.signal, basePct: v.predPct };
  } else if (cat === "stock") {
    const s = STOCKS_DATA.find(x => x.sym === assetVal) || STOCKS_DATA[0];
    item = { name: `${s.company} (${s.sym})`, price: s.price, currency: s.currency, signal: s.signal, basePct: parseFloat(s.pred) };
  } else if (cat === "gold") {
    const m = METALS_DATA.find(x => x.sym === assetVal) || METALS_DATA[0];
    item = { name: m.name, price: m.price, currency: m.currency, signal: m.signal, basePct: m.predPct };
  } else if (cat === "crypto") {
    const c = CRYPTO_DATA.find(x => x.sym === assetVal) || CRYPTO_DATA[0];
    item = { name: `${c.name} (${c.sym})`, price: c.price, currency: c.currency, signal: c.signal, basePct: c.predPct };
  } else {
    const a = (EXTRA_ASSETS[cat] || []).find(x => x.name === assetVal) || EXTRA_ASSETS.forex[0];
    item = { name: a.name, price: a.price, currency: a.currency, signal: a.signal, basePct: a.predPct };
  }

  const tfMultiplier = { "1 Week": 0.15, "1 Month": 0.35, "3 Months": 0.6, "6 Months": 0.85, "1 Year": 1.0 }[timeframe] || 1.0;
  const expectedPct = +(item.basePct * tfMultiplier).toFixed(2);
  const targetPrice = item.price * (1 + expectedPct / 100);
  const confidence = Math.min(96, Math.max(76, Math.round(88 - Math.abs(expectedPct) * 0.3)));

  document.getElementById("predict-result").style.display = "block";
  document.getElementById("r-asset-name").textContent = item.name;
  const badge = document.getElementById("r-signal-badge");
  badge.textContent = `AI ${item.signal}`;
  badge.className = `result-signal ${getSignalClass(item.signal)}`;
  document.getElementById("r-current").textContent = formatCurrency(item.price, item.currency);
  document.getElementById("r-target").textContent = formatCurrency(targetPrice, item.currency);
  const retEl = document.getElementById("r-return");
  retEl.textContent = `${expectedPct >= 0 ? "+" : ""}${expectedPct}%`;
  retEl.className = `rm-val ${expectedPct >= 0 ? "c-green" : "c-red"}`;
  document.getElementById("r-conf").textContent = `${confidence}%`;

  const investBlock = document.getElementById("r-invest-block");
  if (investAmt > 0) {
    const expectedVal = investAmt * (1 + expectedPct / 100);
    const profit = expectedVal - investAmt;
    investBlock.style.display = "block";
    document.getElementById("ri-amount").textContent = formatCurrency(investAmt, "₹");
    document.getElementById("ri-expected").textContent = formatCurrency(expectedVal, "₹");
    const profitEl = document.getElementById("ri-profit");
    profitEl.textContent = `${profit >= 0 ? "+" : ""}${formatCurrency(profit, "₹")}`;
    profitEl.className = `ri-val ${profit >= 0 ? "c-green" : "c-red"}`;
    document.getElementById("ri-breakeven").textContent = timeframe;
  } else {
    investBlock.style.display = "none";
  }

  document.getElementById("r-reasoning").textContent =
    cat === "vehicle"
      ? `MarketOracle tracks ex-showroom pricing, Indian SUV/hatchback demand cycles, and 3-year resale retention. Over ${timeframe}, ${item.name} shows steady price appreciation and strong secondary-market liquidity.`
      : `Momentum indicators, volume strength, and macro sentiment support a ${expectedPct >= 0 ? "bullish" : "cautious"} outlook for ${item.name} over the next ${timeframe}.`;
  document.getElementById("r-risks").textContent =
    "Risk Note: Market volatility, policy/tax changes, or sudden demand shifts can affect actual outcomes. For informational use only.";
}

/* ---- OFFLINE FALLBACK CHART ---- */
function drawOfflineCanvasChart(canvas, data) {
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = canvas.parentElement.clientWidth - 32);
  const h = (canvas.height = 280);
  ctx.clearRect(0, 0, w, h);
  const combined = [...data.hist, ...data.forecast.slice(7)];
  const min = Math.min(...combined) * 0.98;
  const max = Math.max(...combined) * 1.02;
  const pad = 36;
  const stepX = (w - pad * 2) / (combined.length - 1);
  const getY = val => h - pad - ((val - min) / (max - min || 1)) * (h - pad * 2);

  ctx.strokeStyle = "rgba(0,200,255,0.1)";
  for (let i = 0; i < 4; i++) {
    const y = pad + ((h - pad * 2) / 3) * i;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.strokeStyle = "#00c8ff"; ctx.lineWidth = 2.5;
  data.hist.forEach((v, idx) => { const x = pad + idx * stepX, y = getY(v); idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
  ctx.stroke();

  ctx.beginPath(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "#00e599"; ctx.lineWidth = 2.5;
  for (let idx = 6; idx < combined.length; idx++) {
    const x = pad + idx * stepX, y = getY(combined[idx]);
    idx === 6 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.setLineDash([]);
}

/* ---- DASHBOARD ---- */
function initDashboard() {
  const tabsEl = document.getElementById("dash-tabs");
  if (!tabsEl) return;
  const keys = Object.keys(DASHBOARD_SERIES);
  tabsEl.innerHTML = keys.map((k, idx) => `<button class="dash-tab ${idx === 0 ? "active" : ""}" onclick="selectDashAsset('${k}', this)">${k}</button>`).join("");
  selectDashAsset(keys[0]);
}

function selectDashAsset(key, btn) {
  if (btn) {
    document.querySelectorAll(".dash-tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
  }
  const data = DASHBOARD_SERIES[key];
  if (!data) return;

  document.getElementById("dash-asset-name").textContent = data.label;
  document.getElementById("dash-pred").textContent = data.predText;
  document.getElementById("dash-conf-pct").textContent = `${data.conf}%`;
  document.getElementById("dash-conf-bar").style.width = `${data.conf}%`;

  const sigList = document.getElementById("signals-list");
  if (sigList) {
    sigList.innerHTML = data.signals.map(s => `<div class="sig-item"><span class="sig-name">${s.name}</span><span class="sig-val ${s.cls}">${s.val}</span></div>`).join("");
  }

  const canvas = document.getElementById("mainChart");
  if (!canvas) return;
  if (typeof Chart === "undefined") { drawOfflineCanvasChart(canvas, data); return; }
  if (mainChartInstance) mainChartInstance.destroy();

  mainChartInstance = new Chart(canvas.getContext("2d"), {
    type: "line",
    data: {
      labels: ["M-6", "M-5", "M-4", "M-3", "M-2", "M-1", "NOW", "AI+1M", "AI+2M", "AI+3M"],
      datasets: [
        { label: "Historical", data: data.hist, borderColor: "#00c8ff", backgroundColor: "rgba(0,200,255,0.08)", fill: true, tension: 0.35, pointRadius: 3 },
        { label: "AI Forecast", data: data.forecast, borderColor: "#00e599", borderDash: [6, 5], backgroundColor: "rgba(0,229,153,0.06)", fill: true, tension: 0.35, pointRadius: 3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: "#6a9ab8", font: { family: "DM Mono" } } } },
      scales: {
        x: { ticks: { color: "#6a9ab8" }, grid: { color: "rgba(0,200,255,0.06)" } },
        y: { ticks: { color: "#6a9ab8" }, grid: { color: "rgba(0,200,255,0.06)" } }
      }
    }
  });
}

/* ---- MODAL ---- */
function openModal() {
  const overlay = document.getElementById("modal-overlay");
  const content = document.getElementById("modal-content");
  if (!overlay || !content) return;
  content.innerHTML = `
    <div class="modal-title">GET FREE ACCESS</div>
    <div class="modal-sub">Unlock unlimited AI forecasts across Indian vehicles, NSE stocks, gold & crypto.</div>
    <input class="modal-input" type="text" placeholder="Full Name" id="m-name">
    <input class="modal-input" type="email" placeholder="Email Address" id="m-email">
    <button class="modal-btn" onclick="submitModal()">Activate Free Account</button>
    <div class="modal-note">No credit card required · Instant activation</div>`;
  overlay.classList.add("open");
}

function submitModal() {
  const content = document.getElementById("modal-content");
  if (content) {
    content.innerHTML = `<div class="modal-title c-green">ACCESS GRANTED</div><div class="modal-sub">Your MarketOracle Pro preview is now active.</div><button class="modal-btn" onclick="closeModal()">Start Exploring</button>`;
  }
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) overlay.classList.remove("open");
}

/* ---- SEARCH BAR ---- */
function searchProduct() {
  const q = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const out = document.getElementById("results");
  if (!out) return;
  if (!q) { out.innerHTML = ""; return; }

  const carHits = VEHICLES_DATA.filter(v => `${v.brand} ${v.model} ${v.segment}`.toLowerCase().includes(q));
  const stockHits = STOCKS_DATA.filter(s => `${s.company} ${s.sym}`.toLowerCase().includes(q));
  const metalHits = METALS_DATA.filter(m => `${m.name} ${m.sym}`.toLowerCase().includes(q));
  const cryptoHits = CRYPTO_DATA.filter(c => `${c.name} ${c.sym}`.toLowerCase().includes(q));

  const lines = [
    ...carHits.map(v => `<div class="search-hit" onclick="predictSpecificCar('${v.id}')"><span>🚗 ${v.brand} ${v.model}</span><span class="c-cyan">${v.priceRange}</span></div>`),
    ...stockHits.map(s => `<div class="search-hit" onclick="document.getElementById('stocks').scrollIntoView({behavior:'smooth'})"><span>📈 ${s.company} (${s.sym})</span><span class="c-green">${formatCurrency(s.price, s.currency)}</span></div>`),
    ...metalHits.map(m => `<div class="search-hit" onclick="document.getElementById('gold').scrollIntoView({behavior:'smooth'})"><span>🏅 ${m.name}</span><span class="c-gold">${formatCurrency(m.price, m.currency)}</span></div>`),
    ...cryptoHits.map(c => `<div class="search-hit" onclick="document.getElementById('crypto').scrollIntoView({behavior:'smooth'})"><span>₿ ${c.name} (${c.sym})</span><span class="c-purple">${formatCurrency(c.price, c.currency)}</span></div>`)
  ];
  out.innerHTML = lines.length ? lines.join("") : `<div class="search-hit"><span>No matching asset found for "${q}".</span></div>`;
}

/* ---- INITIALIZE SAFELY ---- */
window.addEventListener("DOMContentLoaded", () => {
  [initHeroCanvas, renderTicker, initVehicles, initStocks, renderMetals, renderCrypto, updatePredictAssets, initDashboard].forEach(fn => {
    try { fn(); } catch (err) { console.error("Init warning:", err); }
  });
  setTimeout(hideLoader, 550);
});

setTimeout(hideLoader, 1800);
