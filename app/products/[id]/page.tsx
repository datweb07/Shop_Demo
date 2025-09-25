import { notFound } from "next/navigation"
import ProductDetail from "@/components/ProductDetail"
import ProductReviews from "@/components/ProductReviews"
import RelatedProducts from "@/components/RelatedProducts"
import { getProductById } from "@/lib/products"

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProductById(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetail product={product} />
      <div className="mt-12">
        <ProductReviews productId={product.id} />
      </div>
      <div className="mt-12">
        <RelatedProducts categoryId={product.category} currentProductId={product.id} />
      </div>
    </div>
  )
}
