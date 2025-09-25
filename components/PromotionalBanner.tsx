import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PromotionalBanner() {
  return (
    <section className="bg-gradient-to-r from-orange-400 to-red-500 text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">🔥 FLASH SALE - Giảm đến 50%</h2>
        <p className="text-xl mb-6">Chỉ còn 24 giờ! Hàng ngàn sản phẩm giảm giá sốc</p>
        <Button asChild size="lg" className="bg-white text-red-500 hover:bg-gray-100">
          <Link href="/products?sale=true">Mua ngay</Link>
        </Button>
      </div>
    </section>
  )
}
