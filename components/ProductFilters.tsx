"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

const categories = [
  { id: "electronics", name: "Điện tử" },
  { id: "fashion", name: "Thời trang" },
  { id: "home", name: "Gia dụng" },
  { id: "books", name: "Sách" },
  { id: "gaming", name: "Game" },
  { id: "health", name: "Sức khỏe" },
]

const brands = ["Apple", "Samsung", "Sony", "Nike", "Adidas", "Uniqlo", "Zara", "H&M"]

export default function ProductFilters({ searchParams }: { searchParams: any }) {
  const router = useRouter()
  const currentSearchParams = useSearchParams()
  const [priceRange, setPriceRange] = useState([0, 10000000])

  const updateFilters = (key: string, value: string | null) => {
    const params = new URLSearchParams(currentSearchParams.toString())

    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }

    router.push(`/products?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push("/products")
  }

  return (
    <div className="space-y-6 bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Bộ lọc</h3>
        <Button variant="outline" size="sm" onClick={clearFilters}>
          Xóa bộ lọc
        </Button>
      </div>

      {/* Category Filter */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Danh mục</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.id}
                checked={searchParams.category === category.id}
                onCheckedChange={(checked) => updateFilters("category", checked ? category.id : null)}
              />
              <Label htmlFor={category.id} className="text-sm">
                {category.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Khoảng giá</Label>
        <div className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={10000000} step={100000} className="w-full" />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{priceRange[0].toLocaleString("vi-VN")}đ</span>
            <span>{priceRange[1].toLocaleString("vi-VN")}đ</span>
          </div>
          <div className="flex space-x-2">
            <Input
              type="number"
              placeholder="Từ"
              value={priceRange[0]}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
            />
            <Input
              type="number"
              placeholder="Đến"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            />
          </div>
          <Button
            onClick={() => {
              updateFilters("minPrice", priceRange[0].toString())
              updateFilters("maxPrice", priceRange[1].toString())
            }}
            className="w-full"
            size="sm"
          >
            Áp dụng
          </Button>
        </div>
      </div>

      {/* Brand Filter */}
      <div>
        <Label className="text-sm font-medium mb-3 block">Thương hiệu</Label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={brand}
                checked={searchParams.brand === brand}
                onCheckedChange={(checked) => updateFilters("brand", checked ? brand : null)}
              />
              <Label htmlFor={brand} className="text-sm">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
