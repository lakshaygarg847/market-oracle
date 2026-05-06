// =====================================================
// data.js — Complete Real-World Market Data
// MarketOracle AI Prediction Platform
// =====================================================

const MARKET_DATA = {

  // =============================================
  // VEHICLE DATA — Real Brands & Models (India + Global)
  // =============================================
  vehicles: {
    "Maruti Suzuki": {
      color: "#00aaff",
      country: "India",
      exchange: "NSE: MARUTI",
      stockPrice: 12480,
      models: [
        { name: "Alto K10", segment: "Hatchback", fuel: "Petrol", price: 399000, priceRange: "₹3.99L – ₹5.96L", prediction: 3.2, signal: "BUY", conf: 82, reason: "Entry segment strong demand. CNG variant gaining traction. Good resale value in tier-2 cities." },
        { name: "Swift", segment: "Hatchback", fuel: "Petrol/CNG", price: 669000, priceRange: "₹6.69L – ₹9.64L", prediction: 4.1, signal: "BUY", conf: 85, reason: "Best-selling hatchback. High demand, low depreciation. New gen 2024 model refresh boosts value." },
        { name: "Dzire", segment: "Sedan", fuel: "Petrol/CNG", price: 669000, priceRange: "₹6.69L – ₹9.41L", prediction: 2.8, signal: "BUY", conf: 78, reason: "Sedan demand shifting to SUVs, but Dzire holds strong in fleet/taxi market." },
        { name: "Brezza", segment: "Compact SUV", fuel: "Petrol/CNG", price: 879000, priceRange: "₹8.79L – ₹14.57L", prediction: 5.6, signal: "STRONG BUY", conf: 88, reason: "Top compact SUV segment. Excellent brand trust. AI predicts 5.6% value appreciation in 6M." },
        { name: "Ertiga", segment: "MPV", fuel: "Petrol/CNG", price: 884000, priceRange: "₹8.84L – ₹13.14L", prediction: 3.4, signal: "BUY", conf: 80, reason: "Best MPV for family. CNG version has exceptional running cost advantage." },
        { name: "Fronx", segment: "Crossover", fuel: "Petrol/Hybrid", price: 759000, priceRange: "₹7.59L – ₹13.93L", prediction: 6.2, signal: "STRONG BUY", conf: 87, reason: "New generation crossover. Strong youth appeal. Mild hybrid tech adds value retention." },
        { name: "Jimny", segment: "Off-road SUV", fuel: "Petrol", price: 1299000, priceRange: "₹12.99L – ₹15.05L", prediction: 7.8, signal: "STRONG BUY", conf: 91, reason: "Cult following. Limited supply. Off-road capability. Appreciates like a collector item in India." },
        { name: "Grand Vitara", segment: "Mid SUV", fuel: "Petrol/Hybrid", price: 1104000, priceRange: "₹11.04L – ₹20.08L", prediction: 4.9, signal: "BUY", conf: 83, reason: "Strong hybrid lineup. Toyota platform adds reliability trust. Good resale in premium segment." },
      ]
    },
    "Tata Motors": {
      color: "#ff6b35",
      country: "India",
      exchange: "NSE: TATAMOTORS",
      stockPrice: 960,
      models: [
        { name: "Tiago", segment: "Hatchback", fuel: "Petrol/CNG/EV", price: 529900, priceRange: "₹5.29L – ₹8.55L", prediction: 3.8, signal: "BUY", conf: 79, reason: "EV variant attracting new buyers. Affordable entry to EV ecosystem. CNG option popular." },
        { name: "Tigor", segment: "Sedan", fuel: "Petrol/CNG/EV", price: 729900, priceRange: "₹7.29L – ₹12.49L", prediction: 2.4, signal: "HOLD", conf: 68, reason: "Sedan segment declining. EV version saves it. Hold current position and monitor." },
        { name: "Punch", segment: "Micro SUV", fuel: "Petrol/CNG/EV", price: 599000, priceRange: "₹5.99L – ₹10.45L", prediction: 6.8, signal: "STRONG BUY", conf: 89, reason: "Top-selling micro-SUV. 5-star NCAP safety. EV version waiting list. Exceptional demand." },
        { name: "Nexon", segment: "Compact SUV", fuel: "Petrol/Diesel/EV", price: 862500, priceRange: "₹8.62L – ₹19.00L", prediction: 5.9, signal: "STRONG BUY", conf: 87, reason: "India's best-selling EV. 5-star safety. Diesel option for highway. AI rates top buy." },
        { name: "Harrier", segment: "Mid SUV", fuel: "Diesel", price: 1556000, priceRange: "₹15.56L – ₹26.44L", prediction: 4.2, signal: "BUY", conf: 81, reason: "Premium diesel SUV with strong road presence. Good resale. New ADAS features added." },
        { name: "Safari", segment: "Full SUV", fuel: "Diesel", price: 1619000, priceRange: "₹16.19L – ₹27.34L", prediction: 5.1, signal: "BUY", conf: 84, reason: "7-seater premium. Safari nameplate loyalty strong. Diesel only but strong highway demand." },
        { name: "Nexon EV", segment: "Electric SUV", fuel: "Electric", price: 1444900, priceRange: "₹14.44L – ₹19.00L", prediction: 8.4, signal: "STRONG BUY", conf: 92, reason: "Market leader in EV SUV. Fastest growing segment. Government subsidies. AI top pick." },
        { name: "Curvv EV", segment: "Electric Coupe SUV", fuel: "Electric", price: 1749900, priceRange: "₹17.49L – ₹21.99L", prediction: 9.2, signal: "STRONG BUY", conf: 90, reason: "Brand new coupe-SUV design. First mover. Premium EV with 500km range. High appreciation expected." },
      ]
    },
    "Hyundai": {
      color: "#00c8ff",
      country: "South Korea / India",
      exchange: "NSE: HYUNDAI",
      stockPrice: 1884,
      models: [
        { name: "i10", segment: "Hatchback", fuel: "Petrol/CNG", price: 573000, priceRange: "₹5.73L – ₹8.57L", prediction: 2.9, signal: "HOLD", conf: 72, reason: "Segment declining. CNG variant retains value. Good for city use but limited growth." },
        { name: "i20", segment: "Premium Hatchback", fuel: "Petrol/CNG", price: 704000, priceRange: "₹7.04L – ₹11.43L", prediction: 3.5, signal: "BUY", conf: 77, reason: "Premium hatchback market still strong. Good feature list. Sunroof and turbo variant demand." },
        { name: "Venue", segment: "Compact SUV", fuel: "Petrol/Diesel/CNG", price: 782500, priceRange: "₹7.82L – ₹13.27L", prediction: 4.8, signal: "BUY", conf: 83, reason: "Connected car features. Twin clutch turbo. Connected tech appeals to younger buyers." },
        { name: "Creta", segment: "Mid SUV", fuel: "Petrol/Diesel/EV", price: 1100000, priceRange: "₹11.00L – ₹20.13L", prediction: 6.3, signal: "STRONG BUY", conf: 90, reason: "India's best-selling SUV. Electric variant just launched. Massive brand loyalty. Top AI pick." },
        { name: "Alcazar", segment: "7-Seater SUV", fuel: "Petrol/Diesel", price: 1422500, priceRange: "₹14.22L – ₹20.21L", prediction: 4.1, signal: "BUY", conf: 80, reason: "7-seater premium at Creta price. Good demand from large families. Expected facelift." },
        { name: "Tucson", segment: "Large SUV", fuel: "Petrol/Diesel", price: 2935000, priceRange: "₹29.35L – ₹35.06L", prediction: 3.6, signal: "HOLD", conf: 74, reason: "Premium imported SUV. Good product but price point limits growth. Hold position." },
        { name: "Creta Electric", segment: "Electric SUV", fuel: "Electric", price: 1749000, priceRange: "₹17.49L – ₹23.49L", prediction: 8.9, signal: "STRONG BUY", conf: 91, reason: "Just launched. Massive waiting list. 473km range. AI predicts strongest appreciation in segment." },
        { name: "Ioniq 5", segment: "Premium EV", fuel: "Electric", price: 4595000, priceRange: "₹45.95L – ₹59.41L", prediction: 7.2, signal: "BUY", conf: 85, reason: "Global premium EV. 631km range. Unique design. Premium segment EV demand rising fast." },
      ]
    },
    "Mahindra": {
      color: "#ff4757",
      country: "India",
      exchange: "NSE: M&M",
      stockPrice: 3042,
      models: [
        { name: "Thar", segment: "Off-road SUV", fuel: "Petrol/Diesel", price: 1135000, priceRange: "₹11.35L – ₹17.74L", prediction: 8.1, signal: "STRONG BUY", conf: 93, reason: "Cult status. Appreciates over time. Long waiting list. 4x4 variant especially valuable. AI #1 pick." },
        { name: "Scorpio-N", segment: "Full SUV", fuel: "Petrol/Diesel", price: 1344900, priceRange: "₹13.44L – ₹24.54L", prediction: 5.8, signal: "STRONG BUY", conf: 88, reason: "Iconic nameplate. ADAS tech. Strong diesel demand. All-terrain capability. Premium positioning." },
        { name: "XUV 3XO", segment: "Compact SUV", fuel: "Petrol/EV", price: 799000, priceRange: "₹7.99L – ₹15.49L", prediction: 6.4, signal: "STRONG BUY", conf: 86, reason: "Fastest booking in Mahindra history. ADAS Level 2. Good EV variant. High demand metric." },
        { name: "XUV700", segment: "Premium SUV", fuel: "Petrol/Diesel", price: 1399000, priceRange: "₹13.99L – ₹25.99L", prediction: 6.9, signal: "STRONG BUY", conf: 89, reason: "ADAS. Level 2 autonomy. AdrenoX interface. Booked for months. AI rates this very highly." },
        { name: "BE 6e", segment: "Electric SUV", fuel: "Electric", price: 1889000, priceRange: "₹18.89L – ₹26.90L", prediction: 10.2, signal: "STRONG BUY", conf: 94, reason: "New gen INGLO platform. 650km range. ADAS. Most anticipated EV launch. AI highest rated asset." },
        { name: "Bolero Neo", segment: "Lifestyle SUV", fuel: "Diesel", price: 1027000, priceRange: "₹10.27L – ₹11.75L", prediction: 2.8, signal: "HOLD", conf: 70, reason: "Rural segment strong. Urban demand soft. Diesel may face regulation risk. Monitor closely." },
        { name: "Thar Roxx", segment: "5-Door Off-road", fuel: "Petrol/Diesel", price: 1279000, priceRange: "₹12.79L – ₹22.99L", prediction: 9.4, signal: "STRONG BUY", conf: 92, reason: "5-door Thar. Opens massive new segment. Family off-road. 12-month waiting period. Must buy." },
      ]
    },
    "Toyota": {
      color: "#e63946",
      country: "Japan / India",
      exchange: "TSE: 7203",
      stockPrice: 2680,
      models: [
        { name: "Glanza", segment: "Premium Hatchback", fuel: "Petrol/CNG", price: 682000, priceRange: "₹6.82L – ₹9.65L", prediction: 3.3, signal: "HOLD", conf: 74, reason: "Badge-engineered Baleno. Toyota quality premium. Steady demand but limited upside." },
        { name: "Urban Cruiser Hyryder", segment: "Hybrid SUV", fuel: "Petrol/Hybrid", price: 1097000, priceRange: "₹10.97L – ₹19.99L", prediction: 5.7, signal: "BUY", conf: 86, reason: "Strong Hybrid (41kmpl). Excellent resale. Toyota reliability. Hybrid tech premium justified." },
        { name: "Innova Crysta", segment: "MPV", fuel: "Diesel", price: 1963000, priceRange: "₹19.63L – ₹26.85L", prediction: 3.9, signal: "HOLD", conf: 75, reason: "Legendary reliability. Fleet/taxi staple. Diesel only limits future but demand remains." },
        { name: "Innova HyCross", segment: "Hybrid MPV", fuel: "Petrol/Hybrid", price: 1926000, priceRange: "₹19.26L – ₹28.97L", prediction: 5.2, signal: "BUY", conf: 83, reason: "Self-charging hybrid. Premium MPV. 7-seater comfort. Resale will stay strong. Buy for long term." },
        { name: "Fortuner", segment: "7-Seater SUV", fuel: "Diesel/Petrol", price: 3326000, priceRange: "₹33.26L – ₹49.20L", prediction: 4.6, signal: "BUY", conf: 81, reason: "Gold standard in premium SUV. Diesel Fortuner barely depreciates. Strong brand status." },
        { name: "Camry Hybrid", segment: "Premium Sedan", fuel: "Hybrid", price: 4820000, priceRange: "₹48.20L – ₹49.44L", prediction: 3.8, signal: "HOLD", conf: 73, reason: "Sedan segment declining. Hybrid premium. Good corporate/VIP segment. Hold for now." },
        { name: "Land Cruiser 300", segment: "Luxury SUV", fuel: "Diesel", price: 22600000, priceRange: "₹2.26Cr+", prediction: 6.8, signal: "BUY", conf: 88, reason: "Ultra-premium. Appreciates. 1-year wait. Investment-grade vehicle. Rare availability premium." },
      ]
    },
    "Honda": {
      color: "#cc0000",
      country: "Japan / India",
      exchange: "NYSE: HMC",
      stockPrice: 1402,
      models: [
        { name: "Amaze", segment: "Compact Sedan", fuel: "Petrol/CNG", price: 764000, priceRange: "₹7.64L – ₹10.96L", prediction: 2.6, signal: "HOLD", conf: 69, reason: "Sedan declining. New gen 2024 helps. CNG popular. Steady but limited appreciation." },
        { name: "City", segment: "Sedan", fuel: "Petrol/Hybrid", price: 1128000, priceRange: "₹11.28L – ₹16.38L", prediction: 3.8, signal: "HOLD", conf: 76, reason: "Premium sedan. Hybrid saves segment. Honda quality. Best in class but sedan headwinds." },
        { name: "Elevate", segment: "Mid SUV", fuel: "Petrol", price: 1148000, priceRange: "₹11.48L – ₹16.97L", prediction: 5.4, signal: "BUY", conf: 82, reason: "Honda's new SUV. Strong safety ratings. ADAS features. Honda trust factor. Good demand building." },
        { name: "City e:HEV", segment: "Hybrid Sedan", fuel: "Hybrid", price: 1948000, priceRange: "₹19.48L – ₹20.33L", prediction: 4.5, signal: "BUY", conf: 80, reason: "Self-charging hybrid. Premium sedan. Excellent fuel economy. Good for tech-conscious buyers." },
      ]
    },
    "Kia": {
      color: "#05141f",
      country: "South Korea",
      exchange: "KRX: 000270",
      stockPrice: 1680,
      models: [
        { name: "Sonet", segment: "Compact SUV", fuel: "Petrol/Diesel/CNG", price: 799900, priceRange: "₹7.99L – ₹15.70L", prediction: 5.1, signal: "BUY", conf: 84, reason: "Feature-loaded compact. iMT and DCT options. Strong resale. Premium feel at mid price." },
        { name: "Seltos", segment: "Mid SUV", fuel: "Petrol/Diesel", price: 1099900, priceRange: "₹10.99L – ₹20.29L", prediction: 6.0, signal: "STRONG BUY", conf: 87, reason: "Connected car. Panoramic sunroof. Strong demand. Kia trust factor building in India." },
        { name: "Carens", segment: "MPV", fuel: "Petrol/Diesel/CNG", price: 1024900, priceRange: "₹10.24L – ₹19.49L", prediction: 4.7, signal: "BUY", conf: 81, reason: "Best MPV product. 6/7 seater. Premium touch. CNG version huge value proposition." },
        { name: "EV6", segment: "Premium EV", fuel: "Electric", price: 6090000, priceRange: "₹60.90L – ₹65.90L", prediction: 8.5, signal: "BUY", conf: 86, reason: "800V ultra-fast charging. 708km range. Premium global EV. Appreciation as EV market matures." },
        { name: "EV9", segment: "Luxury Electric SUV", fuel: "Electric", price: 13000000, priceRange: "₹1.30Cr+", prediction: 7.9, signal: "BUY", conf: 84, reason: "Ultra-premium 7-seater EV. Global flagship. Limited supply. Investment grade for EV premium." },
      ]
    },
    "Tesla": {
      color: "#cc0000",
      country: "USA",
      exchange: "NASDAQ: TSLA",
      stockPrice: 24850,
      models: [
        { name: "Model 3", segment: "Electric Sedan", fuel: "Electric", price: 3400000, priceRange: "₹34.00L – ₹43.00L", prediction: 5.8, signal: "BUY", conf: 82, reason: "Global EV benchmark. Autopilot. OTA updates. Premium resale globally. FSD software adds value." },
        { name: "Model Y", segment: "Electric SUV", fuel: "Electric", price: 4500000, priceRange: "₹45.00L – ₹60.00L", prediction: 7.2, signal: "STRONG BUY", conf: 88, reason: "World's best-selling car. Strong brand. Supercharger network. AI rates this top global EV pick." },
        { name: "Model S", segment: "Luxury Electric Sedan", fuel: "Electric", price: 9000000, priceRange: "₹90.00L+", prediction: 6.1, signal: "BUY", conf: 83, reason: "Premium flagship. Plaid performance. 600km range. Status symbol. Appreciates in premium market." },
        { name: "Model X", segment: "Luxury Electric SUV", fuel: "Electric", price: 10000000, priceRange: "₹1.00Cr+", prediction: 5.9, signal: "BUY", conf: 81, reason: "Falcon wing doors. Luxury SUV EV. 600km range. Ultra premium. Limited India availability premium." },
        { name: "Cybertruck", segment: "Electric Truck", fuel: "Electric", price: 7000000, priceRange: "₹70.00L+", prediction: 9.8, signal: "STRONG BUY", conf: 90, reason: "World's most anticipated vehicle. Stainless steel exoskeleton. Unique. Will appreciate strongly." },
      ]
    },
    "BMW": {
      color: "#1c69d4",
      country: "Germany",
      exchange: "FRA: BMW",
      stockPrice: 9480,
      models: [
        { name: "3 Series", segment: "Luxury Sedan", fuel: "Petrol/Diesel/Hybrid", price: 4700000, priceRange: "₹47.00L – ₹65.00L", prediction: 3.4, signal: "HOLD", conf: 72, reason: "Benchmark luxury sedan. Depreciates faster than mass market. Hold unless long term." },
        { name: "5 Series", segment: "Premium Sedan", fuel: "Petrol/Diesel/Hybrid", price: 6600000, priceRange: "₹66.00L – ₹85.00L", prediction: 4.1, signal: "BUY", conf: 77, reason: "Executive standard. 2024 gen major redesign. Hybrid adds fuel savings. Status appreciates." },
        { name: "X5", segment: "Luxury SUV", fuel: "Petrol/Diesel/Hybrid", price: 9340000, priceRange: "₹93.40L – ₹1.17Cr", prediction: 4.8, signal: "BUY", conf: 80, reason: "Luxury SUV benchmark. M50i very sought after. Strong residual value. BMW badge premium." },
        { name: "iX", segment: "Luxury Electric SUV", fuel: "Electric", price: 11600000, priceRange: "₹1.16Cr – ₹1.32Cr", prediction: 7.6, signal: "BUY", conf: 85, reason: "Flagship EV. 630km range. Sustainable materials. Premium EV market expanding. Strong pick." },
        { name: "i4", segment: "Electric Gran Coupe", fuel: "Electric", price: 6900000, priceRange: "₹69.00L – ₹80.00L", prediction: 6.9, signal: "BUY", conf: 84, reason: "M50 performance EV. 590km range. Combines sports and EV. Growing premium EV demand." },
        { name: "M3 Competition", segment: "Performance Sedan", fuel: "Petrol", price: 11700000, priceRange: "₹1.17Cr+", prediction: 5.2, signal: "BUY", conf: 82, reason: "Collector-grade performance car. M cars hold value well. Track + road daily driver." },
      ]
    },
    "Mercedes-Benz": {
      color: "#00adef",
      country: "Germany",
      exchange: "FRA: MBG",
      stockPrice: 6980,
      models: [
        { name: "C-Class", segment: "Luxury Sedan", fuel: "Petrol/Diesel/Hybrid", price: 5700000, priceRange: "₹57.00L – ₹75.00L", prediction: 3.8, signal: "HOLD", conf: 73, reason: "Good product but high maintenance. Depreciation significant. Consider buy-back programs." },
        { name: "E-Class", segment: "Executive Sedan", fuel: "Petrol/Diesel/Hybrid", price: 8050000, priceRange: "₹80.50L – ₹1.05Cr", prediction: 4.3, signal: "BUY", conf: 78, reason: "Corporate standard. MBUX tech. 2024 major upgrade. Status appreciation. Long-term solid." },
        { name: "GLE", segment: "Luxury SUV", fuel: "Petrol/Diesel/Hybrid", price: 9600000, priceRange: "₹96.00L – ₹1.20Cr", prediction: 5.1, signal: "BUY", conf: 82, reason: "Luxury SUV dominates corporate. Air suspension. AMG line very sought after. Strong pick." },
        { name: "EQS", segment: "Luxury Electric Sedan", fuel: "Electric", price: 15000000, priceRange: "₹1.50Cr – ₹1.56Cr", prediction: 8.2, signal: "BUY", conf: 87, reason: "Hyperscreen. 770km range. Ultra luxury EV. Growing ultra-premium segment. Strong appreciation." },
        { name: "G-Class", segment: "Luxury Off-road", fuel: "Petrol/Electric", price: 22000000, priceRange: "₹2.20Cr+", prediction: 8.9, signal: "STRONG BUY", conf: 91, reason: "Investment vehicle. G-Wagon barely depreciates. Waiting list 2+ years. Near-guaranteed returns." },
        { name: "AMG GT 63", segment: "Performance GT", fuel: "Petrol", price: 25000000, priceRange: "₹2.50Cr+", prediction: 6.7, signal: "BUY", conf: 84, reason: "4-door sports car. AMG heritage. Limited production. Collector value strong. Performance icon." },
      ]
    },
    "Volkswagen": {
      color: "#1d3557",
      country: "Germany",
      exchange: "FRA: VOW3",
      stockPrice: 1580,
      models: [
        { name: "Polo", segment: "Premium Hatchback", fuel: "Petrol", price: 1000000, priceRange: "₹10.00L – ₹12.00L", prediction: 3.1, signal: "HOLD", conf: 71, reason: "Discontinued in India officially but used market strong. German engineering holds value well." },
        { name: "Taigun", segment: "Compact SUV", fuel: "Petrol", price: 1193000, priceRange: "₹11.93L – ₹19.53L", prediction: 5.3, signal: "BUY", conf: 83, reason: "MQB-A0 platform. 1L and 1.5L TSI. Fast demand. German engineering in mass segment." },
        { name: "Tiguan", segment: "Mid SUV", fuel: "Petrol", price: 3499000, priceRange: "₹34.99L – ₹40.11L", prediction: 4.7, signal: "BUY", conf: 79, reason: "Premium German SUV. New 2024 gen. Good residual value. ADAS equipped. Status appeal." },
        { name: "ID.4", segment: "Electric SUV", fuel: "Electric", price: 6500000, priceRange: "₹65.00L+", prediction: 7.1, signal: "BUY", conf: 83, reason: "VW's global EV. 520km range. Premium positioning. Growing market segment. Solid buy." },
        { name: "Virtus", segment: "Sedan", fuel: "Petrol", price: 1199000, priceRange: "₹11.99L – ₹19.63L", prediction: 4.2, signal: "BUY", conf: 80, reason: "Global sedan on MQB platform. 1.5 TSI DSG combination excellent. Better than peers." },
      ]
    },
    "Audi": {
      color: "#bb0a1e",
      country: "Germany",
      exchange: "FRA: NSU",
      stockPrice: 7220,
      models: [
        { name: "A4", segment: "Luxury Sedan", fuel: "Petrol/Diesel", price: 4570000, priceRange: "₹45.70L – ₹58.94L", prediction: 3.5, signal: "HOLD", conf: 71, reason: "Strong brand but depreciation heavy. Hold for experience, not investment." },
        { name: "Q3", segment: "Compact Luxury SUV", fuel: "Petrol", price: 4540000, priceRange: "₹45.40L – ₹53.14L", prediction: 4.4, signal: "BUY", conf: 78, reason: "Premium compact. Quattro AWD. Popular corporate lease vehicle. Strong residual value." },
        { name: "Q7", segment: "Luxury 7-Seater SUV", fuel: "Petrol/Diesel", price: 9000000, priceRange: "₹90.00L – ₹1.12Cr", prediction: 5.0, signal: "BUY", conf: 81, reason: "Full luxury 7-seater. Air suspension. Quattro standard. Corporate and luxury demand holds strong." },
        { name: "e-tron GT", segment: "Electric GT", fuel: "Electric", price: 17996000, priceRange: "₹1.80Cr+", prediction: 7.4, signal: "BUY", conf: 85, reason: "Sports car EV. Shared Taycan platform. 637km range. Performance + luxury EV segment growing." },
        { name: "Q8 e-tron", segment: "Luxury Electric SUV", fuel: "Electric", price: 11400000, priceRange: "₹1.14Cr – ₹1.18Cr", prediction: 7.8, signal: "BUY", conf: 86, reason: "Luxury EV SUV with 600km range. Premium market demand growing. Strong AI appreciation forecast." },
      ]
    }
  },

  // =============================================
  // STOCK DATA — Real Companies
  // =============================================
  stocks: {
    "NSE India": [
      { name: "Reliance Industries", sym: "RELIANCE", price: 2940, change: 1.2, vol: "12.4M", signal: "BUY", pred: "+4.8%", sector: "Energy/Retail/Telecom" },
      { name: "Tata Consultancy Services", sym: "TCS", price: 3950, change: -0.3, vol: "3.2M", signal: "HOLD", pred: "+2.1%", sector: "IT Services" },
      { name: "HDFC Bank", sym: "HDFCBANK", price: 1680, change: 0.8, vol: "8.9M", signal: "BUY", pred: "+5.2%", sector: "Banking" },
      { name: "Infosys", sym: "INFY", price: 1740, change: 0.7, vol: "5.4M", signal: "BUY", pred: "+3.9%", sector: "IT Services" },
      { name: "ICICI Bank", sym: "ICICIBANK", price: 1195, change: 1.4, vol: "11.2M", signal: "STRONG BUY", pred: "+6.4%", sector: "Banking" },
      { name: "Hindustan Unilever", sym: "HINDUNILVR", price: 2380, change: -0.6, vol: "2.1M", signal: "HOLD", pred: "+1.8%", sector: "FMCG" },
      { name: "Bharti Airtel", sym: "BHARTIARTL", price: 1540, change: 2.1, vol: "7.8M", signal: "STRONG BUY", pred: "+7.2%", sector: "Telecom" },
      { name: "State Bank of India", sym: "SBIN", price: 820, change: 0.9, vol: "22.4M", signal: "BUY", pred: "+4.5%", sector: "Banking PSU" },
      { name: "Bajaj Finance", sym: "BAJFINANCE", price: 7200, change: 1.8, vol: "1.8M", signal: "BUY", pred: "+5.8%", sector: "NBFC" },
      { name: "Adani Ports", sym: "ADANIPORTS", price: 1380, change: 1.9, vol: "4.6M", signal: "BUY", pred: "+6.1%", sector: "Infrastructure" },
      { name: "Wipro", sym: "WIPRO", price: 540, change: -0.4, vol: "6.2M", signal: "HOLD", pred: "+2.4%", sector: "IT Services" },
      { name: "Asian Paints", sym: "ASIANPAINT", price: 2680, change: -0.8, vol: "1.4M", signal: "HOLD", pred: "+1.6%", sector: "Consumer" },
      { name: "Kotak Mahindra Bank", sym: "KOTAKBANK", price: 1780, change: 0.6, vol: "3.4M", signal: "BUY", pred: "+4.2%", sector: "Banking" },
      { name: "Maruti Suzuki", sym: "MARUTI", price: 12480, change: 0.4, vol: "0.6M", signal: "BUY", pred: "+3.8%", sector: "Automobile" },
      { name: "Tata Motors", sym: "TATAMOTORS", price: 960, change: 2.4, vol: "14.8M", signal: "STRONG BUY", pred: "+8.4%", sector: "Automobile" },
      { name: "Sun Pharma", sym: "SUNPHARMA", price: 1680, change: 0.5, vol: "3.8M", signal: "BUY", pred: "+4.1%", sector: "Pharma" },
      { name: "M&M", sym: "M&M", price: 3042, change: 2.8, vol: "5.2M", signal: "STRONG BUY", pred: "+9.2%", sector: "Automobile" },
      { name: "Titan Company", sym: "TITAN", price: 3580, change: 1.1, vol: "2.2M", signal: "BUY", pred: "+4.6%", sector: "Consumer" },
    ],
    "NASDAQ": [
      { name: "Apple Inc.", sym: "AAPL", price: 18900, change: 0.9, vol: "52.4M", signal: "BUY", pred: "+5.8%", sector: "Technology" },
      { name: "NVIDIA Corporation", sym: "NVDA", price: 87500, change: 2.4, vol: "34.2M", signal: "STRONG BUY", pred: "+12.4%", sector: "Semiconductors" },
      { name: "Microsoft Corp.", sym: "MSFT", price: 34200, change: 0.7, vol: "18.6M", signal: "BUY", pred: "+6.2%", sector: "Technology" },
      { name: "Alphabet (Google)", sym: "GOOGL", price: 16800, change: 1.2, vol: "22.4M", signal: "BUY", pred: "+7.8%", sector: "Technology" },
      { name: "Amazon.com", sym: "AMZN", price: 18400, change: 1.5, vol: "28.8M", signal: "STRONG BUY", pred: "+8.4%", sector: "Tech/Retail" },
      { name: "Tesla Inc.", sym: "TSLA", price: 24850, change: -1.8, vol: "98.4M", signal: "HOLD", pred: "+3.2%", sector: "EV / Energy" },
      { name: "Meta Platforms", sym: "META", price: 49800, change: 1.9, vol: "14.2M", signal: "BUY", pred: "+8.9%", sector: "Social Media" },
      { name: "Broadcom Inc.", sym: "AVGO", price: 165000, change: 1.4, vol: "8.4M", signal: "STRONG BUY", pred: "+10.2%", sector: "Semiconductors" },
      { name: "Netflix Inc.", sym: "NFLX", price: 63200, change: 0.8, vol: "4.8M", signal: "BUY", pred: "+6.4%", sector: "Streaming" },
      { name: "AMD Inc.", sym: "AMD", price: 14200, change: 2.1, vol: "42.8M", signal: "BUY", pred: "+9.4%", sector: "Semiconductors" },
    ],
    "NYSE": [
      { name: "JPMorgan Chase", sym: "JPM", price: 20200, change: 0.6, vol: "8.4M", signal: "BUY", pred: "+4.8%", sector: "Banking" },
      { name: "Berkshire Hathaway", sym: "BRK.B", price: 38000, change: 0.3, vol: "3.2M", signal: "BUY", pred: "+3.4%", sector: "Conglomerate" },
      { name: "Visa Inc.", sym: "V", price: 27400, change: 0.8, vol: "5.6M", signal: "BUY", pred: "+5.6%", sector: "Payments" },
      { name: "Johnson & Johnson", sym: "JNJ", price: 16200, change: -0.4, vol: "4.8M", signal: "HOLD", pred: "+2.1%", sector: "Healthcare" },
      { name: "Exxon Mobil", sym: "XOM", price: 11400, change: 1.2, vol: "12.4M", signal: "HOLD", pred: "+2.8%", sector: "Energy" },
      { name: "Walmart Inc.", sym: "WMT", price: 6800, change: 0.4, vol: "8.8M", signal: "BUY", pred: "+4.2%", sector: "Retail" },
      { name: "Procter & Gamble", sym: "PG", price: 16800, change: 0.2, vol: "4.2M", signal: "HOLD", pred: "+2.4%", sector: "Consumer" },
      { name: "Chevron Corporation", sym: "CVX", price: 14800, change: 0.9, vol: "6.4M", signal: "HOLD", pred: "+2.6%", sector: "Energy" },
      { name: "Goldman Sachs", sym: "GS", price: 51200, change: 1.4, vol: "2.4M", signal: "BUY", pred: "+5.4%", sector: "Investment Banking" },
      { name: "Caterpillar Inc.", sym: "CAT", price: 34800, change: 0.7, vol: "2.8M", signal: "BUY", pred: "+4.4%", sector: "Industrials" },
    ],
    "BSE India": [
      { name: "Adani Enterprises", sym: "ADANIENT", price: 2580, change: 1.9, vol: "3.4M", signal: "BUY", pred: "+6.8%", sector: "Conglomerate" },
      { name: "Zomato Ltd.", sym: "ZOMATO", price: 218, change: 3.2, vol: "48.4M", signal: "STRONG BUY", pred: "+11.4%", sector: "Food Tech" },
      { name: "Paytm (One97)", sym: "PAYTM", price: 340, change: -1.2, vol: "12.4M", signal: "HOLD", pred: "-0.8%", sector: "FinTech" },
      { name: "Jio Financial Services", sym: "JIOFIN", price: 320, change: 1.4, vol: "28.4M", signal: "BUY", pred: "+7.2%", sector: "FinTech" },
      { name: "Nykaa (FSN E-Commerce)", sym: "NYKAA", price: 168, change: 0.8, vol: "8.4M", signal: "HOLD", pred: "+2.4%", sector: "E-Commerce" },
      { name: "Nazara Technologies", sym: "NAZARA", price: 840, change: 2.1, vol: "0.4M", signal: "BUY", pred: "+8.4%", sector: "Gaming" },
      { name: "Delhivery Ltd.", sym: "DELHIVERY", price: 380, change: 1.4, vol: "4.4M", signal: "BUY", pred: "+5.6%", sector: "Logistics" },
      { name: "IRFC", sym: "IRFC", price: 180, change: 0.6, vol: "18.4M", signal: "BUY", pred: "+4.2%", sector: "PSU Finance" },
    ]
  },

  // =============================================
  // GOLD & METALS
  // =============================================
  metals: [
    {
      icon: "🏅", name: "Gold", sym: "XAU/USD",
      price: "$2,341.80", priceINR: "₹1,94,780/10g",
      change: "+0.82%", changeVal: "+19.12", up: true,
      high52: "$2,431.00", low52: "$1,984.30",
      aiTarget: "$2,480 (6M)", aiSignal: "BUY",
      conf: 88, pred: "+5.9%",
      trend: "Bullish — Inflation hedge demand rising. Central bank buying at record pace. Fed rate cut expectations.",
      stats: [
        { label: "Market Cap", val: "$14.2T" }, { label: "Daily Volume", val: "$180B" },
        { label: "Open Interest", val: "542K lots" }, { label: "Volatility", val: "12.4%" }
      ]
    },
    {
      icon: "⚪", name: "Silver", sym: "XAG/USD",
      price: "$28.42", priceINR: "₹2,365/10g",
      change: "+1.34%", changeVal: "+0.38", up: true,
      high52: "$31.84", low52: "$20.27",
      aiTarget: "$32.00 (6M)", aiSignal: "STRONG BUY",
      conf: 84, pred: "+12.6%",
      trend: "Strong Bullish — Industrial demand (solar panels, EVs) + investment demand. Gold:Silver ratio favors silver.",
      stats: [
        { label: "Market Cap", val: "$1.5T" }, { label: "Daily Volume", val: "$12B" },
        { label: "Open Interest", val: "142K lots" }, { label: "Volatility", val: "22.8%" }
      ]
    },
    {
      icon: "⬜", name: "Platinum", sym: "XPT/USD",
      price: "$978.40", priceINR: "₹81,450/10g",
      change: "+0.45%", changeVal: "+4.42", up: true,
      high52: "$1,056.00", low52: "$862.40",
      aiTarget: "$1,080 (6M)", aiSignal: "BUY",
      conf: 76, pred: "+10.4%",
      trend: "Moderate Bullish — Hydrogen economy demand growing. Auto catalyst demand. Supply deficit from South Africa.",
      stats: [
        { label: "Market Cap", val: "$210B" }, { label: "Daily Volume", val: "$2.4B" },
        { label: "Open Interest", val: "18.4K lots" }, { label: "Volatility", val: "18.2%" }
      ]
    },
    {
      icon: "🔘", name: "Palladium", sym: "XPD/USD",
      price: "$1,024.80", priceINR: "₹85,360/10g",
      change: "-0.62%", changeVal: "-6.40", up: false,
      high52: "$1,640.00", low52: "$918.40",
      aiTarget: "$980 (6M)", aiSignal: "SELL",
      conf: 72, pred: "-4.3%",
      trend: "Bearish — EV transition reducing ICE vehicle production. Gasoline autocatalyst demand declining. Hold caution.",
      stats: [
        { label: "Market Cap", val: "$42B" }, { label: "Daily Volume", val: "$0.8B" },
        { label: "Open Interest", val: "4.2K lots" }, { label: "Volatility", val: "28.4%" }
      ]
    }
  ],

  // =============================================
  // CRYPTOCURRENCY
  // =============================================
  crypto: [
    { rank: "#1", name: "Bitcoin", sym: "BTC/USD", price: "$67,420", change: "+3.24%", up: true, mcap: "Market Cap: $1.32T", signal: "STRONG BUY", signalColor: "green", conf: 87, pred: "+12.4% (1M)" },
    { rank: "#2", name: "Ethereum", sym: "ETH/USD", price: "$3,580", change: "+4.72%", up: true, mcap: "Market Cap: $430B", signal: "STRONG BUY", signalColor: "green", conf: 85, pred: "+15.8% (1M)" },
    { rank: "#3", name: "BNB", sym: "BNB/USD", price: "$594", change: "+1.84%", up: true, mcap: "Market Cap: $88B", signal: "BUY", signalColor: "green", conf: 78, pred: "+8.4% (1M)" },
    { rank: "#4", name: "Solana", sym: "SOL/USD", price: "$158.40", change: "+5.84%", up: true, mcap: "Market Cap: $72B", signal: "STRONG BUY", signalColor: "green", conf: 86, pred: "+22.4% (1M)" },
    { rank: "#5", name: "XRP", sym: "XRP/USD", price: "$0.524", change: "-2.14%", up: false, mcap: "Market Cap: $29B", signal: "HOLD", signalColor: "gold", conf: 62, pred: "-1.2% (1M)" },
    { rank: "#6", name: "USDC", sym: "USDC/USD", price: "$1.000", change: "+0.01%", up: true, mcap: "Market Cap: $32B", signal: "STABLE", signalColor: "gold", conf: 99, pred: "0.0% (1M)" },
    { rank: "#7", name: "Cardano", sym: "ADA/USD", price: "$0.485", change: "+2.84%", up: true, mcap: "Market Cap: $17B", signal: "BUY", signalColor: "green", conf: 72, pred: "+9.4% (1M)" },
    { rank: "#8", name: "Avalanche", sym: "AVAX/USD", price: "$38.40", change: "+6.24%", up: true, mcap: "Market Cap: $16B", signal: "BUY", signalColor: "green", conf: 74, pred: "+14.2% (1M)" },
    { rank: "#9", name: "Dogecoin", sym: "DOGE/USD", price: "$0.152", change: "+7.84%", up: true, mcap: "Market Cap: $22B", signal: "HOLD", signalColor: "gold", conf: 55, pred: "+4.2% (1M)" },
    { rank: "#10", name: "Polkadot", sym: "DOT/USD", price: "$7.84", change: "+3.42%", up: true, mcap: "Market Cap: $11B", signal: "BUY", signalColor: "green", conf: 71, pred: "+11.4% (1M)" },
    { rank: "#11", name: "Chainlink", sym: "LINK/USD", price: "$14.80", change: "+4.84%", up: true, mcap: "Market Cap: $8.8B", signal: "BUY", signalColor: "green", conf: 76, pred: "+16.4% (1M)" },
    { rank: "#12", name: "Shiba Inu", sym: "SHIB/USD", price: "$0.0000248", change: "+8.42%", up: true, mcap: "Market Cap: $14.6B", signal: "SPECULATIVE", signalColor: "red", conf: 42, pred: "+18.4% (1M)" },
  ],

  // =============================================
  // TICKER DATA
  // =============================================
  ticker: [
    { sym:"BTC", price:"$67,420", chg:"+3.24%", up:true },
    { sym:"XAU/USD", price:"$2,341", chg:"+0.82%", up:true },
    { sym:"NIFTY 50", price:"22,640", chg:"-0.41%", up:false },
    { sym:"SENSEX", price:"74,230", chg:"+0.62%", up:true },
    { sym:"RELIANCE", price:"₹2,940", chg:"+1.2%", up:true },
    { sym:"TCS", price:"₹3,950", chg:"-0.3%", up:false },
    { sym:"ETH", price:"$3,580", chg:"+4.72%", up:true },
    { sym:"WTI OIL", price:"$79.30", chg:"+1.1%", up:true },
    { sym:"EUR/USD", price:"1.0842", chg:"-0.22%", up:false },
    { sym:"USD/INR", price:"₹83.42", chg:"+0.08%", up:true },
    { sym:"SILVER", price:"$28.42", chg:"+1.34%", up:true },
    { sym:"TATAMOTORS", price:"₹960", chg:"+2.4%", up:true },
    { sym:"NVDA", price:"$875", chg:"+2.4%", up:true },
    { sym:"APPLE", price:"$189", chg:"+0.9%", up:true },
    { sym:"GOLD MCX", price:"₹71,450", chg:"+0.84%", up:true },
    { sym:"HDFC BANK", price:"₹1,680", chg:"+0.8%", up:true },
    { sym:"SOL", price:"$158", chg:"+5.84%", up:true },
    { sym:"BRENT", price:"$83.40", chg:"+0.9%", up:true },
    { sym:"M&M", price:"₹3,042", chg:"+2.8%", up:true },
    { sym:"GBP/USD", price:"1.2642", chg:"-0.14%", up:false },
  ],

  // =============================================
  // PREDICT FORM — Asset options
  // =============================================
  predictAssets: {
    vehicle: [
      "Tata Nexon EV", "Mahindra BE 6e", "Maruti Brezza", "Hyundai Creta Electric",
      "Toyota Fortuner", "BMW X5", "Mercedes G-Class", "Tesla Model Y", "Kia EV9",
      "Tata Thar Roxx", "Mahindra XUV700", "Maruti Jimny"
    ],
    stock: [
      "Reliance Industries", "TCS", "HDFC Bank", "Infosys", "ICICI Bank",
      "M&M", "Tata Motors", "NVIDIA", "Apple Inc.", "Zomato", "Bharti Airtel",
      "Microsoft Corp.", "Jio Financial"
    ],
    gold: ["Gold (XAU/USD)", "Silver (XAG/USD)", "Platinum (XPT/USD)", "Gold MCX (India)", "Gold ETF - GOLDBEES"],
    crypto: ["Bitcoin (BTC)", "Ethereum (ETH)", "Solana (SOL)", "Chainlink (LINK)", "Avalanche (AVAX)", "BNB", "Cardano (ADA)"],
    forex: ["USD/INR", "EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD", "EUR/INR", "GBP/INR"],
    energy: ["Crude Oil (WTI)", "Brent Crude", "Natural Gas", "MCX Crude India", "Solar Energy ETF"]
  },

  // =============================================
  // DASHBOARD CHART DATA
  // =============================================
  dashAssets: [
    { key:"BTC", label:"Bitcoin", color:"#b388ff", predColor:"#00e599", prices:[59000,61200,60400,63800,65100,63400,67420], preds:[68900,71200,74800] },
    { key:"GOLD", label:"Gold", color:"#f5c842", predColor:"#00e599", prices:[2280,2295,2310,2305,2325,2338,2341], preds:[2365,2390,2420] },
    { key:"NIFTY", label:"Nifty 50", color:"#00c8ff", predColor:"#ff4757", prices:[22100,22350,22480,22200,22600,22580,22640], preds:[22480,22320,22100] },
    { key:"OIL", label:"Crude Oil", color:"#ff6b35", predColor:"#00e599", prices:[74,75.4,76.8,75.2,77.6,78.9,79.3], preds:[80.4,82.1,84.8] },
    { key:"TSLA", label:"Tesla", color:"#cc0000", predColor:"#f5c842", prices:[200,215,208,224,238,242,248], preds:[256,268,280] },
    { key:"NVDA", label:"NVIDIA", color:"#76b900", predColor:"#00e599", prices:[750,798,820,856,882,864,875], preds:[920,980,1050] },
  ],

  dashSignals: {
    BTC: { pred:"+4.8% — BULLISH", conf:87, signals:[{n:"RSI (14)",v:"63.4",c:"green"},{n:"MACD",v:"+142 BULL",c:"green"},{n:"Bollinger",v:"MID BAND",c:"gold"},{n:"Fear & Greed",v:"GREED 74",c:"green"},{n:"Volume",v:"+23% AVG",c:"green"},{n:"On-chain",v:"ACCUMULATE",c:"green"},{n:"AI Score",v:"8.7/10",c:"cyan"}] },
    GOLD: { pred:"+1.2% — BULLISH", conf:91, signals:[{n:"RSI (14)",v:"58.2",c:"green"},{n:"MACD",v:"+28 BULL",c:"green"},{n:"Bollinger",v:"UPPER TEST",c:"gold"},{n:"DXY Corr.",v:"NEGATIVE",c:"green"},{n:"Volume",v:"+8% AVG",c:"green"},{n:"CB Demand",v:"STRONG BUY",c:"green"},{n:"AI Score",v:"9.1/10",c:"cyan"}] },
    NIFTY: { pred:"-0.6% — BEARISH", conf:74, signals:[{n:"RSI (14)",v:"42.1",c:"red"},{n:"MACD",v:"-38 BEAR",c:"red"},{n:"Bollinger",v:"MID BAND",c:"gold"},{n:"FII Flow",v:"OUTFLOW",c:"red"},{n:"Volume",v:"-12% AVG",c:"red"},{n:"Breadth",v:"WEAK",c:"red"},{n:"AI Score",v:"4.2/10",c:"red"}] },
    OIL: { pred:"+2.3% — BULLISH", conf:82, signals:[{n:"RSI (14)",v:"61.7",c:"green"},{n:"MACD",v:"+91 BULL",c:"green"},{n:"Bollinger",v:"UPPER BAND",c:"gold"},{n:"OPEC+",v:"CUT HOLD",c:"green"},{n:"Volume",v:"+31% AVG",c:"green"},{n:"Inventory",v:"DRAW -3M",c:"green"},{n:"AI Score",v:"7.8/10",c:"cyan"}] },
    TSLA: { pred:"+3.2% — NEUTRAL", conf:68, signals:[{n:"RSI (14)",v:"51.4",c:"gold"},{n:"MACD",v:"+12 WEAK",c:"gold"},{n:"Bollinger",v:"MID BAND",c:"gold"},{n:"Sentiment",v:"MIXED 52",c:"gold"},{n:"Volume",v:"+5% AVG",c:"gold"},{n:"EV Data",v:"GROWING",c:"green"},{n:"AI Score",v:"6.2/10",c:"cyan"}] },
    NVDA: { pred:"+8.4% — STRONG BULL", conf:92, signals:[{n:"RSI (14)",v:"72.8",c:"green"},{n:"MACD",v:"+284 BULL",c:"green"},{n:"Bollinger",v:"UPPER BREAK",c:"green"},{n:"AI Demand",v:"EXPLODING",c:"green"},{n:"Volume",v:"+68% AVG",c:"green"},{n:"Earnings",v:"BEAT EPS",c:"green"},{n:"AI Score",v:"9.8/10",c:"cyan"}] },
  }
};