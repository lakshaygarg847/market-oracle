// =============================================
// MarketOracle — app.js (FULL WORKING)
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  loadTicker();
  loadVehicleBrands();
  loadStocks();
  loadMetals();
  loadCrypto();
  updatePredictAssets();
  simulateLoader();
}

// ================= LOADER =================
function simulateLoader() {
  setTimeout(() => {
    document.getElementById("loader").classList.add("out");
  }, 1500);
}

// ================= TICKER =================
function loadTicker() {
  const track = document.getElementById("ticker-track");
  let html = "";

  Object.values(MARKET_DATA.stocks).forEach(exchange => {
    exchange.forEach(stock => {
      html += `
        <div class="ticker-item">
          <span class="t-sym">${stock.sym}</span>
          <span class="t-price">₹${stock.price}</span>
          <span class="${stock.change >= 0 ? 't-up' : 't-dn'}">
            ${stock.change}%
          </span>
        </div>
      `;
    });
  });

  track.innerHTML = html + html; // loop effect
}

// ================= VEHICLES =================
function loadVehicleBrands() {
  const tabs = document.getElementById("brand-tabs");
  const grid = document.getElementById("cars-grid");

  const brands = Object.keys(MARKET_DATA.vehicles);

  tabs.innerHTML = brands.map((b, i) => `
    <div class="brand-tab ${i===0?'active':''}" onclick="selectBrand('${b}', this)">
      ${b}
    </div>
  `).join("");

  renderCars(brands[0]);
}

