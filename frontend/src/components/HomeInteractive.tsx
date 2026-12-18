"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { HomePayload } from "@/lib/types";

const CAFE_SLIDES = [
  {
    key: "rooftop",
    num: "01",
    short: "Rooftop",
    titleTop: "Cà phê",
    titleBottom: "Rooftop",
    desc: "Ngắm vịnh Mũi Né lên đèn từ trên cao, ghế êm, gió biển lồng lộng và đồ uống pha chế kỹ.",
    tint: "#2B2118",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "san-vuon",
    num: "02",
    short: "Sân vườn",
    titleTop: "Cà phê",
    titleBottom: "Sân vườn",
    desc: "Nhiều cây xanh, rợp bóng dừa và hồ cá Koi, hợp ngồi lâu cuối tuần giữa lòng Phan Thiết.",
    tint: "#26331F",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "phong-cach-au",
    num: "03",
    short: "Phong cách Âu",
    titleTop: "Phong cách",
    titleBottom: "Âu",
    desc: "Tiệm bánh bơ Pháp nướng nóng cùng kiến trúc Địa Trung Hải gam màu kem cát ấm áp.",
    tint: "#3A2A22",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "view-bien",
    num: "04",
    short: "View biển",
    titleTop: "Cà phê",
    titleBottom: "View biển",
    desc: "Ngồi sát mép sóng Đồi Dương đón bình minh và thưởng thức cà phê muối kem béo mịn.",
    tint: "#1E2C33",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "specialty",
    num: "05",
    short: "Specialty",
    titleTop: "Cà phê",
    titleBottom: "Specialty",
    desc: "Xưởng rang hạt tuyển chọn, Pour Over V60 và Cold Brew thanh long đỏ Bình Thuận.",
    tint: "#33261A",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1600&q=80",
  },
];

const SPECIALTIES = [
  {
    name: "Lẩu thả",
    tab: "Lẩu thả",
    sub: "Tinh hoa ẩm thực ngư dân Bình Thuận bày trên cánh hoa chuối",
    area: "Hàm Tiến – Mũi Né",
    tint: "#7A3B1E",
    image:
      "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=1000&q=80",
    chips: [
      { label: "Cá mai tươi", color: "#D98B3A" },
      { label: "Nước chấm đậu phộng", color: "#B4532A" },
      { label: "Hoa chuối non", color: "#5C7A2E" },
      { label: "Xoài xanh bào", color: "#3F7A3A" },
      { label: "Trứng chiên sợi", color: "#C89A4B" },
      { label: "Bánh tráng nướng", color: "#E8D9C0" },
    ],
  },
  {
    name: "Bánh căn",
    tab: "Bánh căn",
    sub: "Khuôn đất nung đỏ lửa chấm nước cá kho xíu mại trứ danh",
    area: "Khắp TP. Phan Thiết",
    tint: "#6B4A1F",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    chips: [
      { label: "Khuôn đất nung", color: "#B4532A" },
      { label: "Cá nục kho rục", color: "#7A3B1E" },
      { label: "Xíu mại nóng", color: "#D98B3A" },
      { label: "Xoài xanh giòn", color: "#3F7A3A" },
      { label: "Tóp mỡ hành", color: "#C89A4B" },
      { label: "Trứng cút lòng đào", color: "#E8D9C0" },
    ],
  },
  {
    name: "Răng mực nướng",
    tab: "Răng mực",
    sub: "Món ăn vặt tối đường Võ Thị Sáu giòn sần sật thơm mùi sa tế",
    area: "Đường Võ Thị Sáu",
    tint: "#5E3A2A",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80",
    chips: [
      { label: "Răng mực tươi", color: "#E8D9C0" },
      { label: "Sa tế tỏi ớt", color: "#B4532A" },
      { label: "Nướng than hồng", color: "#D98B3A" },
      { label: "Đồ chua giòn", color: "#3F7A3A" },
      { label: "Rau răm tươi", color: "#5C7A2E" },
      { label: "Tương ớt nhà làm", color: "#C89A4B" },
    ],
  },
  {
    name: "Bánh quai vạc",
    tab: "Bánh quai vạc",
    sub: "Vỏ bột lọc trong veo nhân tôm đất rim chan nước mắm nhĩ",
    area: "Chợ Phan Thiết",
    tint: "#7A4A22",
    image:
      "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1000&q=80",
    chips: [
      { label: "Bột lọc trong veo", color: "#E8D9C0" },
      { label: "Tôm đất rim", color: "#B4532A" },
      { label: "Nước mắm nhĩ", color: "#D98B3A" },
      { label: "Hành phi giòn", color: "#C89A4B" },
      { label: "Ớt tỏi giã tay", color: "#7A3B1E" },
      { label: "Chả cá chiên", color: "#5C7A2E" },
    ],
  },
];

const COLLAGE_PHOTOS = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=75",
];

const BRAND_ROW_1 = [
  "The Anam Mũi Né",
  "Centara Mirage",
  "Seahorse Bistro",
  "Azerai Kê Gà",
  "Chameleon Rooftop",
  "Roast Lab",
  "Titan Fitness",
  "Bánh Căn Lân",
  "Mr. Crab Bờ Kè",
  "Cargo Coffee",
];

const BRAND_ROW_2 = [
  "Vườn Nhà Nắng",
  "Maison du Soleil",
  "Green Lotus Yoga",
  "Iron Coast Gym",
  "Pulse Boxing",
  "Sandy Beach Phú Quý",
  "Răng Mực Loan",
  "Bánh Quai Vạc Cô Ba",
  "Đồi Cát Bàu Trắng",
  "Hải Đăng Kê Gà",
];

const FAN_TRANSFORMS = [
  { x: -390, y: 88, r: -21, z: 4 },
  { x: -260, y: 40, r: -14, z: 6 },
  { x: -130, y: 10, r: -7, z: 8 },
  { x: 0, y: 0, r: 0, z: 10 },
  { x: 130, y: 10, r: 7, z: 8 },
  { x: 260, y: 40, r: 14, z: 6 },
  { x: 390, y: 88, r: 21, z: 4 },
];

const GYM_SCORES: Record<
  string,
  { overall: string; clean: number; equip: number; coach: number; dist: string; type: string; priceShort: string }
> = {
  "titan-fitness-phan-thiet": {
    overall: "9,5",
    clean: 96,
    equip: 97,
    coach: 93,
    dist: "Phú Thủy · 0,8 km",
    type: "Gym & Yoga",
    priceShort: "450.000đ",
  },
  "green-lotus-yoga-studio": {
    overall: "9,4",
    clean: 98,
    equip: 91,
    coach: 96,
    dist: "Bình Hưng · 1,1 km",
    type: "Yoga & Pilates",
    priceShort: "550.000đ",
  },
  "iron-coast-gym-mui-ne": {
    overall: "9,1",
    clean: 90,
    equip: 94,
    coach: 90,
    dist: "Hàm Tiến · 12 km",
    type: "Gym & Crossfit",
    priceShort: "650.000đ",
  },
  "pulse-boxing-cardio": {
    overall: "9,2",
    clean: 92,
    equip: 91,
    coach: 95,
    dist: "Phú Thủy · 1,4 km",
    type: "Boxing & Cardio",
    priceShort: "500.000đ",
  },
};

const LANDMARK_META: Record<
  string,
  { catLabel: string; dist: string; bestTime: string; tip: string; tint: string }
