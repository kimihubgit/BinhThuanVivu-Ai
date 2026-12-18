"use client";

import { useState } from "react";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { postReview } from "@/lib/api";
import { Review } from "@/lib/types";

interface ReviewSectionProps {
  slug: string;
  initialReviews: Review[];
  initialRating: number;
  initialCount: number;
}

export default function ReviewSection({
  slug,
  initialReviews,
  initialRating,
  initialCount,
}: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [avgRating, setAvgRating] = useState(initialRating);
  const [count, setCount] = useState(initialCount);

  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await postReview(slug, {
        author: author.trim(),
        role: role.trim() || "Du khách",
        rating,
        comment: comment.trim(),
      });
      setReviews((prev) => [res.review, ...prev]);
      setAvgRating(res.rating);
      setCount(res.reviewCount);
      setAuthor("");
      setRole("");
      setRating(5);
      setComment("");
      setFeedback("Cảm ơn bạn đã gửi đánh giá thực tế!");
    } catch {
      setFeedback("Không thể gửi đánh giá lúc này, vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-[#e4e9e5] bg-white p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#e4e9e5] pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0f1a14]">
            Đánh giá từ cộng đồng ({count})
          </h2>
          <p className="mt-1 text-sm text-[#5f6d64]">
            Chia sẻ trải nghiệm thực tế của bạn để giúp du khách khác chọn đúng chỗ.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-[#eaf2ec] px-4 py-2.5">
          <Star className="h-5 w-5 fill-[#f2b33d] text-[#f2b33d]" />
          <span className="text-xl font-extrabold text-[#0f1a14]">
            {avgRating.toFixed(1)}
          </span>
          <span className="text-xs text-[#5f6d64]">/ 5.0</span>
        </div>
      </div>

      {/* Add review form */}
      <form onSubmit={handleSubmit} className="mt-6 rounded-2xl bg-[#f4f6f4] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-bold text-[#0f1a14]">
            Viết đánh giá của bạn
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="p-0.5"
                aria-label={`${star} sao`}
              >
                <Star
                  className={`h-5 w-5 ${
                    star <= rating
                      ? "fill-[#f2b33d] text-[#f2b33d]"
                      : "text-[#5f6d64]/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Tên của bạn *"
            className="rounded-xl border border-[#e4e9e5] bg-white px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Vai trò (VD: Người Phan Thiết, Du khách...)"
            className="rounded-xl border border-[#e4e9e5] bg-white px-4 py-2.5 text-sm focus:border-[#166534] focus:outline-none"
          />
        </div>

        <textarea
          required
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Món nào ngon nhất? Không gian, giá cả và phục vụ ra sao? *"
          className="mt-3 w-full rounded-xl border border-[#e4e9e5] bg-white px-4 py-3 text-sm focus:border-[#166534] focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          {feedback ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
              <CheckCircle2 className="h-4 w-4" />
              {feedback}
            </span>
          ) : (
            <span className="text-xs text-[#5f6d64]">
              Đánh giá được lưu trực tiếp vào cơ sở dữ liệu MongoDB.
            </span>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-[#166534] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#0f4f28] disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{submitting ? "Đang gửi..." : "Gửi đánh giá"}</span>
          </button>
        </div>
      </form>

      {/* Review List */}
      <div className="mt-6 space-y-4">
        {reviews.length === 0 ? (
          <p className="text-sm text-[#5f6d64]">
            Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ trải nghiệm!
          </p>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-[#e4e9e5] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-[#0f1a14]">
                    {rev.author}
                  </span>
                  <span className="ml-2 text-xs text-[#5f6d64]">
                    · {rev.role}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 text-[#f2b33d]">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0f1a14]/90">
                {rev.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