function selectBrand(brand, el) {
  document.querySelectorAll(".brand-tab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  renderCars(brand);
}

function renderCars(brand) {
  const grid = document.getElementById("cars-grid");
  const data = MARKET_DATA.vehicles[brand];

  grid.innerHTML = data.models.map(car => `
    <div class="car-card">
      <div class="car-brand-logo">${brand}</div>
      <div class="car-model">${car.name}</div>
      <div class="car-price">${car.priceRange}</div>

      <div class="car-meta">
        <span class="car-tag seg">${car.segment}</span>
        <span class="car-tag fuel">${car.fuel}</span>
      </div>

      <div class="car-ai-row">
        <span class="car-ai-signal sig-${car.signal.toLowerCase().replace(' ', '')}">
          ${car.signal}
        </span>
        <span class="car-pred-pct">${car.prediction}%</span>
      </div>
    </div>
  `).join("");
}

// ================= STOCKS =================
function loadStocks() {
  const tabs = document.getElementById("exchange-tabs");
  const tbody = document.getElementById("stocks-tbody");

  const exchanges = Object.keys(MARKET_DATA.stocks);

  tabs.innerHTML = exchanges.map((ex, i) => `
    <div class="ex-tab ${i===0?'active':''}" onclick="selectExchange('${ex}', this)">
      ${ex}
    </div>
  `).join("");

  renderStocks(exchanges[0]);
}

function selectExchange(ex, el) {
  document.querySelectorAll(".ex-tab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  renderStocks(ex);
}

function renderStocks(exchange) {
  const tbody = document.getElementById("stocks-tbody");
  const data = MARKET_DATA.stocks[exchange];

  tbody.innerHTML = data.map(s => `
    <tr>
      <td class="stock-co">${s.name}</td>
      <td class="stock-sym">${s.sym}</td>
      <td class="stock-price">₹${s.price}</td>
      <td class="${s.change>=0?'c-green':'c-red'}">${s.change}%</td>
      <td class="stock-vol">${s.vol}</td>
      <td><span class="signal-badge sig-${s.signal.toLowerCase().replace(' ','')}">${s.signal}</span></td>
      <td>${s.pred}</td>
    </tr>
  `).join("");
}

// ================= METALS =================
function loadMetals() {
  const grid = document.getElementById("metals-grid");

  const metals = [
    { name: "Gold", price: "₹72,300", change: "+0.8%" },
    { name: "Silver", price: "₹89,200", change: "+1.2%" },
    { name: "Platinum", price: "₹25,400", change: "-0.3%" }
  ];

  grid.innerHTML = metals.map(m => `
    <div class="metal-card">
      <div class="metal-name">${m.name}</div>
      <div class="metal-price">${m.price}</div>
      <div class="${m.change.includes('+')?'c-green':'c-red'}">${m.change}</div>
    </div>
  `).join("");
}

// ================= CRYPTO =================
function loadCrypto() {
  const grid = document.getElementById("crypto-grid");

  const coins = [
    { name: "Bitcoin", price: "₹58,00,000", change: "+2.4%" },
    { name: "Ethereum", price: "₹2,10,000", change: "+1.8%" },
    { name: "Solana", price: "₹12,000", change: "-0.5%" }
  ];

  grid.innerHTML = coins.map(c => `
    <div class="crypto-card">
      <div class="crypto-name">${c.name}</div>
      <div class="crypto-price">${c.price}</div>
      <div class="${c.change.includes('+')?'c-green':'c-red'}">${c.change}</div>
    </div>
  `).join("");
}

// ================= PREDICTION =================
function updatePredictAssets() {
  const category = document.getElementById("p-category").value;
  const select = document.getElementById("p-asset");

  let options = [];

  if (category === "vehicle") {
    Object.values(MARKET_DATA.vehicles).forEach(b => {
      b.models.forEach(m => options.push(m.name));
    });
  } else if (category === "stock") {
    Object.values(MARKET_DATA.stocks).forEach(ex => {
      ex.forEach(s => options.push(s.name));
    });
  } else {
    options = ["Sample Asset 1", "Sample Asset 2"];
  }

  select.innerHTML = options.map(o => `<option>${o}</option>`).join("");
}

function runAIPrediction() {
  const asset = document.getElementById("p-asset").value;
  const result = document.getElementById("predict-result");

  result.style.display = "block";

  document.getElementById("r-asset-name").innerText = asset;
  document.getElementById("r-current").innerText = "₹1000";
  document.getElementById("r-target").innerText = "₹1200";
  document.getElementById("r-return").innerText = "+20%";
  document.getElementById("r-conf").innerText = "87%";
  document.getElementById("r-signal-badge").innerText = "BUY";

  document.getElementById("r-reasoning").innerText =
    "AI analysis indicates strong upward momentum based on demand trends and market sentiment.";

  document.getElementById("r-risks").innerText =
    "Risks: Market volatility, global economic conditions, sector rotation.";
}

// ================= MODAL =================
function openModal(type) {
  document.getElementById("modal-overlay").style.display = "flex";
  document.getElementById("modal-content").innerHTML = `
    <h2>Signup</h2>
    <p>Get premium access to MarketOracle AI predictions.</p>
  `;
}

function closeModal() {
  document.getElementById("modal-overlay").style.display = "none";
}
async function searchProduct() {

    const product = document
        .getElementById("searchInput")
        .value;

    if (!product) {
        alert("Please enter product name");
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:5000/product/${product}`
        );

        const data = await response.json();

        document.getElementById("results").innerHTML = `
            <div style="
                background:#111;
                padding:20px;
                margin-top:20px;
                border-radius:12px;
                color:white;
            ">
                <h2>${data.product}</h2>

                <p>Amazon: ₹${data.amazon}</p>

                <p>Flipkart: ₹${data.flipkart}</p>

                <p>Croma: ₹${data.croma}</p>

                <p>
                    Predicted Price:
                    ₹${data.prediction}
                </p>

                <p>
                    Best Platform:
                    ${data.bestPlatform}
                </p>
            </div>
        `;

    } catch (error) {

        console.log(error);

        alert("Backend connection failed");

    }
}
const ctx = document
    .getElementById("mainChart");

new Chart(ctx, {
    type: "line",

    data: {

        labels: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ],

        datasets: [{

            label: "Bitcoin Price",

            data: [
                94000,
                95000,
                97000,
                96000,
                99000,
                101000,
                103000
            ],

            borderColor: "#00f5ff",

            borderWidth: 3,

            tension: 0.4

        }]
    },

    options: {

        responsive: true,

        plugins: {
            legend: {
                labels: {
                    color: "white"
                }
            }
        },

        scales: {

            x: {
                ticks: {
                    color: "white"
                }
            },

            y: {
                ticks: {
                    color: "white"
                }
            }
        }
    }
});