> = {
  "doi-cat-bau-trang": {
    catLabel: "Thiên nhiên",
    dist: "~62 km từ TP",
    bestTime: "5h30 – 8h00 sáng",
    tip: "Đi xe Jeep đón bình minh sớm để cát còn mát và mặt hồ sen phẳng lặng; kết hợp check-in cung đường đôi Hòa Thắng.",
    tint: "#6B4A33",
  },
  "dao-phu-quy": {
    catLabel: "Biển đảo",
    dist: "2,5 giờ tàu cao tốc",
    bestTime: "Tháng 3 – Tháng 8",
    tip: "Đặt vé tàu cao tốc trước 3 ngày cuối tuần; thuê xe máy chạy vòng quanh Gành Hang – Dốc Phượt.",
    tint: "#1F4E5F",
  },
  "hai-dang-ke-ga": {
    catLabel: "Di tích",
    dist: "~30 km từ TP",
    bestTime: "Bình minh · triều rút",
    tip: "Canh giờ nước rút để đi bộ trên con đường đá nối đất liền ra đảo Hòn Bà.",
    tint: "#5A4332",
  },
  "thap-cham-poshanu": {
    catLabel: "Di tích",
    dist: "~7 km từ TP",
    bestTime: "15h30 – 17h00 chiều",
    tip: "Ghé buổi chiều nắng xiên chụp gạch đỏ cực đẹp và ngắm toàn cảnh vịnh Phan Thiết.",
    tint: "#6E3F2B",
  },
  "suoi-tien-mui-ne": {
    catLabel: "Thiên nhiên",
    dist: "~18 km từ TP",
    bestTime: "8h00 – 10h00 sáng",
    tip: "Gửi dép ở cổng và lội chân trần dọc dòng suối cạn mát rượi dưới vách nhũ cát đỏ.",
    tint: "#7A452A",
  },
  "lang-chai-mui-ne": {
    catLabel: "Văn hóa",
    dist: "~22 km từ TP",
    bestTime: "5h30 – 7h30 sáng",
    tip: "Đứng trên bờ kè chụp toàn cảnh hàng trăm thuyền thúng rồi xuống bãi mua hải sản tươi.",
    tint: "#2E4B5A",
  },
  "bai-da-ong-dia": {
    catLabel: "Biển đảo",
    dist: "~10 km từ TP",
    bestTime: "16h00 – 18h00 chiều",
    tip: "Rất thích hợp học lướt sóng cho người mới và ngắm hoàng hôn trên kè đá.",
    tint: "#294652",
  },
  "co-thach-bai-da-7-mau": {
    catLabel: "Thiên nhiên",
    dist: "~95 km từ TP",
    bestTime: "Tháng 2 – Tháng 3",
    tip: "Mùa săn rêu xanh đẹp nhất trong năm, kết hợp viếng Chùa Hang cổ kính ngay sát bãi đá.",
    tint: "#3B4A3E",
  },
};

