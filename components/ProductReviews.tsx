"use client"

import { useState } from "react"
import { Star, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/hooks/use-toast"

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: Date
  helpful: number
  notHelpful: number
}

const mockReviews: Review[] = [
  {
    id: "1",
    userId: "1",
    userName: "Nguyễn Văn A",
    rating: 5,
    comment: "Sản phẩm rất tốt, chất lượng như mô tả. Giao hàng nhanh, đóng gói cẩn thận.",
    createdAt: new Date("2024-01-15"),
    helpful: 12,
    notHelpful: 1,
  },
  {
    id: "2",
    userId: "2",
    userName: "Trần Thị B",
    rating: 4,
    comment: "Sản phẩm ổn, giá cả hợp lý. Có một số chi tiết nhỏ cần cải thiện.",
    createdAt: new Date("2024-01-10"),
    helpful: 8,
    notHelpful: 2,
  },
]

export default function ProductReviews({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>(mockReviews)
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" })
  const [showReviewForm, setShowReviewForm] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  const handleSubmitReview = () => {
    if (!user) {
      toast({
        title: "Vui lòng đăng nhập",
        description: "Bạn cần đăng nhập để viết đánh giá.",
        variant: "destructive",
      })
      return
    }

    if (!newReview.comment.trim()) {
      toast({
        title: "Vui lòng nhập nội dung đánh giá",
        variant: "destructive",
      })
      return
    }

    const review: Review = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      rating: newReview.rating,
      comment: newReview.comment,
      createdAt: new Date(),
      helpful: 0,
      notHelpful: 0,
    }

    setReviews([review, ...reviews])
    setNewReview({ rating: 5, comment: "" })
    setShowReviewForm(false)

    toast({
      title: "Đánh giá đã được gửi",
      description: "Cảm ơn bạn đã đánh giá sản phẩm!",
    })
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date)
  }

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => reviews.filter((review) => review.rating === rating).length)

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Đánh giá sản phẩm</h2>

      {/* Rating Summary */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-500 mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < Math.floor(averageRating) ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-gray-600">{reviews.length} đánh giá</p>
          </div>

          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating, index) => (
              <div key={rating} className="flex items-center space-x-2">
                <span className="text-sm w-8">{rating} ⭐</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{
                      width: `${reviews.length > 0 ? (ratingCounts[index] / reviews.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-8">{ratingCounts[index]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Write Review */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {!showReviewForm ? (
          <Button onClick={() => setShowReviewForm(true)}>Viết đánh giá</Button>
        ) : (
          <div className="space-y-4">
            <h3 className="font-semibold">Viết đánh giá của bạn</h3>

            <div>
              <label className="block text-sm font-medium mb-2">Đánh giá:</label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setNewReview({ ...newReview, rating })}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        rating <= newReview.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Nội dung:</label>
              <Textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                rows={4}
              />
            </div>

            <div className="flex space-x-2">
              <Button onClick={handleSubmitReview}>Gửi đánh giá</Button>
              <Button variant="outline" onClick={() => setShowReviewForm(false)}>
                Hủy
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold">{review.userName}</h4>
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">{formatDate(review.createdAt)}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{review.comment}</p>

            <div className="flex items-center space-x-4 text-sm">
              <button className="flex items-center space-x-1 text-gray-600 hover:text-green-600">
                <ThumbsUp className="h-4 w-4" />
                <span>Hữu ích ({review.helpful})</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-600 hover:text-red-600">
                <ThumbsDown className="h-4 w-4" />
                <span>Không hữu ích ({review.notHelpful})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
