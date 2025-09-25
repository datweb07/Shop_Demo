import Link from "next/link"
import { Smartphone, Shirt, Home, Book, Gamepad2, Heart } from "lucide-react"

const categories = [
  {
    id: "electronics",
    name: "Điện tử",
    icon: Smartphone,
    color: "bg-blue-100 text-blue-600",
    href: "/products?category=electronics",
  },
  {
    id: "fashion",
    name: "Thời trang",
    icon: Shirt,
    color: "bg-pink-100 text-pink-600",
    href: "/products?category=fashion",
  },
  {
    id: "home",
    name: "Gia dụng",
    icon: Home,
    color: "bg-green-100 text-green-600",
    href: "/products?category=home",
  },
  {
    id: "books",
    name: "Sách",
    icon: Book,
    color: "bg-yellow-100 text-yellow-600",
    href: "/products?category=books",
  },
  {
    id: "gaming",
    name: "Game",
    icon: Gamepad2,
    color: "bg-purple-100 text-purple-600",
    href: "/products?category=gaming",
  },
  {
    id: "health",
    name: "Sức khỏe",
    icon: Heart,
    color: "bg-red-100 text-red-600",
    href: "/products?category=health",
  },
]

export default function CategorySection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Danh mục sản phẩm</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link
                key={category.id}
                href={category.href}
                className="group text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${category.color} group-hover:scale-110 transition-transform`}
                >
                  <IconComponent className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-blue-600">{category.name}</h3>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