export default function HomeInteractive({ data }: { data: HomePayload }) {
  const router = useRouter();
  const [searchMode, setSearchMode] = useState<"place" | "rank">("place");
  const [q, setQ] = useState("");
  const [searchCat, setSearchCat] = useState("");
  const [searchDist, setSearchDist] = useState("");

  const [cafeIdx, setCafeIdx] = useState(0);
  const [cafeTab, setCafeTab] = useState("all");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [itinerarySlugs, setItinerarySlugs] = useState<string[]>([]);

  const [gymVariant, setGymVariant] = useState<"original" | "creative">("original");
  const [gymFilter, setGymFilter] = useState("all");
  const [gymSort, setGymSort] = useState<"rating" | "price" | "rank">("rating");

  const [dlFilter, setDlFilter] = useState("all");
  const [foodIdx, setFoodIdx] = useState(0);

  // Continuous scroll-scrubbed fan animation anchored to the cards stage itself
  const fanStageRef = useRef<HTMLDivElement | null>(null);
  const [fanProgress, setFanProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const el = fanStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Start opening ONLY when the card deck is clearly visible (top <= 82% vh),
      // and reach 100% open smoothly as it reaches upper-middle (top <= 18% vh).
      const startY = vh * 0.82;
      const endY = vh * 0.18;
      const raw = (startY - rect.top) / (startY - endY);
      const clamped = Math.max(0, Math.min(1, raw));
      // Smoothstep S-curve so it starts gently, moves evenly while visible, and settles cleanly
      const smooth = clamped * clamped * (3 - 2 * clamped);
      setFanProgress(smooth);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toggleSave = (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const toggleItinerary = (slug: string) => {
    setItinerarySlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMode === "rank") {
      router.push(q ? `/xep-hang?q=${encodeURIComponent(q)}` : "/xep-hang");
      return;
    }
    if (searchCat) {
      const qs = searchDist ? `?district=${encodeURIComponent(searchDist)}` : "";
      router.push(`/${searchCat}${qs}`);
      return;
    }
    router.push(q ? `/xep-hang?q=${encodeURIComponent(q)}` : "/xep-hang");
  };

  const filteredCafes = useMemo(() => {
    if (cafeTab === "all") return data.cafes;
    return data.cafes.filter((c) => c.subcategory === cafeTab);
  }, [data.cafes, cafeTab]);

  const filteredGyms = useMemo(() => {
    const list =
      gymFilter === "all"
        ? data.gyms
        : data.gyms.filter((g) => g.subcategory === gymFilter);
    return [...list].sort((a, b) => {
      if (gymSort === "rating") return b.rating - a.rating;
      return a.rank - b.rank;
    });
  }, [data.gyms, gymFilter, gymSort]);

  const filteredLandmarks = useMemo(() => {
    if (dlFilter === "all") return data.landmarks;
    return data.landmarks.filter((l) => l.subcategory === dlFilter);
  }, [data.landmarks, dlFilter]);

  const currentFood = SPECIALTIES[foodIdx];
  const foodRows = useMemo(() => {
    const matched = data.foods.filter(
      (f) =>
        f.specialty?.toLowerCase() === currentFood.name.toLowerCase() ||
        f.name.toLowerCase().includes(currentFood.name.toLowerCase())
    );
    return matched.length > 0 ? matched : data.foods.slice(0, 4);
  }, [data.foods, currentFood.name]);

  return (
    <div className="home overflow-x-clip">
      {/* ==================== 1. HERO + FEAT ==================== */}
      <section className="relative isolate overflow-hidden bg-night text-white max-md:min-h-0 md:min-h-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85"
          alt=""
          className="absolute inset-0 -z-20 size-full object-cover max-md:object-[36%_center] md:animate-[zoom_18s_ease-out_forwards]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,18,13,.88),rgba(7,18,13,.52)_48%,rgba(7,18,13,.15)_85%),linear-gradient(180deg,rgba(7,18,13,.45),transparent_25%,transparent_55%,rgba(7,18,13,.88))]" />

        <div className="wrap flex flex-col gap-8 pt-36 pb-12 max-md:gap-4 max-md:pt-[5.5rem] max-md:pb-6">
          <h1 className="font-serif text-[clamp(30px,8vw,72px)] leading-[1.08] font-medium tracking-tight max-sm:text-[28px] max-sm:leading-[1.18] max-sm:font-bold">
            <span className="block">Bình Thuận —</span>
            <span className="block">
              ăn ngon - ở đẹp - <i className="text-gold-soft">đi vui</i>.
            </span>
          </h1>

          <p className="text-base leading-relaxed text-[#D3DED6] sm:truncate max-sm:text-[13px] max-sm:leading-[1.45]">
            Tất cả mọi chỗ. Quán ăn, cà phê, chỗ nghỉ và điểm đến do người địa
            phương kiểm chứng.
          </p>

          <div>
            <form
              onSubmit={handleSearch}
              className="relative mt-2 max-w-full text-ink drop-shadow-[0_16px_28px_rgba(0,0,0,.28)] sm:mt-5 sm:drop-shadow-[0_24px_40px_rgba(0,0,0,.3)]"
              role="search"
            >
              <div className="flex flex-wrap items-stretch justify-between gap-x-3 gap-y-2 rounded-t-2xl bg-white px-3.5 pt-3.5 sm:gap-x-4 sm:gap-y-3 sm:px-6 sm:pt-6 lg:flex-nowrap lg:bg-transparent lg:p-0">
                <div
                  className="ear ear-l flex gap-1.5 sm:gap-2 lg:rounded-t-2xl lg:bg-white lg:px-6 lg:pt-6 lg:pb-3"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={searchMode === "place"}
                    onClick={() => setSearchMode("place")}
                    className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-bold transition-colors sm:min-h-12 sm:gap-2 sm:px-5 sm:text-[15px] ${
                      searchMode === "place"
                        ? "bg-rice text-white"
                        : "bg-[#E8F0EA] text-rice"
                    }`}
                  >
                    Tìm địa điểm
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={searchMode === "rank"}
                    onClick={() => setSearchMode("rank")}
                    className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full px-3.5 text-[13px] font-bold transition-colors sm:min-h-12 sm:gap-2 sm:px-5 sm:text-[15px] ${
                      searchMode === "rank"
                        ? "bg-rice text-white"
                        : "bg-[#E8F0EA] text-rice"
                    }`}
                  >
                    Xem xếp hạng
                  </button>
                </div>

                <div className="ear ear-r flex min-w-0 flex-1 basis-[200px] items-center overflow-x-auto text-[12px] [scrollbar-width:none] sm:text-sm lg:flex-none lg:basis-auto lg:overflow-visible lg:rounded-t-2xl lg:bg-white lg:px-6 lg:pt-6 lg:pb-3">
                  <span className="mr-2 flex-none text-muted">Gợi ý:</span>
                  {[
                    "Lẩu thả",
                    "Bánh căn",
                    "Cà phê view biển",
                    "Resort Mũi Né",
                    "Bàu Trắng",
                  ].map((kw, i) => (
                    <Link
                      key={kw}
                      href={`/xep-hang?q=${encodeURIComponent(kw)}`}
                      className={`flex-none whitespace-nowrap px-2.5 font-semibold text-rice hover:underline sm:px-3 ${
                        i > 0 ? "border-l border-line" : ""
                      }`}
                    >
                      {kw}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 rounded-b-2xl bg-white p-3.5 sm:grid-cols-12 sm:p-6 lg:rounded-tr-2xl">
                <input
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Bạn muốn tìm quán ăn, cà phê, resort hay điểm tham quan?"
                  className="h-12 rounded-xl border border-line bg-[#f4f6f4] px-4 text-sm font-medium text-ink placeholder:text-muted focus:border-rice focus:bg-white focus:outline-none sm:col-span-5"
                />
                <select
                  value={searchCat}
                  onChange={(e) => setSearchCat(e.target.value)}
                  className="h-12 rounded-xl border border-line bg-[#f4f6f4] px-3.5 text-sm font-medium text-ink focus:border-rice focus:outline-none sm:col-span-3"
                >
                  <option value="">Tất cả danh mục</option>
                  <option value="an-uong">Ăn uống</option>
                  <option value="ca-phe">Cà phê</option>
                  <option value="khach-san">Khách sạn &amp; Resort</option>
                  <option value="phong-tap">Phòng tập</option>
                  <option value="tham-quan">Danh lam thắng cảnh</option>
                </select>
                <select
                  value={searchDist}
                  onChange={(e) => setSearchDist(e.target.value)}
                  className="h-12 rounded-xl border border-line bg-[#f4f6f4] px-3.5 text-sm font-medium text-ink focus:border-rice focus:outline-none sm:col-span-2"
                >
                  <option value="">Toàn Bình Thuận</option>
                  <option value="TP. Phan Thiết">TP. Phan Thiết</option>
                  <option value="Mũi Né">Mũi Né</option>
                  <option value="Đảo Phú Quý">Đảo Phú Quý</option>
                  <option value="Hàm Thuận Nam">Kê Gà</option>
                  <option value="Bắc Bình">Bàu Trắng</option>
                </select>
                <button
                  type="submit"
                  className="h-12 rounded-xl bg-rice px-6 text-sm font-bold text-white transition hover:bg-rice-dark sm:col-span-2"
                >
                  Tìm kiếm
                </button>
              </div>
            </form>
          </div>

          <section className="feat" aria-labelledby="feat-h">
            <div className="feat__head">
              <h2 id="feat-h">Điểm đến nổi bật</h2>
              <Link href="/tham-quan">Xem tất cả</Link>
            </div>
            <div className="feat__grid">
              {data.landmarks.slice(0, 4).map((lm) => {
                const meta = LANDMARK_META[lm.slug];
                return (
                  <Link
                    key={lm.slug}
                    href={`/tham-quan/${lm.slug}`}
                    className="feat__card"
                    style={{ background: meta?.tint || "#2F3B33" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={lm.coverImage} alt={lm.name} loading="lazy" />
                    <span className="feat__shade" />
                    <span className="feat__meta">
                      <span className="feat__txt">
                        <b>{lm.name}</b>
                        <small>{meta?.catLabel || lm.district}</small>
                      </span>
                      <span className="feat__rate">
                        <svg
                          className="fill-current"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
                        </svg>
                        {lm.rating.toFixed(1)}
                      </span>
                    </span>
                  </Link>
                );
              })}

              <div className="feat__trust">
                <div className="feat__trust-i">
                  <svg
                    className="text-gold-soft"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                  <span>Kiểm tra tận nơi</span>
                </div>
                <div className="feat__trust-i">
                  <svg
                    className="text-gold-soft"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>Giờ &amp; giá cập nhật</span>
                </div>
                <div className="feat__trust-i">
                  <svg
                    className="text-gold-soft"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4v16h16" />
                    <path d="M9 16V10M13 16V7M17 16v-4" />
                  </svg>
                  <span>Xếp hạng minh bạch</span>
                </div>
                <div className="feat__trust-i">
                  <svg
                    className="text-gold-soft"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
                  </svg>
                  <span>Dân địa phương chọn</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* ==================== 2. BRANDS MARQUEE ==================== */}
      <section className="brands" aria-label="Thương hiệu địa phương trên Bình Thuận Vivu">
        <div className="brands__rows">
          <div className="brands__row" style={{ ["--dur" as string]: "65s" }}>
            <ul className="brands__track">
              {[...BRAND_ROW_1, ...BRAND_ROW_1].map((b, i) => (
                <li key={i}>
                  <span className="logo rounded-full border border-[#e4e9e5] bg-[#f4f6f4] px-5 py-2.5 text-sm font-bold text-[#0f1a14]/75">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="brands__row is-rev"
            style={{ ["--dur" as string]: "75s" }}
          >
            <ul className="brands__track">
              {[...BRAND_ROW_2, ...BRAND_ROW_2].map((b, i) => (
                <li key={i}>
                  <span className="logo rounded-full border border-[#e4e9e5] bg-white px-5 py-2.5 text-sm font-bold text-[#166534]/80">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== 3. REVIEWS + 8-COL PHOTO COLLAGE ==================== */}
      <section className="reviews" aria-labelledby="reviews-title">
        <div className="collage-wrap">
          <div className="collage" role="region" aria-label="Ảnh Bình Thuận">
            <div className="collage__col collage__col--o1">
              <div className="tile tile--m">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[0]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--m">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[1]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col collage__col--o2">
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[2]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[3]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[4]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col collage__col--o1">
              <div className="tile tile--t">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[5]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col">
              <div className="tile tile--t">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[6]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col">
              <div className="tile tile--t">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[7]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col collage__col--o1">
              <div className="tile tile--t">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[8]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col collage__col--o2">
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[9]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[10]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--s">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[11]} alt="" loading="lazy" />
              </div>
            </div>
            <div className="collage__col collage__col--o1">
              <div className="tile tile--m">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[12]} alt="" loading="lazy" />
              </div>
              <div className="tile tile--m">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={COLLAGE_PHOTOS[0]} alt="" loading="lazy" />
              </div>
            </div>
          </div>
        </div>

        <div className="collage__head">
          <span className="badge">Đánh giá từ cộng đồng</span>
          <h2 id="reviews-title">
            Người địa phương tin dùng,
            <br />
            du khách cũng hài lòng
          </h2>
        </div>

        <div className="quotes">
          {data.reviews.slice(0, 3).map((rev, i) => {
            const colors = ["#166534", "#B7791F", "#1E40AF"];
            const initials = rev.author
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return (
              <figure key={rev.id} className="quote" style={{ margin: 0 }}>
                <div className="stars" aria-label="5 trên 5 sao">
                  ★★★★★
                </div>
                <blockquote style={{ margin: 0 }}>
                  <p>“{rev.comment}”</p>
                </blockquote>
                <figcaption className="who">
                  <span
                    className="avatar"
                    style={{ background: colors[i % colors.length] }}
                  >
                    {initials}
                  </span>
                  <span>
                    <b>{rev.author}</b>
                    <small>
                      {rev.role} {rev.verified && <em>Đã xác minh</em>}
                    </small>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* ==================== 4. CAFE FULL-BLEED CAROUSEL ==================== */}
      <section
        className="cafe"
        aria-roledescription="carousel"
        aria-label="Cà phê sang trọng ở TP Phan Thiết"
      >
        {CAFE_SLIDES.map((sl, i) => (
          <div
            key={sl.key}
            className={`cafe__bg ${i === cafeIdx ? "is-active" : ""}`}
            style={{ ["--tint" as string]: sl.tint }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sl.image} alt="" />
          </div>
        ))}

        <div className="cafe__inner">
          <div className="cafe__copies" aria-live="polite">
            {CAFE_SLIDES.map((sl, i) => (
              <div
                key={sl.key}
                className={`cafe__copy ${i === cafeIdx ? "is-active" : ""}`}
                aria-hidden={i !== cafeIdx}
              >
                <div className="cafe__kicker">
                  Top cà phê sang trọng · TP Phan Thiết &amp; Mũi Né
                </div>
                <h2 className="cafe__title">
                  <span>{sl.titleTop}</span>
                  <span>{sl.titleBottom}</span>
                </h2>
                <p className="cafe__desc">{sl.desc}</p>
                <Link
                  className="cafe__cta"
                  href={`/ca-phe?subcategory=${sl.key}`}
                >
                  Xem bảng xếp hạng <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>

          <div
            className="cafe__cards"
            role="tablist"
            aria-label="Chọn phong cách cà phê"
          >
            {CAFE_SLIDES.map((sl, i) => (
              <button
                key={sl.key}
                type="button"
                role="tab"
                aria-selected={i === cafeIdx}
                onClick={() => setCafeIdx(i)}
                className={`cafe-card ${i === cafeIdx ? "is-active" : ""}`}
                style={{ ["--tint" as string]: sl.tint }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sl.image} alt={sl.short} />
                <span className="cafe-card__txt">
                  <small>{sl.num}</small>
                  <b>{sl.short}</b>
                </span>
              </button>
            ))}
          </div>

          <div className="cafe__bar">
            <div className="cafe__arrows">
              <button
                type="button"
                aria-label="Slide trước"
                onClick={() =>
                  setCafeIdx(
                    (prev) => (prev - 1 + CAFE_SLIDES.length) % CAFE_SLIDES.length
                  )
                }
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Slide sau"
                onClick={() =>
                  setCafeIdx((prev) => (prev + 1) % CAFE_SLIDES.length)
                }
              >
                →
              </button>
            </div>
            <div className="cafe__progress">
              <i
                style={{
                  transform: `scaleX(${(cafeIdx + 1) / CAFE_SLIDES.length})`,
                }}
              />
            </div>
            <div className="cafe__num">
              <span>0{cafeIdx + 1}</span>
              <small>/ 0{CAFE_SLIDES.length}</small>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. TOP QUÁN CÀ PHÊ (BENTO GRID 1:1) ==================== */}
      <section className="bg-[#F7F3EC] py-14 sm:py-24" aria-labelledby="top-h">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 max-sm:gap-4">
            <div>
              <p className="text-sm font-bold tracking-[.14em] text-[#6B481C] uppercase max-sm:text-xs">
                Bảng xếp hạng · cập nhật 12/2026
              </p>
              <h2
                id="top-h"
                className="mt-2 text-[clamp(28px,3.2vw,46px)] leading-tight font-extrabold tracking-tight"
              >
                Top quán cà phê{" "}
                <span className="whitespace-nowrap text-[#5C5348]">
                  TP Phan Thiết
                </span>
              </h2>
            </div>

            <div
              className="flex max-w-full gap-1.5 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm [scrollbar-width:none]"
              role="tablist"
            >
              {[
                { key: "all", label: "Tất cả", count: data.cafes.length },
                {
                  key: "rooftop",
                  label: "Rooftop",
                  count: data.cafes.filter((c) => c.subcategory === "rooftop").length,
                },
                {
                  key: "san-vuon",
                  label: "Sân vườn",
                  count: data.cafes.filter((c) => c.subcategory === "san-vuon").length,
                },
                {
                  key: "phong-cach-au",
                  label: "Phong cách Âu",
                  count: data.cafes.filter((c) => c.subcategory === "phong-cach-au").length,
                },
                {
                  key: "view-bien",
                  label: "View biển",
                  count: data.cafes.filter((c) => c.subcategory === "view-bien").length,
                },
                {
                  key: "specialty",
                  label: "Specialty",
                  count: data.cafes.filter((c) => c.subcategory === "specialty").length,
                },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={cafeTab === t.key}
                  onClick={() => setCafeTab(t.key)}
                  className={`inline-flex min-h-11 flex-none items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition ${
                    cafeTab === t.key
                      ? "bg-ink text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span>{t.label}</span>
                  {t.key !== "all" && (
                    <span className="text-[11px] font-bold tabular-nums opacity-70">
                      {t.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Exact Bento Grid from topthaibinh.vn: card 01 spans 2 cols x 2 rows */}
          <div className="relative mt-6 sm:mt-8">
            <div className="-mb-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-8 [scrollbar-width:none] max-sm:-mx-[5vw] max-sm:px-[5vw] sm:mb-0 sm:grid sm:auto-rows-[260px] sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
              {filteredCafes.map((cafe, idx) => {
                const isFeat = idx === 0 && cafeTab === "all";
                const isSaved = savedSlugs.includes(cafe.slug);
                return (
                  <div
                    key={cafe.slug}
                    className={`h-[320px] w-[82%] flex-none snap-start sm:h-auto sm:w-auto ${
                      isFeat ? "sm:col-span-2 sm:row-span-2" : ""
                    }`}
                  >
                    <Link
                      href={`/ca-phe/${cafe.slug}`}
                      className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-xl text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,.55)]"
                      style={{ background: "#3B2D22" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cafe.coverImage}
                        alt={cafe.name}
                        loading="lazy"
                        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-transparent via-40% to-black/85" />

                      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                        <span
                          className={`grid place-items-center rounded-lg px-2 font-extrabold tabular-nums shadow-md ${
                            idx === 0
                              ? "h-14 min-w-14 bg-gold text-2xl text-ink"
                              : "h-10 min-w-10 bg-black/55 text-lg text-white backdrop-blur-md"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => toggleSave(cafe.slug, e)}
                          aria-label={`Lưu ${cafe.name}`}
                          className={`grid size-10 place-items-center rounded-full backdrop-blur-md transition ${
                            isSaved
                              ? "bg-rose-600 text-white"
                              : "bg-black/40 text-white hover:bg-black/65"
                          }`}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill={isSaved ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                          </svg>
                        </button>
                      </div>

                      <div className="p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-semibold text-white/85">
                          <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-sm">
                            {cafe.district}
                          </span>
                          <span className="font-bold text-gold-soft">
                            ★ {cafe.rating.toFixed(1)}
                          </span>
                          <span className="opacity-75">({cafe.reviewCount})</span>
                        </div>
                        <h3
                          className={`mt-2 leading-tight font-extrabold ${
                            isFeat ? "text-2xl sm:text-3xl" : "text-lg"
                          }`}
                        >
                          {cafe.name}
                        </h3>
                        {isFeat && (
                          <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/80">
                            {cafe.tagline}
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between text-xs text-white/75">
                          <span className="truncate">{cafe.hours}</span>
                          <span className="shrink-0 font-bold text-gold-soft">
                            {cafe.priceRange}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. GYM EDITORIAL SPLIT (ORIGINAL + CREATIVE TOGGLE) ==================== */}
      <section className="gym" aria-labelledby="gym-title">
        <div className="wrap mb-6 flex justify-end">
          <div className="inline-flex rounded-full border border-[#d5dcd7] bg-[#f4f6f4] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setGymVariant("original")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                gymVariant === "original"
                  ? "bg-[#166534] text-white"
                  : "text-[#5f6d64] hover:text-[#0f1a14]"
              }`}
            >
              Bản nguyên bản
            </button>
            <button
              type="button"
              onClick={() => setGymVariant("creative")}
              className={`rounded-full px-3.5 py-1.5 transition ${
                gymVariant === "creative"
                  ? "bg-[#166534] text-white"
                  : "text-[#5f6d64] hover:text-[#0f1a14]"
              }`}
            >
              Bản sáng tạo
            </button>
          </div>
        </div>

        {gymVariant === "original" ? (
          <div className="gym__grid">
            <div className="gym__left">
              <span className="pill" style={{ color: "#1F6B3A" }}>
                <span style={{ color: "var(--ink)" }}>Phòng gym &amp; thể hình</span>
              </span>

              <h2 className="gym__title" id="gym-title">
                <span className="gtab t1">Khoẻ hơn</span>
                <span className="gtab t2">
                  <span className="ic" aria-hidden="true">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#1F6B3A"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" />
                    </svg>
                  </span>
                  <span className="bar" aria-hidden="true" />
                  <span className="g">mỗi ngày</span>
                </span>
                <span className="gtab t3">ở Bình Thuận</span>
              </h2>

              <div className="gym__cats" role="group" aria-label="Loại hình tập">
                <button
                  className="gcat"
                  type="button"
                  aria-pressed={gymFilter === "gym" || gymFilter === "all"}
                  onClick={() => setGymFilter(gymFilter === "gym" ? "all" : "gym")}
                  aria-label="Gym"
                  title="Gym"
                >
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" />
                    </svg>
                  </span>
                </button>
                <button
                  className="gcat"
                  type="button"
                  aria-pressed={gymFilter === "yoga"}
                  onClick={() => setGymFilter(gymFilter === "yoga" ? "all" : "yoga")}
                  aria-label="Yoga"
                  title="Yoga"
                >
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <circle cx="12" cy="5" r="2" />
                      <path d="M4 12c3 0 5-2 8-2s5 2 8 2M12 10v5l-4 5M12 15l4 5" />
                    </svg>
                  </span>
                </button>
                <button
                  className="gcat"
                  type="button"
                  aria-pressed={gymFilter === "cardio"}
                  onClick={() => setGymFilter(gymFilter === "cardio" ? "all" : "cardio")}
                  aria-label="Cardio"
                  title="Cardio"
                >
                  <span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M3 12h4l2-5 4 10 2-5h6" />
                    </svg>
                  </span>
                </button>
              </div>

              <p className="gym__desc">
                Bảng xếp hạng phòng tập tại Phan Thiết &amp; Mũi Né theo thiết bị,
                huấn luyện viên, vệ sinh và giá thẻ tháng. Mỗi phòng đều được kiểm
                tra tận nơi.
              </p>

              <div className="gym__btns">
                <Link className="btn-g btn-g--fill" href="/phong-tap">
                  Tìm ngay
                </Link>
                <Link className="btn-g btn-g--ghost" href="/ban-do">
                  Bản đồ
                </Link>
              </div>
            </div>

            <div className="gimg gym__main" style={{ ["--tint" as string]: "#2C3A30" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
                alt="Phòng gym Phan Thiết"
              />
              <span className="gtag gtag--glass" style={{ top: 24, left: 24 }}>
                Yoga &amp; Gym
              </span>
              <span className="gtag gtag--glass" style={{ top: 24, left: 160 }}>
                Có PT kèm riêng
              </span>
              <span className="dots" aria-hidden="true">
                <i />
                <i />
              </span>
              <div className="gstat" style={{ right: 24, bottom: 84, maxWidth: 260 }}>
                <b>&gt;35</b>
                <small>phòng tập đã được kiểm tra tận nơi tại Bình Thuận</small>
              </div>
              <div
                className="gym__tags"
                style={{
                  position: "absolute",
                  zIndex: 2,
                  left: 24,
                  right: 24,
                  bottom: 24,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <span className="gtag" style={{ position: "static" }}>
                  Thẻ tháng từ 350k
                </span>
                <span className="gtag" style={{ position: "static" }}>
                  Mở cửa từ 5h sáng
                </span>
              </div>
            </div>

            <div className="gym__right">
              <h3>Khám phá phòng tập</h3>
              <p>
                Dù mới bắt đầu hay đã tập lâu năm, bạn đều tìm được phòng hợp lịch,
                hợp túi tiền gần nhà.
              </p>
              <div className="gimg gym__side" style={{ ["--tint" as string]: "#34453A" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80"
                  alt="Lớp yoga nhóm"
                />
                <span className="gtag" style={{ top: 18, left: 18 }}>
                  Cộng đồng
                </span>
                <span className="dots" aria-hidden="true" style={{ top: 26 }}>
                  <i />
                  <i />
                </span>
                <div
                  className="gstat"
                  style={{ left: 14, right: 14, bottom: 14, padding: "16px 18px" }}
                >
                  <b style={{ fontSize: 44 }}>&gt;1.200</b>
                  <small>
                    đánh giá từ hội viên. Tham gia và chia sẻ trải nghiệm của bạn.
                  </small>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Creative variant requested to be preserved alongside original */
          <div className="wrap rounded-3xl bg-[#0f2a1b] p-8 text-white sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-[#f2c77e]/15 px-3.5 py-1 text-xs font-bold tracking-wider text-[#f2c77e] uppercase">
                  Phòng gym &amp; thể hình · Bản sáng tạo
                </span>
                <h2 className="mt-4 text-4xl leading-tight font-extrabold sm:text-5xl">
                  Khoẻ hơn <span className="text-[#f2c77e]">mỗi ngày</span> ở Bình Thuận
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#a9bdaf]">
                  Tập gym sáng gần biển Đồi Dương, yoga trị liệu hay Crossfit tại Mũi
                  Né — chấm điểm minh bạch thiết bị, vệ sinh và HLV.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/phong-tap"
                    className="rounded-full bg-[#f2b33d] px-6 py-3 text-sm font-extrabold text-[#07120d]"
                  >
                    Khám phá phòng tập →
                  </Link>
                  <Link
                    href="/ban-do"
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold text-white"
                  >
                    Xem trên bản đồ
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                {data.gyms.slice(0, 2).map((g) => (
                  <Link
                    key={g.slug}
                    href={`/phong-tap/${g.slug}`}
                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.coverImage}
                      alt={g.name}
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4">
                      <span className="text-xs font-bold text-[#f2c77e]">
                        ★ {g.rating.toFixed(1)} · {g.district}
                      </span>
                      <h3 className="mt-1 text-lg font-extrabold text-white">
                        {g.name}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ==================== 7. GLIST (TOP PHÒNG TẬP 1:1 FULL GCARD) ==================== */}
      <section className="glist" aria-labelledby="glist-title">
        <div className="glist__wrap">
          <div className="glist__head">
            <div>
              <h2 id="glist-title">
                Top phòng tập <span>được chấm điểm tận nơi</span>
              </h2>
            </div>
            <div className="seg" role="group" aria-label="Sắp xếp">
              <button
                type="button"
                aria-pressed={gymSort === "rating"}
                onClick={() => setGymSort("rating")}
              >
                Điểm cao nhất
              </button>
              <button
                type="button"
                aria-pressed={gymSort === "price"}
                onClick={() => setGymSort("price")}
              >
                Giá thấp nhất
              </button>
              <button
                type="button"
                aria-pressed={gymSort === "rank"}
                onClick={() => setGymSort("rank")}
              >
                Gần nhất
              </button>
            </div>
          </div>

          <div className="glist__filters" role="group" aria-label="Lọc loại hình">
            {[
              { key: "all", label: "Tất cả", count: data.gyms.length },
              {
                key: "gym",
                label: "Gym",
                count: data.gyms.filter((g) => g.subcategory === "gym").length,
              },
              {
                key: "yoga",
                label: "Yoga",
                count: data.gyms.filter((g) => g.subcategory === "yoga").length,
              },
              {
                key: "cardio",
                label: "Cardio",
                count: data.gyms.filter((g) => g.subcategory === "cardio").length,
              },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                className="gfilter"
                aria-pressed={gymFilter === f.key}
                onClick={() => setGymFilter(f.key)}
              >
                {f.label} <span>{f.count}</span>
              </button>
            ))}
          </div>

          <div className="glist__rail">
            <div className="glist__grid">
              {filteredGyms.map((gym, idx) => {
                const sc = GYM_SCORES[gym.slug] || {
                  overall: "9,2",
                  clean: 93,
                  equip: 92,
                  coach: 91,
                  dist: gym.district,
                  type: "Gym",
                  priceShort: gym.priceRange,
                };
                const isSaved = savedSlugs.includes(gym.slug);
                return (
                  <article key={gym.slug} className="gcard">
                    <div
                      className="gcard__media"
                      style={{ ["--tint" as string]: "#34453A" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={gym.coverImage} alt={gym.name} loading="lazy" />
                      <Link
                        className="gcard__hit"
                        href={`/phong-tap/${gym.slug}`}
                        aria-label={`Xem ${gym.name}`}
                      />
                      <span className="gcard__rank">#{idx + 1}</span>
                      <span className="gcard__type">{sc.type}</span>
                      <button
                        type="button"
                        className="gcard__save"
                        aria-label={`Lưu ${gym.name}`}
                        aria-pressed={isSaved}
                        onClick={(e) => toggleSave(gym.slug, e)}
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill={isSaved ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                        </svg>
                      </button>
                      <span className="gcard__pt">Có PT riêng</span>
                    </div>

                    <div className="gcard__body">
                      <div className="gcard__top">
                        <div>
                          <h3>
                            <Link href={`/phong-tap/${gym.slug}`}>{gym.name}</Link>
                          </h3>
                          <p>{sc.dist}</p>
                        </div>
                        <div className="gcard__score">
                          <b>{sc.overall}</b>
                          <small>
                            ★ {gym.rating.toFixed(1).replace(".", ",")} ·{" "}
                            {gym.reviewCount}
                          </small>
                        </div>
                      </div>

                      <div className="gcard__bars">
                        <div className="sbar">
                          <span>Vệ sinh</span>
                          <i>
                            <b style={{ width: `${sc.clean}%` }} />
                          </i>
                          <em>{(sc.clean / 10).toFixed(1).replace(".", ",")}</em>
                        </div>
                        <div className="sbar">
                          <span>Thiết bị</span>
                          <i>
                            <b style={{ width: `${sc.equip}%` }} />
                          </i>
                          <em>{(sc.equip / 10).toFixed(1).replace(".", ",")}</em>
                        </div>
                        <div className="sbar">
                          <span>Huấn luyện viên</span>
                          <i>
                            <b style={{ width: `${sc.coach}%` }} />
                          </i>
                          <em>{(sc.coach / 10).toFixed(1).replace(".", ",")}</em>
                        </div>
                      </div>

                      <ul className="gcard__amen">
                        {(gym.amenities || []).slice(0, 3).map((am) => (
                          <li key={am}>{am}</li>
                        ))}
                      </ul>

                      <div className="gcard__foot">
                        <div className="gcard__price">
                          <small>Thẻ tháng từ</small>
                          <b>{sc.priceShort}</b>
                        </div>
                        <Link
                          className="gcard__cta"
                          href={`/phong-tap/${gym.slug}`}
                        >
                          Xem chi tiết <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. DT (DANH LAM EDITORIAL 1:1 + STAMP + ROUTE) ==================== */}
      <section className="dt" aria-labelledby="dt-title">
        <div className="dt__wrap">
          <div className="dt__copy">
            <span className="dt__kicker">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              Danh lam thắng cảnh
            </span>
            <h2 className="dt__title" id="dt-title">
              Khám phá những
              <br />
              <em>
                góc ẩn mình
                <svg
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 14 C 60 4, 120 4, 170 10 S 260 18, 297 6"
                    fill="none"
                    stroke="#D9774A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
              <br />
              của Bình Thuận
            </h2>
            <p className="dt__desc">
              Từ tiểu sa mạc đồi cát Bàu Trắng lúc bình minh, đảo ngọc Phú Quý
              nước trong thấy đáy đến ngọn hải đăng Kê Gà cổ kính. Mỗi điểm đến
              đều có lộ trình, giờ mở cửa và chỗ ăn ngon gần đó.
            </p>
            <div className="dt__actions">
              <Link className="dt__btn" href="/tham-quan">
                Bắt đầu khám phá <span aria-hidden="true">→</span>
              </Link>
              <Link
                className="dt__link"
                href="/tin-tuc/lich-trinh-phan-thiet-mui-ne-3-ngay-2-dem"
              >
                Gợi ý lịch trình 3 ngày
              </Link>
            </div>
          </div>

          <div className="dt__photos">
            <figure className="ph ph--big">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=900&q=80"
                alt="Đồi Cát Bàu Trắng"
                loading="lazy"
              />
              <figcaption>
                Đồi Cát Bàu Trắng <small>Bắc Bình</small>
              </figcaption>
            </figure>
            <figure className="ph ph--a">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80"
                alt="Đảo Phú Quý"
                loading="lazy"
              />
              <figcaption>
                Đảo Phú Quý <small>Cù Lao Thu</small>
              </figcaption>
            </figure>
            <figure className="ph ph--b">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?auto=format&fit=crop&w=700&q=80"
                alt="Hải Đăng Kê Gà"
                loading="lazy"
              />
              <figcaption>
                Hải Đăng Kê Gà <small>Hàm Thuận Nam</small>
              </figcaption>
            </figure>
            <div className="dt__stamp" aria-hidden="true">
              <span>
                <b>20+</b>ĐIỂM ĐẾN
              </span>
            </div>
          </div>

          <svg className="dt__route" viewBox="0 0 560 150" aria-hidden="true">
            <path
              d="M4 30 C 90 140, 200 140, 260 80 S 400 10, 470 90"
              fill="none"
              stroke="#C9B6A3"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            <g transform="translate(470 90) rotate(40)">
              <path
                d="M0 -14 L4 -4 L16 2 L16 6 L4 3 L3 12 L7 15 L7 18 L0 16 L-7 18 L-7 15 L-3 12 L-4 3 L-16 6 L-16 2 L-4 -4 Z"
                fill="#D9774A"
              />
            </g>
          </svg>
        </div>
      </section>

      {/* ==================== 9. DL (8 ĐIỂM ĐẾN NÊN ĐI MỘT LẦN — FULL DL-CARD) ==================== */}
      <section className="dl" aria-labelledby="dl-title">
        <div className="dl__wrap">
          <div className="dl__head">
            <h2 id="dl-title">
              8 điểm đến{" "}
              <em>
                nên đi <span className="nowrap">một lần</span>
              </em>
            </h2>
            <div className="dl__tabs" role="group" aria-label="Lọc điểm đến">
              {[
                { key: "all", label: "Tất cả" },
                { key: "thien-nhien", label: "Thiên nhiên" },
                { key: "bien-dao", label: "Biển đảo" },
                { key: "di-tich", label: "Di tích" },
                { key: "van-hoa", label: "Văn hóa" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={dlFilter === t.key}
                  onClick={() => setDlFilter(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="dl__rail">
            <div
              className={`dl__grid ${dlFilter !== "all" ? "is-filtered" : ""}`}
            >
              {filteredLandmarks.slice(0, 8).map((lm, idx) => {
                const meta = LANDMARK_META[lm.slug] || {
                  catLabel: lm.district,
                  dist: lm.district,
                  bestTime: lm.hours,
                  tip: lm.tagline,
                  tint: "#6B4A33",
                };
                const isFeat = idx === 0 && dlFilter === "all";
                const added = itinerarySlugs.includes(lm.slug);

                return (
                  <article
                    key={lm.slug}
                    className={`dl-card ${isFeat ? "dl-card--feat" : ""}`}
                  >
                    <Link
                      className="dl-card__media block"
                      href={`/tham-quan/${lm.slug}`}
                      style={{ ["--tint" as string]: meta.tint }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={lm.coverImage} alt={lm.name} loading="lazy" />
                      <span className="dl-card__no">0{idx + 1}</span>
                      <span className="dl-card__cat">{meta.catLabel}</span>
                      <div className="dl-card__over">
                        <h3>{lm.name}</h3>
                        <span className="dl-card__area">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                            <circle cx="12" cy="9.5" r="2.5" />
                          </svg>
                          {lm.district}
                        </span>
                      </div>
                    </Link>

                    <div className="dl-card__body">
                      {isFeat && (
                        <span className="dl-card__lead">Điểm đến số 1</span>
                      )}
                      <p>{lm.tagline}</p>

                      <dl className="dl-card__meta">
                        <div>
                          <dt>Khoảng cách</dt>
                          <dd>{meta.dist}</dd>
                        </div>
                        <div>
                          <dt>Đẹp nhất</dt>
                          <dd>{meta.bestTime}</dd>
                        </div>
                      </dl>

                      {isFeat && (
                        <div className="dl-card__tip">
                          <b aria-hidden="true">Mẹo</b>
                          <span>{meta.tip}</span>
                        </div>
                      )}

                      <div className="dl-card__foot">
                        <ul>
                          {(lm.amenities || []).slice(0, 2).map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                        <button
                          className="dl-add"
                          type="button"
                          aria-pressed={added}
                          onClick={() => toggleItinerary(lm.slug)}
                        >
                          <span className="dl-add__plus" aria-hidden="true">
                            {added ? "✓" : "+"}
                          </span>
                          <span className="dl-add__txt">
                            {added ? "Đã thêm" : "Thêm vào lịch trình"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 10. FD (ĐẶC SẢN RADIAL PLATE WHEEL) ==================== */}
      <section
        className="fd"
        aria-roledescription="carousel"
        aria-label="Đặc sản Bình Thuận"
      >
        <div className="fd__grid" aria-hidden="true" />
        <svg
          className="fd__arcs"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M420 120 C 250 220, 160 400, 120 720" />
          <path d="M1020 120 C 1190 220, 1280 400, 1320 720" />
        </svg>

        <div className="fd__head">
          <span className="fd__pill">Đặc sản phải thử</span>
          <h2 className="fd__title" aria-live="polite">
            <span className="fd__swap">{currentFood.name}</span>
          </h2>
          <p className="fd__sub">
            <span className="fd__swap">{currentFood.sub}</span> ·{" "}
            <b className="fd__swap">{currentFood.area}</b>
          </p>
          <a className="fd__cta" href="#an-gi-o-dau">
            Xem quán ngon <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="fd__chips" aria-label="Thành phần">
          {currentFood.chips.map((ch, idx) => {
            const posClasses = [
              "fd-chip--l1",
              "fd-chip--l2",
              "fd-chip--l3",
              "fd-chip--r1",
              "fd-chip--r2",
              "fd-chip--r3",
            ];
            return (
              <li
                key={`${foodIdx}-${ch.label}`}
                className={`fd-chip ${posClasses[idx]} is-in`}
              >
                <span
                  className="fd-chip__dot"
                  style={{ ["--c" as string]: ch.color }}
                />
                <span className="fd-chip__txt">{ch.label}</span>
              </li>
            );
          })}
        </ul>

        <div className="fd__stage">
          <div
            className="fd__wheel"
            style={{ transform: `rotate(-${foodIdx * 90}deg)` }}
          >
            {SPECIALTIES.map((sp, i) => (
              <div
                key={sp.name}
                className="fd-plate"
                style={{
                  ["--a" as string]: `${i * 90}deg`,
                  ["--tint" as string]: sp.tint,
                }}
              >
                <div className="fd-plate__inner">
                  <span className="fd-plate__ph">{sp.name}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={sp.image} alt={sp.name} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          className="fd__arrow fd__arrow--prev"
          type="button"
          aria-label="Món trước"
          onClick={() =>
            setFoodIdx(
              (prev) => (prev - 1 + SPECIALTIES.length) % SPECIALTIES.length
            )
          }
        >
          ←
        </button>
        <button
          className="fd__arrow fd__arrow--next"
          type="button"
          aria-label="Món sau"
          onClick={() => setFoodIdx((prev) => (prev + 1) % SPECIALTIES.length)}
        >
          →
        </button>

        <nav className="fd__nav" aria-label="Chọn món">
          <ol>
            {SPECIALTIES.map((sp, i) => (
              <li key={sp.name}>
                <button
                  type="button"
                  aria-current={i === foodIdx}
                  onClick={() => setFoodIdx(i)}
                >
                  <span>{sp.name}</span>
                  <i />
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* ==================== 11. FL (ĂN GÌ Ở ĐÂU TABLE) ==================== */}
      <section className="fl" aria-labelledby="fl-title" id="an-gi-o-dau">
        <div className="fl__wrap">
          <div className="fl__head">
            <h2 id="fl-title">
              Ăn <span className="is-swap">{currentFood.name}</span>{" "}
              <span className="fl__q">ở đâu ngon?</span>
            </h2>
            <div className="fl__tabs" role="tablist" aria-label="Chọn món">
              {SPECIALTIES.map((sp, i) => (
                <button
                  key={sp.name}
                  type="button"
                  role="tab"
                  aria-selected={i === foodIdx}
                  onClick={() => setFoodIdx(i)}
                >
                  {sp.tab}
                </button>
              ))}
            </div>
          </div>

          <div className="fl__cols" aria-hidden="true">
            <span>#</span>
            <span />
            <span>Quán</span>
            <span>Điểm nổi bật</span>
            <span>Giá</span>
            <span>Đánh giá</span>
            <span>Giờ mở</span>
            <span />
          </div>

          <ol className="fl__list">
            {foodRows.map((food, idx) => (
              <li
                key={food.slug}
                className="fl-row is-in"
                style={{ ["--tint" as string]: "#4A2A1A" }}
              >
                <span className="fl-row__no">0{idx + 1}</span>
                <Link
                  className="fl-row__img"
                  href={`/an-uong/${food.slug}`}
                  tabIndex={-1}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={food.coverImage} alt={food.name} loading="lazy" />
                </Link>
                <span className="fl-row__main">
                  <Link className="fl-row__name" href={`/an-uong/${food.slug}`}>
                    <b>{food.name}</b>
                  </Link>
                  <small>
                    {food.specialty || "Đặc sản"} · {food.district}
                  </small>
                </span>
                <span className="fl-row__tags">
                  {(food.amenities || []).slice(0, 2).map((tag) => (
                    <i key={tag}>{tag}</i>
                  ))}
                </span>
                <span className="fl-row__price">{food.priceRange}</span>
                <span className="fl-row__rate">
                  <b>★ {food.rating.toFixed(1)}</b>
                  <small>{food.reviewCount} đánh giá</small>
                </span>
                <span className="fl-row__hours">{food.hours}</span>
                <Link className="fl-row__go" href={`/an-uong/${food.slug}`}>
                  Xem →
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ==================== 12. HOTELS FANNED CARDS (7 CARDS, SCROLL-SCRUBBED) ==================== */}
      <section
        className="overflow-hidden bg-[#F5F5F3] py-14 sm:py-28"
        aria-labelledby="ht"
      >
        <div className="wrap flex flex-col items-center text-center">
          <h2
            id="ht"
            className="text-[clamp(40px,5vw,84px)] leading-none font-bold tracking-tight max-sm:text-[34px] max-sm:leading-[1.18]"
          >
            Nơi nghỉ chân
            <br />
            xứng tầm chuyến đi.
          </h2>

          <div
            ref={fanStageRef}
            className="relative my-14 w-full max-sm:mt-6 max-sm:mb-6"
          >
            <span
              className="fan-tag fan-tag-anim absolute top-0 left-[calc(50%-30vw)] z-20 rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg max-sm:hidden"
              style={{
                opacity: Math.max(0, (fanProgress - 0.15) / 0.85),
                transform: `translateY(${(1 - fanProgress) * 28}px) scale(${0.8 + 0.2 * fanProgress})`,
              }}
            >
              Resort bãi biển riêng
            </span>
            <span
              className="fan-tag fan-tag-anim absolute top-6 right-[calc(50%-30vw)] z-20 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg max-sm:hidden"
              style={{
                animationDelay: "1.2s",
                opacity: Math.max(0, (fanProgress - 0.15) / 0.85),
                transform: `translateY(${(1 - fanProgress) * 34}px) scale(${0.8 + 0.2 * fanProgress})`,
              }}
            >
              Có hồ bơi vô cực
            </span>

            <div className="relative h-[calc(clamp(150px,13vw,240px)*2.05+40px)] w-full max-sm:-mx-[5vw] max-sm:flex max-sm:h-auto max-sm:w-screen max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-[5vw] max-sm:pt-2 max-sm:pb-8 max-sm:[scrollbar-width:none]">
              {data.hotels.slice(0, 7).map((hotel, idx) => {
                const fan = FAN_TRANSFORMS[idx % FAN_TRANSFORMS.length];
                const curX = Math.round(fan.x * fanProgress);
                const curY = Math.round(24 * (1 - fanProgress) + fan.y * fanProgress);
                const curR = (fan.r * fanProgress).toFixed(2);
                const curScale = (0.92 + 0.08 * fanProgress).toFixed(3);
                return (
                  <Link
                    key={hotel.slug}
                    href={`/khach-san/${hotel.slug}`}
                    className="fan-card group absolute top-[10%] left-1/2 -ml-[calc(clamp(150px,13vw,240px)/2)] aspect-[3/4] w-[clamp(150px,13vw,240px)] origin-bottom overflow-hidden rounded-xl text-left text-white shadow-2xl max-sm:relative max-sm:top-auto max-sm:left-auto max-sm:ml-0 max-sm:w-[68%] max-sm:flex-none max-sm:snap-start max-sm:shadow-lg"
                    style={{
                      background: "#2E3A4A",
                      zIndex: fan.z,
                      ["--fx" as string]: `${curX}px`,
                      ["--fy" as string]: `${curY}px`,
                      transform: `translateX(${curX}px) translateY(${curY}px) rotate(${curR}deg) scale(${curScale})`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hotel.coverImage}
                      alt={hotel.name}
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/75" />
                    <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11.5px] font-bold text-ink">
                      {hotel.district}
                    </span>
                    <span className="absolute inset-x-3.5 bottom-3.5">
                      <b className="block text-[clamp(14px,1.1vw,18px)] leading-tight">
                        {hotel.name}
                      </b>
                      <small className="text-xs text-white/80">
                        <b className="text-gold-soft">
                          ★ {hotel.rating.toFixed(1)}
                        </b>{" "}
                        · {hotel.priceRange}
                      </small>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <Link
            href="/khach-san"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-white transition hover:bg-rice"
          >
            <span>Xem tất cả khách sạn &amp; resort</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
