import ProductCard from "@/components/ProductCard"
import { getProducts } from "@/lib/products"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function ProductGrid({ searchParams }: { searchParams: any }) {
  const products = await getProducts(searchParams)

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-semibold mb-4">Không tìm thấy sản phẩm nào</h3>
        <p className="text-gray-600 mb-6">Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        <Button asChild>
          <Link href="/products">Xem tất cả sản phẩm</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center">
        <div className="flex space-x-2">
          <Button variant="outline" disabled>
            Trước
          </Button>
          <Button variant="outline" className="bg-blue-600 text-white">
            1
          </Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Sau</Button>
        </div>
      </div>
    </div>
  )
}
