"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, MapPin, Newspaper, Plus } from "lucide-react";

const DOCK_ITEMS = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/xep-hang", label: "Xếp hạng", icon: Trophy },
  { href: "/ban-do", label: "Bản đồ", icon: MapPin },
  { href: "/tin-tuc", label: "Tin tức", icon: Newspaper },
];

export default function MobileDock() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e4e9e5] bg-white/95 px-2 py-2 backdrop-blur-md md:hidden"
      aria-label="Điều hướng di động"
    >
      <div className="mx-auto flex max-w-md items-center justify-around">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-[11px] font-semibold ${
                active ? "text-[#166534]" : "text-[#5f6d64]"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <Link
          href="/dang-dia-diem"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#166534] text-white shadow-md"
          aria-label="Đăng địa điểm"
        >
          <Plus className="h-5 w-5" />
        </Link>
      </div>
    </nav>
  );
}
