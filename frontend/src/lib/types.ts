export interface MenuItem {
  name: string;
  price: string;
  note?: string;
}

export interface Place {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  specialty?: string;
  tagline: string;
  description: string;
  highlights: string[];
  address: string;
  district: string;
  phone: string;
  hours: string;
  priceRange: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  rank: number;
  coverImage: string;
  gallery: string[];
  amenities: string[];
  menuItems?: MenuItem[];
  lat: number;
  lng: number;
  createdAt: string;
}

export interface Review {
  id: string;
  placeSlug: string;
  placeName: string;
  category: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  verified: boolean;
  featured: boolean;
  createdAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  coverImage: string;
  author: string;
  readTime: string;
  publishedAt: string;
}

export interface HomePayload {
  stats: {
    totalPlaces: number;
    foods: number;
    cafes: number;
    hotels: number;
    gyms: number;
    landmarks: number;
  };
  featured: Place[];
  foods: Place[];
  cafes: Place[];
  gyms: Place[];
  landmarks: Place[];
  hotels: Place[];
  reviews: Review[];
  articles: Article[];
}

export type CategorySlug =
  | "an-uong"
  | "ca-phe"
  | "khach-san"
  | "phong-tap"
  | "tham-quan";

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  heroTitle: string;
  heroSubtitle: string;
  noun: string;
  subcategories: { value: string; label: string }[];
}

export const CATEGORIES: Record<CategorySlug, CategoryMeta> = {
  "an-uong": {
    slug: "an-uong",
    label: "Ăn uống",
    heroTitle: "Top quán ăn Bình Thuận",
    heroSubtitle:
      "Từ lẩu thả Mũi Né, bánh căn khuôn đất đến hải sản bờ kè tươi sống — được người địa phương chấm điểm tận nơi.",
    noun: "quán ăn",
    subcategories: [
      { value: "all", label: "Tất cả" },
      { value: "dac-san", label: "Đặc sản" },
      { value: "hai-san", label: "Hải sản" },
    ],
  },
  "ca-phe": {
    slug: "ca-phe",
    label: "Cà phê",
    heroTitle: "Top quán cà phê Bình Thuận",
    heroSubtitle:
      "Quán rooftop ngắm hoàng hôn Mũi Né, cà phê sân vườn xanh mát và xưởng rang specialty tại TP. Phan Thiết.",
    noun: "quán cà phê",
    subcategories: [
      { value: "all", label: "Tất cả" },
      { value: "rooftop", label: "Rooftop" },
      { value: "san-vuon", label: "Sân vườn" },
      { value: "phong-cach-au", label: "Phong cách Âu" },
      { value: "view-bien", label: "View biển" },
      { value: "specialty", label: "Specialty" },
    ],
  },
  "khach-san": {
    slug: "khach-san",
    label: "Khách sạn",
    heroTitle: "Top khách sạn & resort Bình Thuận",
    heroSubtitle:
      "Nơi nghỉ chân xứng tầm chuyến đi — từ resort 5 sao bãi biển riêng Mũi Né đến boutique homestay đảo Phú Quý.",
    noun: "chỗ nghỉ",
    subcategories: [
      { value: "all", label: "Tất cả" },
      { value: "resort", label: "Resort" },
      { value: "boutique", label: "Boutique" },
      { value: "homestay", label: "Homestay" },
    ],
  },
  "phong-tap": {
    slug: "phong-tap",
    label: "Phòng tập",
    heroTitle: "Top phòng tập Bình Thuận",
    heroSubtitle:
      "Khỏe hơn mỗi ngày với các phòng Gym, Yoga, Pilates và Boxing được kiểm chứng chất lượng thiết bị thực tế.",
    noun: "phòng tập",
    subcategories: [
      { value: "all", label: "Tất cả" },
      { value: "gym", label: "Gym & Crossfit" },
      { value: "yoga", label: "Yoga & Pilates" },
      { value: "cardio", label: "Boxing & Cardio" },
    ],
  },
  "tham-quan": {
    slug: "tham-quan",
    label: "Danh lam",
    heroTitle: "Danh lam & điểm đến Bình Thuận",
    heroSubtitle:
      "Khám phá những góc ẩn mình của Bình Thuận: từ tiểu sa mạc Bàu Trắng, hải đăng Kê Gà đến đảo ngọc Phú Quý.",
    noun: "điểm đến",
    subcategories: [
      { value: "all", label: "Tất cả" },
      { value: "thien-nhien", label: "Thiên nhiên" },
      { value: "bien-dao", label: "Biển đảo" },
      { value: "di-tich", label: "Di tích" },
      { value: "van-hoa", label: "Văn hóa" },
    ],
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);

export function isCategorySlug(value: string): value is CategorySlug {
  return value in CATEGORIES;
}
