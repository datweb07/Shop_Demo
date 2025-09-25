import type { Product } from "./types"

// Mock data - In a real app, this would come from a database
const mockProducts: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro Max 256GB",
    description: "iPhone mới nhất với chip A17 Pro, camera 48MP và thiết kế titan cao cấp.",
    price: 34990000,
    originalPrice: 36990000,
    discount: 5,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    category: "electronics",
    brand: "Apple",
    rating: 4.8,
    reviewCount: 1250,
    stock: 50,
    featured: true,
    specifications: {
      "Màn hình": "6.7 inch Super Retina XDR",
      Chip: "A17 Pro",
      Camera: "48MP + 12MP + 12MP",
      Pin: "4441 mAh",
      "Hệ điều hành": "iOS 17",
    },
  },
  {
    id: "2",
    name: "Samsung Galaxy S24 Ultra",
    description: "Flagship Android với S Pen, camera zoom 100x và hiệu năng mạnh mẽ.",
    price: 31990000,
    originalPrice: 33990000,
    discount: 6,
    image: "/placeholder.svg?height=400&width=400",
    category: "electronics",
    brand: "Samsung",
    rating: 4.7,
    reviewCount: 890,
    stock: 30,
    featured: true,
    specifications: {
      "Màn hình": "6.8 inch Dynamic AMOLED 2X",
      Chip: "Snapdragon 8 Gen 3",
      Camera: "200MP + 50MP + 12MP + 10MP",
      Pin: "5000 mAh",
      "Hệ điều hành": "Android 14",
    },
  },
  {
    id: "3",
    name: "MacBook Air M3 13 inch",
    description: "Laptop siêu mỏng nhẹ với chip M3 mạnh mẽ, pin trâu và thiết kế đẹp.",
    price: 28990000,
    image: "/placeholder.svg?height=400&width=400",
    category: "electronics",
    brand: "Apple",
    rating: 4.9,
    reviewCount: 567,
    stock: 25,
    featured: true,
    specifications: {
      Chip: "Apple M3",
      RAM: "8GB",
      "Ổ cứng": "256GB SSD",
      "Màn hình": "13.6 inch Liquid Retina",
      Pin: "Lên đến 18 giờ",
    },
  },
  {
    id: "4",
    name: "Áo thun nam basic cotton",
    description: "Áo thun nam chất liệu cotton 100%, form regular fit, nhiều màu sắc.",
    price: 199000,
    originalPrice: 299000,
    discount: 33,
    image: "/placeholder.svg?height=400&width=400",
    category: "fashion",
    brand: "Uniqlo",
    rating: 4.5,
    reviewCount: 234,
    stock: 100,
    specifications: {
      "Chất liệu": "100% Cotton",
      Form: "Regular fit",
      "Màu sắc": "Đen, Trắng, Xám, Navy",
      Size: "S, M, L, XL, XXL",
    },
  },
  {
    id: "5",
    name: "Nồi cơm điện Panasonic 1.8L",
    description: "Nồi cơm điện cao cấp với công nghệ nấu 3D, lòng nồi chống dính.",
    price: 2490000,
    image: "/placeholder.svg?height=400&width=400",
    category: "home",
    brand: "Panasonic",
    rating: 4.6,
    reviewCount: 445,
    stock: 40,
    specifications: {
      "Dung tích": "1.8L (10 cốc)",
      "Công suất": "860W",
      "Chất liệu lòng nồi": "Nhôm phủ chống dính",
      "Tính năng": "Nấu cơm, hâm nóng, hẹn giờ",
      "Bảo hành": "12 tháng",
    },
  },
  {
    id: "6",
    name: 'Sách "Đắc Nhân Tâm"',
    description: "Cuốn sách kinh điển về nghệ thuật giao tiếp và ứng xử của Dale Carnegie.",
    price: 89000,
    originalPrice: 120000,
    discount: 26,
    image: "/placeholder.svg?height=400&width=400",
    category: "books",
    brand: "NXB Tổng Hợp",
    rating: 4.8,
    reviewCount: 1567,
    stock: 200,
    featured: true,
    specifications: {
      "Tác giả": "Dale Carnegie",
      "Nhà xuất bản": "NXB Tổng Hợp TP.HCM",
      "Số trang": "320",
      "Kích thước": "14.5 x 20.5 cm",
      "Năm xuất bản": "2023",
    },
  },
]

export async function getProducts(filters: any = {}): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  let filteredProducts = [...mockProducts]

  // Apply filters
  if (filters.category) {
    filteredProducts = filteredProducts.filter((p) => p.category === filters.category)
  }

  if (filters.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm),
    )
  }

  if (filters.brand) {
    filteredProducts = filteredProducts.filter((p) => p.brand === filters.brand)
  }

  if (filters.minPrice) {
    filteredProducts = filteredProducts.filter((p) => p.price >= Number.parseInt(filters.minPrice))
  }

  if (filters.maxPrice) {
    filteredProducts = filteredProducts.filter((p) => p.price <= Number.parseInt(filters.maxPrice))
  }

  if (filters.featured) {
    filteredProducts = filteredProducts.filter((p) => p.featured)
  }

  // Apply sorting
  if (filters.sort) {
    switch (filters.sort) {
      case "price-asc":
        filteredProducts.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filteredProducts.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filteredProducts.sort((a, b) => b.rating - a.rating)
        break
      case "popular":
        filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      default:
        // newest - default order
        break
    }
  }

  return filteredProducts
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return getProducts({ featured: true })
}

export async function getProductById(id: string): Promise<Product | null> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return mockProducts.find((p) => p.id === id) || null
}

export async function getRelatedProducts(categoryId: string, currentProductId: string): Promise<Product[]> {
  const products = await getProducts({ category: categoryId })
  return products.filter((p) => p.id !== currentProductId).slice(0, 4)
}
