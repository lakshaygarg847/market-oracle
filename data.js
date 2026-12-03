/* =====================================================
   MARKETORACLE — data.js
   ===================================================== */

const CAR_FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b1825"/>
          <stop offset="100%" stop-color="#132130"/>
        </linearGradient>
      </defs>
      <rect width="600" height="340" fill="url(#bg)"/>
      <path d="M120 215 L155 155 Q170 135 205 135 L365 135 Q405 135 435 162 L485 182 Q505 190 505 215 Z" fill="#18324a" stroke="#00c8ff" stroke-width="2.5"/>
      <circle cx="195" cy="220" r="32" fill="#060d15" stroke="#00c8ff" stroke-width="4"/>
      <circle cx="420" cy="220" r="32" fill="#060d15" stroke="#00c8ff" stroke-width="4"/>
      <text x="300" y="295" text-anchor="middle" fill="#6a9ab8" font-family="monospace" font-size="14" letter-spacing="3">MARKETORACLE AUTOMOTIVE</text>
    </svg>`
  );

const VEHICLES_DATA = [
  { id: "maruti-swift", brand: "Maruti Suzuki", model: "Swift", priceRange: "₹6.49 – ₹9.64 Lakh", price: 649000, unit: "₹", segment: "Hatchback", fuel: "Petrol / CNG", signal: "BUY", predPct: 4.8, color: "#00c8ff", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maruti_Suzuki_Swift_4456.JPG?width=600" },
  { id: "maruti-brezza", brand: "Maruti Suzuki", model: "Brezza", priceRange: "₹8.34 – ₹14.14 Lakh", price: 834000, unit: "₹", segment: "Compact SUV", fuel: "Petrol / CNG", signal: "BUY", predPct: 5.4, color: "#00c8ff", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2026_maruti_brezza_facelift_introduction_01.jpg?width=600" },
  { id: "maruti-grand-vitara", brand: "Maruti Suzuki", model: "Grand Vitara", priceRange: "₹10.99 – ₹20.09 Lakh", price: 1099000, unit: "₹", segment: "Midsize SUV", fuel: "Hybrid / Petrol", signal: "HOLD", predPct: 3.6, color: "#00c8ff", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Suzuki_Grand_Vitara_front.jpg?width=600" },
  { id: "tata-punch", brand: "Tata", model: "Punch", priceRange: "₹6.13 – ₹10.20 Lakh", price: 613000, unit: "₹", segment: "Micro SUV", fuel: "Petrol / CNG / EV", signal: "BUY", predPct: 6.4, color: "#00e599", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2021_Tata_Punch_Creative_(India)_front_view_01.png?width=600" },
  { id: "tata-nexon", brand: "Tata", model: "Nexon", priceRange: "₹8.00 – ₹15.50 Lakh", price: 800000, unit: "₹", segment: "Compact SUV", fuel: "Petrol / Diesel / EV", signal: "BUY", predPct: 5.9, color: "#00e599", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tata_Nexon_XM.jpg?width=600" },
  { id: "tata-harrier", brand: "Tata", model: "Harrier", priceRange: "₹14.99 – ₹25.89 Lakh", price: 1499000, unit: "₹", segment: "Midsize SUV", fuel: "Diesel", signal: "HOLD", predPct: 4.1, color: "#00e599", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2019_Tata_Harrier_front.jpg?width=600" },
  { id: "hyundai-creta", brand: "Hyundai", model: "Creta", priceRange: "₹11.00 – ₹20.30 Lakh", price: 1100000, unit: "₹", segment: "Midsize SUV", fuel: "Petrol / Diesel / EV", signal: "BUY", predPct: 7.2, color: "#f5c842", image: "https://commons.wikimedia.org/wiki/Special:FilePath/2021_Hyundai_Creta_SX(O)_CRDi_(India)_front_view.jpg?width=600" },
  { id: "hyundai-venue", brand: "Hyundai", model: "Venue", priceRange: "₹7.94 – ₹13.53 Lakh", price: 794000, unit: "₹", segment: "Compact SUV", fuel: "Petrol / Diesel", signal: "HOLD", predPct: 3.4, color: "#f5c842", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hyundai_Venue_SX_1.0_Turbo_2019.jpg?width=600" },
  { id: "mahindra-thar-roxx", brand: "Mahindra", model: "Thar ROXX", priceRange: "₹12.99 – ₹22.49 Lakh", price: 1299000, unit: "₹", segment: "Off-Road SUV", fuel: "Petrol / Diesel", signal: "BUY", predPct: 8.5, color: "#ff9500", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mahindra_Thar_ROXX_on_rocks.jpg?width=600" },
  { id: "mahindra-scorpio-n", brand: "Mahindra", model: "Scorpio-N", priceRange: "₹13.85 – ₹24.54 Lakh", price: 1385000, unit: "₹", segment: "Full SUV", fuel: "Petrol / Diesel", signal: "BUY", predPct: 6.7, color: "#ff9500", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mahindra_Scorpio.jpg?width=600" },
  { id: "kia-seltos", brand: "Kia", model: "Seltos", priceRange: "₹10.90 – ₹20.37 Lakh", price: 1090000, unit: "₹", segment: "Midsize SUV", fuel: "Petrol / Diesel", signal: "HOLD", predPct: 4.5, color: "#b388ff", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kia_Seltos_2024.jpg?width=600" },
  { id: "toyota-fortuner", brand: "Toyota", model: "Fortuner", priceRange: "₹33.43 – ₹51.44 Lakh", price: 3343000, unit: "₹", segment: "Full-Size SUV", fuel: "Petrol / Diesel", signal: "BUY", predPct: 6.8, color: "#ff4757", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_Fortuner_4x2_Legender_2025.jpg?width=600" }
];

const STOCKS_DATA = [
  { company: "Reliance Industries", sym: "RELIANCE", exchange: "NSE", price: 2945.5, currency: "₹", change: 1.84, vol: "8.2M", signal: "BUY", pred: "+9.4%" },
  { company: "Tata Consultancy Services", sym: "TCS", exchange: "NSE", price: 4120.0, currency: "₹", change: 0.92, vol: "3.1M", signal: "BUY", pred: "+7.8%" },
  { company: "HDFC Bank", sym: "HDFCBANK", exchange: "NSE", price: 1712.4, currency: "₹", change: -0.45, vol: "11.4M", signal: "HOLD", pred: "+4.2%" },
  { company: "Tata Motors", sym: "TATAMOTORS", exchange: "NSE", price: 968.2, currency: "₹", change: 2.35, vol: "14.6M", signal: "BUY", pred: "+12.1%" },
  { company: "Infosys", sym: "INFY", exchange: "NSE", price: 1845.0, currency: "₹", change: 1.12, vol: "6.5M", signal: "BUY", pred: "+8.0%" },
  { company: "NVIDIA Corp", sym: "NVDA", exchange: "NASDAQ", price: 138.4, currency: "$", change: 3.15, vol: "54.2M", signal: "BUY", pred: "+16.5%" },
  { company: "Apple Inc", sym: "AAPL", exchange: "NASDAQ", price: 229.8, currency: "$", change: 0.64, vol: "38.9M", signal: "HOLD", pred: "+5.9%" },
  { company: "Microsoft Corp", sym: "MSFT", exchange: "NASDAQ", price: 436.2, currency: "$", change: 1.28, vol: "21.7M", signal: "BUY", pred: "+11.2%" },
  { company: "Tesla Inc", sym: "TSLA", exchange: "NASDAQ", price: 312.5, currency: "$", change: -1.42, vol: "68.1M", signal: "HOLD", pred: "+6.4%" },
  { company: "JPMorgan Chase", sym: "JPM", exchange: "NYSE", price: 241.6, currency: "$", change: 0.88, vol: "9.4M", signal: "BUY", pred: "+7.5%" }
];

const METALS_DATA = [
  { name: "Gold 24K (10g)", sym: "XAU/INR", icon: "🥇", price: 78450, currency: "₹", change: 1.24, high: "₹79,100", low: "₹77,600", target: "₹84,500", signal: "BUY", predPct: 7.7 },
  { name: "Silver (1 Kg)", sym: "XAG/INR", icon: "🥈", price: 93200, currency: "₹", change: 1.92, high: "₹94,400", low: "₹91,800", target: "₹1,02,000", signal: "BUY", predPct: 9.4 },
  { name: "Platinum (10g)", sym: "XPT/INR", icon: "⚪", price: 28900, currency: "₹", change: -0.38, high: "₹29,400", low: "₹28,550", target: "₹30,800", signal: "HOLD", predPct: 6.5 },
  { name: "Palladium (10g)", sym: "XPD/INR", icon: "🔘", price: 27400, currency: "₹", change: 0.54, high: "₹27,950", low: "₹26,900", target: "₹28,900", signal: "HOLD", predPct: 5.4 }
];

const CRYPTO_DATA = [
  { rank: "#1", name: "Bitcoin", sym: "BTC", price: 94250, currency: "$", change: 3.42, mcap: "$1.86T", signal: "BUY", predPct: 14.2 },
  { rank: "#2", name: "Ethereum", sym: "ETH", price: 3420, currency: "$", change: 2.18, mcap: "$411B", signal: "BUY", predPct: 12.6 },
  { rank: "#3", name: "Solana", sym: "SOL", price: 218.4, currency: "$", change: 5.14, mcap: "$103B", signal: "BUY", predPct: 18.4 },
  { rank: "#4", name: "BNB", sym: "BNB", price: 642.0, currency: "$", change: 0.95, mcap: "$92B", signal: "HOLD", predPct: 7.1 },
  { rank: "#5", name: "XRP", sym: "XRP", price: 1.48, currency: "$", change: 4.02, mcap: "$84B", signal: "BUY", predPct: 15.0 },
  { rank: "#6", name: "Cardano", sym: "ADA", price: 0.89, currency: "$", change: -1.12, mcap: "$31B", signal: "HOLD", predPct: 6.2 },
  { rank: "#7", name: "Dogecoin", sym: "DOGE", price: 0.36, currency: "$", change: 6.25, mcap: "$52B", signal: "HOLD", predPct: 9.8 },
  { rank: "#8", name: "Avalanche", sym: "AVAX", price: 42.6, currency: "$", change: 1.87, mcap: "$17B", signal: "BUY", predPct: 11.5 }
];

const EXTRA_ASSETS = {
  forex: [
    { name: "USD / INR", price: 84.42, currency: "₹", signal: "HOLD", predPct: 1.4 },
    { name: "EUR / INR", price: 89.65, currency: "₹", signal: "BUY", predPct: 2.1 },
    { name: "GBP / INR", price: 106.8, currency: "₹", signal: "HOLD", predPct: 1.8 }
  ],
  energy: [
    { name: "Brent Crude Oil", price: 74.8, currency: "$", signal: "HOLD", predPct: 3.9 },
    { name: "WTI Crude Oil", price: 70.9, currency: "$", signal: "HOLD", predPct: 3.2 },
    { name: "Natural Gas", price: 3.12, currency: "$", signal: "BUY", predPct: 8.4 }
  ]
};

const DASHBOARD_SERIES = {
  BITCOIN: {
    label: "BITCOIN (BTC/USD)", predText: "+14.2% — BULLISH", conf: 89,
    hist: [84200, 85900, 87400, 86800, 89500, 91200, 94250],
    forecast: [null, null, null, null, null, null, 94250, 97800, 102400, 107600],
    signals: [
      { name: "RSI (14)", val: "62.4 — Bullish", cls: "c-green" },
      { name: "MACD", val: "Positive Cross", cls: "c-green" },
      { name: "200-Day MA", val: "Above Support", cls: "c-cyan" },
      { name: "On-Chain Flow", val: "Accumulation", cls: "c-green" },
      { name: "Volatility", val: "Moderate", cls: "c-gold" }
    ]
  },
  GOLD: {
    label: "GOLD 24K (₹/10g)", predText: "+7.7% — BULLISH", conf: 91,
    hist: [74100, 75000, 75800, 76400, 77100, 77900, 78450],
    forecast: [null, null, null, null, null, null, 78450, 80100, 82300, 84500],
    signals: [
      { name: "RSI (14)", val: "58.1 — Healthy", cls: "c-green" },
      { name: "Central Banks", val: "Net Buying", cls: "c-green" },
      { name: "USD Correlation", val: "Supportive", cls: "c-cyan" },
      { name: "Festival Demand", val: "High (India)", cls: "c-gold" },
      { name: "Risk Level", val: "Low", cls: "c-green" }
    ]
  },
  "AUTO INDEX": {
    label: "INDIA AUTO VALUE INDEX", predText: "+6.4% — STRONG DEMAND", conf: 86,
    hist: [100, 101.4, 102.2, 103.5, 104.8, 105.9, 107.2],
    forecast: [null, null, null, null, null, null, 107.2, 109.5, 111.8, 114.1],
    signals: [
      { name: "SUV Demand", val: "+18% YoY", cls: "c-green" },
      { name: "EV Adoption", val: "Accelerating", cls: "c-cyan" },
      { name: "Resale Retention", val: "82% (3-Yr)", cls: "c-green" },
      { name: "Waiting Period", val: "4–10 Weeks", cls: "c-gold" },
      { name: "Dealer Inventory", val: "Balanced", cls: "c-cyan" }
    ]
  },
  NIFTY50: {
    label: "NIFTY 50 (NSE)", predText: "+8.9% — BULLISH", conf: 84,
    hist: [23600, 23850, 24100, 23980, 24320, 24510, 24780],
    forecast: [null, null, null, null, null, null, 24780, 25400, 26150, 26980],
    signals: [
      { name: "RSI (14)", val: "59.6 — Bullish", cls: "c-green" },
      { name: "DII Inflows", val: "Strong Buying", cls: "c-green" },
      { name: "Earnings Trend", val: "Positive", cls: "c-cyan" },
      { name: "India VIX", val: "13.4 — Calm", cls: "c-green" },
      { name: "Trend", val: "Higher Highs", cls: "c-green" }
    ]
  }
};
