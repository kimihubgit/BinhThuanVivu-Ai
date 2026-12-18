import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock } from "lucide-react";
import { getArticleDetail } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let article;
  try {
    const res = await getArticleDetail(slug);
    article = res.article;
  } catch {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white pb-20">
      <div className="bg-[#07120d] py-12 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/tin-tuc"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f2c77e] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Quay lại Tin tức</span>
          </Link>
          <div className="mt-5 flex items-center gap-3 text-xs font-semibold text-[#f2c77e]">
            <span>{article.category}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-sm text-white/75">Bởi {article.author}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <div className="aspect-[16/9] overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mt-8 text-lg font-semibold leading-relaxed text-[#0f1a14]">
          {article.excerpt}
        </p>

        <div className="mt-6 space-y-5 text-base leading-relaxed text-[#0f1a14]/85">
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
