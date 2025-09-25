import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">ShopSmart</h3>
            <p className="text-gray-300 mb-4">
              Nền tảng mua sắm trực tuyến hàng đầu Việt Nam. Mang đến trải nghiệm mua sắm tuyệt vời nhất.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-white">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Liên hệ
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  Tuyển dụng
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white">
                  Tin tức
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Hỗ trợ khách hàng</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/help" className="hover:text-white">
                  Trung tâm trợ giúp
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white">
                  Chính sách giao hàng
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-white">
                  Đổi trả hàng
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-white">
                  Bảo hành
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Thông tin liên hệ</h4>
            <div className="text-gray-300 space-y-2">
              <p>📍 123 Đường ABC, Quận 1, TP.HCM</p>
              <p>📞 Hotline: 1900-1234</p>
              <p>✉️ Email: support@shopsmart.vn</p>
              <p>🕒 8:00 - 22:00 (Thứ 2 - CN)</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 ShopSmart. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
