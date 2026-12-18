"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { useEffect, useState } from "react";

const MARQUEE_ITEMS = [
  "Lẩu thả Mũi Né",
  "Bánh căn Phan Thiết",
  "Răng mực nướng",
  "Bánh quai vạc",
  "Đồi cát Bàu Trắng",
  "Đảo Phú Quý",
  "Hải đăng Kê Gà",
  "Tháp Chăm Poshanu",
];

export default function Footer() {
  const [clock, setClock] = useState("--:--");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Ho_Chi_Minh",
      }).format(new Date());
      setClock(formatted);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="ft pb-20 md:pb-0">
      <div className="ft__marq">
        <div className="ft__marq-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap ft__body">
        <div className="ft__brand">
          <Link href="/" className="ft__logo">
            <span className="flex size-[52px] items-center justify-center rounded-full bg-white text-[#166534]">
              <Compass className="h-7 w-7" />
            </span>
            <span className="ft__logo-txt">
              <b>BÌNH THUẬN VIVU</b>
              <small>ĂN NGON - Ở ĐẸP - ĐI VUI</small>
            </span>
          </Link>
          <p className="ft__blurb">
            Bình Thuận — xứ sở biển xanh, cát trắng, đồi cát Bàu Trắng, đảo Phú Quý và
            những hàng quán đậm vị miền biển. Bình Thuận Vivu chọn lọc quán ăn, cà phê,
            chỗ nghỉ và điểm đến do người địa phương kiểm chứng, không xếp hạng theo tiền
            quảng cáo.
          </p>
        </div>

        <div className="ft__cols">
          <div>
            <h3>Khám phá</h3>
            <ul>
              <li><Link href="/an-uong">Ăn uống</Link></li>
              <li><Link href="/ca-phe">Cà phê</Link></li>
              <li><Link href="/khach-san">Khách sạn</Link></li>
              <li><Link href="/phong-tap">Phòng tập</Link></li>
              <li><Link href="/tham-quan">Danh lam</Link></li>
              <li><Link href="/tin-tuc">Tin tức</Link></li>
            </ul>
          </div>
          <div>
            <h3>Đối tác</h3>
            <ul>
              <li><Link href="/dang-dia-diem">Đăng địa điểm</Link></li>
              <li><Link href="/xep-hang">Cách xếp hạng</Link></li>
              <li><Link href="/ban-do">Bản đồ</Link></li>
            </ul>
          </div>
          <div>
            <h3>Khu vực</h3>
            <ul>
              <li><Link href="/an-uong?district=TP.%20Phan%20Thi%E1%BA%BFt">TP. Phan Thiết</Link></li>
              <li><Link href="/an-uong?district=M%C5%A9i%20N%C3%A9">Mũi Né</Link></li>
              <li><Link href="/tham-quan?district=%C4%90%E1%BA%A3o%20Ph%C3%BA%20Qu%C3%BD">Đảo Phú Quý</Link></li>
              <li><Link href="/tham-quan?district=H%C3%A0m%20Thu%E1%BA%ADn%20Nam">Kê Gà</Link></li>
            </ul>
          </div>
          <div>
            <h3>Liên hệ</h3>
            <ul>
              <li>TP. Phan Thiết, Tỉnh Bình Thuận</li>
              <li>Hotline: 0252 3888 686</li>
              <li>Email: lienhe@binhthuanvivu.vn</li>
              <li className="mt-2 font-mono text-[#f2c77e]">
                Bình Thuận lúc này {clock}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wrap ft__bot">
        <p>© 2026 Bình Thuận Vivu · Next.js + Golang + MongoDB</p>
        <div className="flex gap-5">
          <Link href="/xep-hang">Bảng xếp hạng</Link>
          <Link href="/ban-do">Bản đồ</Link>
          <Link href="/dang-dia-diem">Đăng địa điểm</Link>
        </div>
      </div>
    </footer>
  );
}
