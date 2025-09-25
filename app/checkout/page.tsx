"use client"

import { useState } from "react"
import { useCart } from "@/contexts/CartContext"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function CheckoutPage() {
  const { cartItems, total, clearCart } = useCart()
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("cod")
  const [shippingInfo, setShippingInfo] = useState({
    fullName: user?.name || "",
    phone: "",
    email: user?.email || "",
    address: "",
    city: "",
    district: "",
    ward: "",
    note: "",
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleInputChange = (field: string, value: string) => {
    setShippingInfo((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmitOrder = async () => {
    if (!user) {
      toast({
        title: "Vui lòng đăng nhập",
        description: "Bạn cần đăng nhập để đặt hàng.",
        variant: "destructive",
      })
      router.push("/login")
      return
    }

    if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.address) {
      toast({
        title: "Thông tin chưa đầy đủ",
        description: "Vui lòng điền đầy đủ thông tin giao hàng.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create order
      const order = {
        id: Date.now().toString(),
        userId: user.id,
        items: cartItems.map((item) => ({
          productId: item.id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        total,
        status: "pending",
        createdAt: new Date(),
        shippingAddress: shippingInfo,
        paymentMethod,
      }

      // Save order to localStorage (in real app, this would be saved to database)
      const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]")
      existingOrders.push(order)
      localStorage.setItem("orders", JSON.stringify(existingOrders))

      clearCart()

      toast({
        title: "Đặt hàng thành công!",
        description: "Cảm ơn bạn đã mua hàng. Chúng tôi sẽ liên hệ sớm nhất.",
      })

      router.push(`/orders/${order.id}`)
    } catch (error) {
      toast({
        title: "Có lỗi xảy ra",
        description: "Vui lòng thử lại sau.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0) {
    router.push("/cart")
    return null
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Thanh toán</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Shipping Information */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Thông tin giao hàng</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">Họ và tên *</Label>
                <Input
                  id="fullName"
                  value={shippingInfo.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  placeholder="Nhập họ và tên"
                />
              </div>
              <div>
                <Label htmlFor="phone">Số điện thoại *</Label>
                <Input
                  id="phone"
                  value={shippingInfo.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="Nhập số điện thoại"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={shippingInfo.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Nhập email"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Địa chỉ *</Label>
                <Input
                  id="address"
                  value={shippingInfo.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Số nhà, tên đường"
                />
              </div>
              <div>
                <Label htmlFor="city">Tỉnh/Thành phố</Label>
                <Input
                  id="city"
                  value={shippingInfo.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  placeholder="Chọn tỉnh/thành phố"
                />
              </div>
              <div>
                <Label htmlFor="district">Quận/Huyện</Label>
                <Input
                  id="district"
                  value={shippingInfo.district}
                  onChange={(e) => handleInputChange("district", e.target.value)}
                  placeholder="Chọn quận/huyện"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="note">Ghi chú</Label>
                <Textarea
                  id="note"
                  value={shippingInfo.note}
                  onChange={(e) => handleInputChange("note", e.target.value)}
                  placeholder="Ghi chú thêm (tùy chọn)"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Phương thức thanh toán</h2>

            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2 p-3 border rounded">
                <RadioGroupItem value="cod" id="cod" />
                <Label htmlFor="cod" className="flex-1">
                  <div className="font-medium">Thanh toán khi nhận hàng (COD)</div>
                  <div className="text-sm text-gray-600">Thanh toán bằng tiền mặt khi nhận hàng</div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 border rounded">
                <RadioGroupItem value="bank" id="bank" />
                <Label htmlFor="bank" className="flex-1">
                  <div className="font-medium">Chuyển khoản ngân hàng</div>
                  <div className="text-sm text-gray-600">Chuyển khoản qua ATM/Internet Banking</div>
                </Label>
              </div>

              <div className="flex items-center space-x-2 p-3 border rounded opacity-50">
                <RadioGroupItem value="card" id="card" disabled />
                <Label htmlFor="card" className="flex-1">
                  <div className="font-medium">Thẻ tín dụng/ghi nợ</div>
                  <div className="text-sm text-gray-600">Visa, Mastercard, JCB (Sắp ra mắt)</div>
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
            <h2 className="text-xl font-semibold mb-4">Đơn hàng của bạn</h2>

            {/* Order Items */}
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-3 py-2 border-b">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover rounded"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-600">Số lượng: {item.quantity}</p>
                  </div>
                  <div className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>

            {/* Order Total */}
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Tạm tính:</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Phí vận chuyển:</span>
                <span className="text-green-600">Miễn phí</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Thuế VAT:</span>
                <span>Đã bao gồm</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Tổng cộng:</span>
                  <span className="text-red-600">{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="mb-4">
              <div className="flex items-start space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="text-sm text-gray-600">
                  Tôi đã đọc và đồng ý với{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Điều khoản sử dụng
                  </a>{" "}
                  và{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Chính sách bảo mật
                  </a>
                </Label>
              </div>
            </div>

            {/* Place Order Button */}
            <Button onClick={handleSubmitOrder} disabled={loading} className="w-full" size="lg">
              {loading ? "Đang xử lý..." : "Đặt hàng"}
            </Button>

            <div className="mt-4 text-xs text-gray-500 text-center">
              Bằng cách đặt hàng, bạn đồng ý với điều khoản sử dụng của chúng tôi
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
