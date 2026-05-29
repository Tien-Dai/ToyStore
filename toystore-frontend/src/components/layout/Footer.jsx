const Footer = () => {
  return (
    <footer className="bg-white border-t mt-16">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* LOGO */}
          <div>

            <h2 className="text-3xl font-extrabold text-blue-600 mb-4">
              🧸 ToyStore
            </h2>

            <p className="text-gray-500 leading-7">
              Thế giới đồ chơi dành cho mọi lứa tuổi.
              Mang đến những sản phẩm chất lượng, an toàn
              và giúp phát triển tư duy sáng tạo.
            </p>

          </div>

          {/* DANH MỤC */}
          <div>

            <h3 className="font-bold text-gray-800 mb-4">
              Danh mục
            </h3>

            <ul className="space-y-3 text-gray-500">

              <li className="hover:text-blue-600 cursor-pointer">
                🧱 Lego
              </li>

              <li className="hover:text-blue-600 cursor-pointer">
                🤖 Robot
              </li>

              <li className="hover:text-blue-600 cursor-pointer">
                🧸 Gấu bông
              </li>

              <li className="hover:text-blue-600 cursor-pointer">
                🚗 Xe đồ chơi
              </li>

            </ul>

          </div>

          {/* LIÊN HỆ */}
          <div>

            <h3 className="font-bold text-gray-800 mb-4">
              Liên hệ
            </h3>

            <ul className="space-y-3 text-gray-500">

              <li>
                📧 support@toystore.com
              </li>

              <li>
                📞 0123 456 789
              </li>

              <li>
                📍 Hà Nội, Việt Nam
              </li>

            </ul>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t mt-10 pt-6 text-center">

          <p className="text-gray-500 text-sm">
            © 2026 ToyStore. Tất cả quyền được bảo lưu.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
