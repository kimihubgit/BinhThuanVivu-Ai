"use client";

import { useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";
import { submitPlace } from "@/lib/api";
import { CATEGORY_LIST } from "@/lib/types";

export default function SubmitPlacePage() {
  const [form, setForm] = useState({
    name: "",
    category: "an-uong",
    district: "TP. Phan Thiết",
    address: "",
    phone: "",
    priceRange: "",
    hours: "",
    description: "",
    submitterName: "",
    submitterEmail: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(null);
    setError(null);
    try {
      const res = await submitPlace(form);
      setSuccess(res.message);
      setForm({
        name: "",
        category: "an-uong",
        district: "TP. Phan Thiết",
        address: "",
        phone: "",
        priceRange: "",
        hours: "",
        description: "",
        submitterName: "",
        submitterEmail: "",
      });
    } catch {
      setError("Không thể gửi địa điểm lúc này. Vui lòng kiểm tra kết nối backend Go.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f4] pb-16">
      <section className="bg-[#07120d] py-14 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f2c77e]/30 bg-[#f2c77e]/10 px-3.5 py-1 text-xs font-bold text-[#f2c77e]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ĐÓNG GÓP CỘNG ĐỒNG · MIỄN PHÍ 100%</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            Biết một chỗ ngon, đẹp mà chưa có ở đây?
          </h1>
          <p className="mt-3 text-sm text-white/75 sm:text-base">
            Điền thông tin bên dưới để đề xuất quán ăn, cà phê, khách sạn hoặc điểm đến mới tại Bình Thuận. Dữ liệu được lưu trực tiếp vào MongoDB để đội ngũ biên tập kiểm chứng.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-6 max-w-3xl px-4 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-[#e4e9e5] bg-white p-6 shadow-sm sm:p-8"
        >
          {success && (
            <div className="flex items-center gap-2.5 rounded-2xl bg-[#eaf2ec] p-4 text-sm font-bold text-[#166534]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>{success}</span>
            </div>
          )}
          {error && (
            <div className="rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Tên địa điểm *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="VD: Bánh canh chả cá Cô Tư"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Danh mục *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] bg-white px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              >
                {CATEGORY_LIST.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">Khu vực</label>
              <select
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] bg-white px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              >
                <option value="TP. Phan Thiết">TP. Phan Thiết</option>
                <option value="Mũi Né">Mũi Né</option>
                <option value="Đảo Phú Quý">Đảo Phú Quý</option>
                <option value="Hàm Thuận Nam">Hàm Thuận Nam (Kê Gà)</option>
                <option value="Bắc Bình">Bắc Bình (Bàu Trắng)</option>
                <option value="La Gi">Thị xã La Gi</option>
                <option value="Tuy Phong">Tuy Phong</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Địa chỉ cụ thể *
              </label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Số nhà, tên đường, phường/xã..."
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Số điện thoại
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="09xx xxx xxx"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Khoảng giá
              </label>
              <input
                type="text"
                value={form.priceRange}
                onChange={(e) => setForm({ ...form, priceRange: e.target.value })}
                placeholder="35.000đ – 80.000đ"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Giờ mở cửa
              </label>
              <input
                type="text"
                value={form.hours}
                onChange={(e) => setForm({ ...form, hours: e.target.value })}
                placeholder="07:00 – 22:00"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#0f1a14]">
              Điểm nổi bật / Lý do nên ghé
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Món nào ngon nhất, không gian ra sao, lưu ý khung giờ..."
              className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-3 text-sm focus:border-[#166534] focus:outline-none"
            />
          </div>

          <div className="grid gap-4 border-t border-[#e4e9e5] pt-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Tên người gửi
              </label>
              <input
                type="text"
                value={form.submitterName}
                onChange={(e) =>
                  setForm({ ...form, submitterName: e.target.value })
                }
                placeholder="Nguyễn Văn A"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#0f1a14]">
                Email liên hệ
              </label>
              <input
                type="email"
                value={form.submitterEmail}
                onChange={(e) =>
                  setForm({ ...form, submitterEmail: e.target.value })
                }
                placeholder="ban@email.com"
                className="mt-1.5 w-full rounded-xl border border-[#e4e9e5] px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#166534] py-3.5 text-sm font-bold text-white transition hover:bg-[#0f4f28] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? "Đang gửi đề xuất..." : "Gửi đề xuất địa điểm"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
