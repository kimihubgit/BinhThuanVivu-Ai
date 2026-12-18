import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { getArticles } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const { articles } = await getArticles();

  return (
    <div className="min-h-screen bg-[#f4f6f4] pb-16">
      <section className="bg-[#07120d] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-[0.14em] text-[#f2c77e] uppercase">
            Cẩm nang &amp; Tin tức
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Chuyện ăn chơi Bình Thuận
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Lịch trình tự túc, kinh nghiệm đi đảo Phú Quý và góc nhìn chân thực từ người bản địa Phan Thiết.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((art) => (
            <Link
              key={art.slug}
              href={`/tin-tuc/${art.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#e4e9e5] bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={art.coverImage}
                  alt={art.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs font-semibold text-[#166534]">
                  <span className="rounded-full bg-[#eaf2ec] px-3 py-1">
                    {art.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#5f6d64]">
                    <Clock className="h-3.5 w-3.5" />
                    {art.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-snug text-[#0f1a14] group-hover:text-[#166534]">
                  {art.title}
                </h2>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5f6d64]">
                  {art.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-[#e4e9e5] pt-4 text-xs font-bold text-[#166534]">
                  <span>{art.author}</span>
                  <span className="inline-flex items-center gap-1">
                    Đọc tiếp <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
