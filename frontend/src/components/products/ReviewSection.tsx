import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useProductReviews, useCreateReview, useDeleteReview } from '../../hooks/useProducts'
import { useAuth } from '../../contexts/AuthContext'
import StarRating from '../ui/StarRating'

const reviewSchema = z.object({
  rating: z.number().min(1, '请选择评分').max(5),
  title: z.string().optional(),
  content: z.string().min(10, '评论至少10个字').optional().or(z.literal('')),
})
type ReviewFormData = z.infer<typeof reviewSchema>

function ReviewItem({ review, onDelete, canDelete }: {
  review: import('../../types').ProductReview
  onDelete?: () => void
  canDelete?: boolean
}) {
  const initial = review.user_email?.[0]?.toUpperCase() ?? '?'
  const maskedEmail = review.user_email?.replace(/(.{2}).+(@.+)/, '$1***$2') ?? '匿名用户'
  const date = new Date(review.created_at).toLocaleDateString('zh-CN')

  return (
    <div className="rounded-lg bg-surface-container-lowest p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-sm font-bold text-on-surface">
            {initial}
          </div>
          <div>
            <p className="text-sm font-semibold text-on-surface">{maskedEmail}</p>
            <p className="text-xs text-on-surface-variant">{date}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StarRating value={review.rating} size="sm" />
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="text-xs text-error hover:underline"
            >
              删除
            </button>
          )}
        </div>
      </div>
      {review.title && (
        <p className="mt-2 text-sm font-semibold text-on-surface">{review.title}</p>
      )}
      {review.content && (
        <p className="mt-1 text-sm text-on-surface-variant leading-relaxed">{review.content}</p>
      )}
    </div>
  )
}

export default function ReviewSection({ productId }: { productId: number | string }) {
  const { user } = useAuth()
  const { data: reviews = [], isLoading } = useProductReviews(productId)
  const createReview = useCreateReview(productId)
  const deleteReview = useDeleteReview(productId)
  const [formRating, setFormRating] = useState(0)
  const [showForm, setShowForm] = useState(false)

  const avgRating =
    reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 0 },
  })

  const onSubmit = async (data: ReviewFormData) => {
    if (formRating === 0) return
    await createReview.mutateAsync({ ...data, rating: formRating })
    reset()
    setFormRating(0)
    setShowForm(false)
  }

  return (
    <section className="space-y-5">
      {/* Summary */}
      <div className="flex items-center gap-4 rounded-lg bg-surface-container-low p-5">
        <div className="text-center">
          <p className="text-4xl font-extrabold font-headline text-on-surface">
            {avgRating.toFixed(1)}
          </p>
          <StarRating value={avgRating} size="sm" showNumber={false} />
          <p className="mt-0.5 text-xs text-on-surface-variant">{reviews.length} 条评价</p>
        </div>
        <div className="flex-1 space-y-1.5">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length
            const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0
            return (
              <div key={star} className="flex items-center gap-2">
                <span className="w-2 text-xs text-on-surface-variant">{star}</span>
                <div className="flex-1 overflow-hidden rounded-full bg-surface-container-high h-1.5">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Write review button */}
      {user && !showForm && (
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="w-full rounded-full bg-gradient-to-br from-amber-400 to-amber-500 py-3 text-sm font-bold text-white shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
        >
          ✏️ 写评论
        </button>
      )}

      {/* Review form */}
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg bg-surface-container-lowest p-5 shadow-sm space-y-4">
          <h4 className="font-bold text-on-surface font-headline">写评论</h4>
          <div className="space-y-1">
            <label className="text-xs font-medium text-on-surface-variant">评分 *</label>
            <StarRating value={formRating} onChange={setFormRating} size="lg" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-on-surface-variant">标题（选填）</label>
            <input
              {...register('title')}
              placeholder="一句话概括"
              className="w-full rounded-lg bg-surface-container-highest px-3 py-2 text-sm text-on-surface placeholder-on-surface-variant/50 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-on-surface-variant">评论内容（选填，至少10字）</label>
            <textarea
              {...register('content')}
              rows={4}
              placeholder="分享你的使用体验..."
              className="w-full rounded-lg bg-surface-container-highest px-3 py-2 text-sm text-on-surface placeholder-on-surface-variant/50 outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            {errors.content && (
              <p className="text-xs text-error">{errors.content.message}</p>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 rounded-full bg-surface-container-high py-2.5 text-sm font-semibold text-on-surface-variant"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={createReview.isPending || formRating === 0}
              className="flex-1 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 py-2.5 text-sm font-bold text-white disabled:opacity-50"
            >
              {createReview.isPending ? '提交中…' : '提交'}
            </button>
          </div>
        </form>
      )}

      {/* Reviews list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-lg bg-surface-container animate-pulse" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="py-8 text-center text-on-surface-variant text-sm">暂无评价，来第一个评价吧！</p>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <ReviewItem
              key={r.id}
              review={r}
              canDelete={user?.id === r.user_id}
              onDelete={() => deleteReview.mutate(r.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
