export const ACCENT_COLOR = "#0F4C81";

export const POPULAR_BRANDS = [
  { name: "Toyota", slug: "toyota", icon: "🚗" },
  { name: "Honda", slug: "honda", icon: "🚗" },
  { name: "Lexus", slug: "lexus", icon: "🚗" },
  { name: "Mercedes-Benz", slug: "mercedes-benz", icon: "🚗" },
  { name: "BMW", slug: "bmw", icon: "🚗" },
  { name: "Hyundai", slug: "hyundai", icon: "🚗" },
  { name: "Kia", slug: "kia", icon: "🚗" },
  { name: "Nissan", slug: "nissan", icon: "🚗" },
  { name: "Ford", slug: "ford", icon: "🚗" },
  { name: "Peugeot", slug: "peugeot", icon: "🚗" },
  { name: "Volkswagen", slug: "volkswagen", icon: "🚗" },
  { name: "Land Rover", slug: "land-rover", icon: "🚗" },
];

export const BODY_TYPES = [
  { label: "SUV", value: "SUV", icon: "🚙" },
  { label: "Sedan", value: "Sedan", icon: "🚗" },
  { label: "Pickup / Truck", value: "Pickup/Truck", icon: "🛻" },
  { label: "Hatchback", value: "Hatchback", icon: "🚗" },
  { label: "Crossover", value: "Crossover", icon: "🚙" },
  { label: "Luxury", value: "Luxury", icon: "🏎️" },
  { label: "Electric", value: "Electric", icon: "⚡" },
  { label: "Commercial", value: "Commercial", icon: "🚐" },
];

export const BUDGET_RANGES = [
  { label: "Under ₦5M", min: 0, max: 5_000_000, description: "Great value options" },
  { label: "₦5M – ₦10M", min: 5_000_000, max: 10_000_000, description: "Popular mid-range" },
  { label: "₦10M – ₦20M", min: 10_000_000, max: 20_000_000, description: "Premium selection" },
  { label: "₦20M – ₦50M", min: 20_000_000, max: 50_000_000, description: "High-end vehicles" },
  { label: "Above ₦50M", min: 50_000_000, max: null, description: "Luxury & exotic" },
];

export const TRUST_FEATURES = [
  {
    icon: "✓",
    title: "Verified Listings",
    description: "Every listing reviewed by our team before going live",
  },
  {
    icon: "₦",
    title: "Transparent Pricing",
    description: "All prices in Naira with no hidden charges",
  },
  {
    icon: "🔍",
    title: "Inspection Support",
    description: "Connect with certified mechanics for pre-purchase checks",
  },
  {
    icon: "💳",
    title: "Financing Options",
    description: "Flexible payment plans from partner lenders",
  },
  {
    icon: "🔒",
    title: "Secure Transactions",
    description: "Guided payment and escrow support available",
  },
  {
    icon: "🚚",
    title: "Delivery Support",
    description: "Inter-state vehicle delivery for verified purchases",
  },
  {
    icon: "⭐",
    title: "Trusted Sellers",
    description: "Rated dealerships and verified private sellers",
  },
];

export const NIGERIAN_STATES = [
  "Lagos", "Abuja (FCT)", "Kano", "Rivers", "Oyo", "Kaduna",
  "Anambra", "Delta", "Edo", "Ogun", "Imo", "Enugu",
  "Cross River", "Kwara", "Plateau", "Benue", "Akwa Ibom",
  "Bayelsa", "Ondo", "Ekiti", "Osun", "Abia", "Adamawa",
  "Bauchi", "Borno", "Ebonyi", "Gombe", "Jigawa", "Kebbi",
  "Kogi", "Nasarawa", "Niger", "Sokoto", "Taraba", "Yobe",
  "Zamfara",
];

export const AFRICAN_COUNTRIES = [
  "Nigeria", "Ghana", "Kenya", "South Africa", "Egypt", "Ethiopia",
  "Tanzania", "Uganda", "Senegal", "Côte d'Ivoire", "Cameroon",
  "Rwanda", "Zambia", "Zimbabwe",
];

export const FEATURE_OPTIONS = [
  "Reverse Camera",
  "Navigation System",
  "Leather Seats",
  "Bluetooth",
  "Sunroof / Moonroof",
  "Parking Sensors",
  "Alloy Wheels",
  "Apple CarPlay",
  "Android Auto",
  "Keyless Entry",
  "Push-button Start",
  "Heated Seats",
  "Ventilated Seats",
  "Adaptive Cruise Control",
  "Lane Departure Warning",
  "Blind Spot Monitoring",
  "360° Camera",
  "Power Tailgate",
  "Wireless Charging",
  "Ambient Lighting",
];

export const COLOR_SWATCHES = [
  { name: "Pearl White", hex: "#F5F5F0" },
  { name: "Solid White", hex: "#FFFFFF" },
  { name: "Silver", hex: "#C0C0C0" },
  { name: "Graphite", hex: "#474747" },
  { name: "Midnight Black", hex: "#1A1A1A" },
  { name: "Deep Blue", hex: "#1B3F6E" },
  { name: "Cobalt Blue", hex: "#0047AB" },
  { name: "Burgundy Red", hex: "#7D1128" },
  { name: "Flame Red", hex: "#C8281E" },
  { name: "Champagne Gold", hex: "#C5A028" },
  { name: "Sand Beige", hex: "#C2A882" },
  { name: "Forest Green", hex: "#355E3B" },
  { name: "Granite Gray", hex: "#6D6D6D" },
  { name: "Titanium Gray", hex: "#8A8D8F" },
];

export const SORT_OPTIONS = [
  { value: "relevance", label: "Most Relevant" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest Listings" },
  { value: "mileage_asc", label: "Lowest Mileage" },
  { value: "year_desc", label: "Year: Newest First" },
];

export const FINANCING_RATES = {
  minRate: 18,
  maxRate: 28,
  defaultTerm: 36,
  terms: [12, 24, 36, 48, 60],
  minDownPayment: 20,
};

export const formatNaira = (amount: number): string => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatKm = (km: number): string => {
  return new Intl.NumberFormat("en-NG").format(km) + " km";
};
