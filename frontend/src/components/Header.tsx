"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Utensils,
  Coffee,
  BedDouble,
  Dumbbell,
  Landmark,
  MapPin,
  Newspaper,
  Plus,
  Compass,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/an-uong", label: "Ăn uống", icon: Utensils },
  { href: "/ca-phe", label: "Cà phê", icon: Coffee },
  { href: "/khach-san", label: "Khách sạn", icon: BedDouble },
  { href: "/phong-tap", label: "Phòng tập", icon: Dumbbell },
  { href: "/tham-quan", label: "Danh lam", icon: Landmark },
  { href: "/ban-do", label: "Bản đồ", icon: MapPin },
  { href: "/tin-tuc", label: "Tin tức", icon: Newspaper },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isTransparent =
    pathname === "/" ||
    ["/an-uong", "/ca-phe", "/khach-san", "/phong-tap", "/tham-quan"].includes(
      pathname
    );

  return (
    <header
      className={
        isTransparent
          ? "absolute inset-x-0 top-0 z-30"
          : "relative z-30 border-b border-white/10 bg-[#07120d]"
      }
    >
      <div className="wrap flex items-center gap-6 py-5">
        <Link
          href="/"
          className="flex flex-none items-center gap-2.5"
          aria-label="Bình Thuận Vivu — trang chủ"
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-white p-0.5 text-[#166534] shadow">
            <Compass className="h-6 w-6" />
          </span>
          <span className="min-w-0 leading-tight text-white">
            <b className="block text-[17px] font-extrabold tracking-[.08em]">
              BÌNH THUẬN VIVU
            </b>
            <small className="mt-0.5 block text-[9px] font-semibold tracking-[.12em] text-[#f2c77e] uppercase">
              ĂN NGON - Ở ĐẸP - ĐI VUI
            </small>
          </span>
        </Link>

        <nav
          className="hidden flex-1 justify-center gap-1 lg:flex"
          aria-label="Danh mục"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[15px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-white/15 text-[#f2c77e]"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex flex-none items-center gap-2">
          <Link
            href="/dang-dia-diem"
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#0f1a14] shadow-sm transition hover:bg-[#f2c77e] sm:inline-flex"
          >
            <Plus className="h-4 w-4" />
            <span>Đăng địa điểm</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
            aria-label="Mở menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#07120d]/95 px-5 py-4 backdrop-blur-md lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-white/8 px-3.5 py-2.5 text-sm font-medium text-white"
                >
                  <Icon className="h-4 w-4 text-[#f2c77e]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
