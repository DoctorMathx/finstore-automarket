export type BodyType =
  | "SUV"
  | "Sedan"
  | "Pickup/Truck"
  | "Hatchback"
  | "Crossover"
  | "Luxury"
  | "Electric"
  | "Commercial"
  | "Coupe"
  | "Minivan"
  | "Wagon";

export type FuelType = "Petrol" | "Diesel" | "Hybrid" | "Electric" | "CNG";
export type Transmission = "Automatic" | "Manual" | "CVT" | "Semi-Automatic";
export type Drivetrain = "FWD" | "RWD" | "AWD" | "4WD";
export type Condition = "Brand New" | "Foreign Used" | "Nigerian Used" | "Certified Pre-Owned";
export type SellerType = "Dealership" | "Private Seller" | "Certified Dealer";
export type ListingStatus = "active" | "sold" | "pending";

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number; // in NGN
  monthlyEstimate?: number;
  mileage: number; // in km
  condition: Condition;
  bodyType: BodyType;
  transmission: Transmission;
  fuelType: FuelType;
  drivetrain: Drivetrain;
  engine: string;
  exteriorColor: ColorSwatch;
  interiorColor: ColorSwatch;
  seating: number;
  vin?: string;
  stockNumber?: string;
  location: string;
  region: string;
  images: string[];
  features: string[];
  description: string;
  seller: Seller;
  verified: boolean;
  featured: boolean;
  accidentFree: boolean;
  imported: boolean;
  sourceType: "manual" | "csv_import" | "dealer_feed" | "enriched";
  listedAt: string;
  status: ListingStatus;
  views?: number;
  saves?: number;
}

export interface Seller {
  id: string;
  slug: string;
  name: string;
  type: SellerType;
  logo?: string;
  phone: string;
  whatsapp?: string;
  address: string;
  city: string;
  state: string;
  country: string;
  verified: boolean;
  yearsInBusiness?: number;
  totalListings: number;
  rating?: number;
  reviewCount?: number;
  hours?: string;
  brands?: string[];
  description?: string;
  joinedAt?: string;
}

export interface SearchFilters {
  query?: string;
  make?: string;
  model?: string;
  yearMin?: number;
  yearMax?: number;
  priceMin?: number;
  priceMax?: number;
  mileageMax?: number;
  condition?: Condition[];
  bodyType?: BodyType[];
  transmission?: Transmission[];
  fuelType?: FuelType[];
  drivetrain?: Drivetrain[];
  exteriorColor?: string[];
  interiorColor?: string[];
  sellerType?: SellerType[];
  location?: string;
  region?: string;
  verifiedOnly?: boolean;
  accidentFreeOnly?: boolean;
  features?: string[];
  sortBy?: SortOption;
}

export type SortOption =
  | "relevance"
  | "price_asc"
  | "price_desc"
  | "newest"
  | "mileage_asc"
  | "year_desc";

export interface BudgetRange {
  label: string;
  min: number;
  max: number | null;
  description: string;
}

export interface VehicleEnrichment {
  make: string;
  model: string;
  year: number;
  trim?: string;
  transmission?: Transmission;
  fuelType?: FuelType;
  bodyType?: BodyType;
  engine?: string;
  drivetrain?: Drivetrain;
  seating?: number;
  features?: string[];
  sourceUrl?: string;
  sourceType: "manual" | "csv" | "api_lookup";
  normalizedAt: string;
}
