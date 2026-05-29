import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("/auth/register", form);

      alert("Đăng ký thành công");

      navigate("/login");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Đăng ký thất bại"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gradient-to-br
        from-blue-500
        via-indigo-500
        to-purple-600
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          bg-white
          rounded-[32px]
          shadow-2xl
          p-8
        "
      >
        {/* HEADER */}
        <div className="text-center mb-8">

          <div className="text-6xl mb-4">
            🎁
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900">
            ToyStore
          </h1>

          <p className="text-gray-500 mt-2">
            Tạo tài khoản để bắt đầu mua sắm
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="mb-5">

            <label className="block mb-2 font-medium text-gray-700">
              Họ và tên
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Nhập họ và tên"
              required
              className="
                w-full
                bg-gray-50
                border
                border-gray-200
                p-4
                rounded-2xl
                outline-none
                focus:border-blue-500
                focus:bg-white
                transition
              "
            />

          </div>

          {/* EMAIL */}
          <div className="mb-5">

            <label className="block mb-2 font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Nhập email"
              required
              className="
                w-full
                bg-gray-50
                border
                border-gray-200
                p-4
                rounded-2xl
                outline-none
                focus:border-blue-500
                focus:bg-white
                transition
              "
            />

          </div>

          {/* PASSWORD */}
          <div className="mb-6">

            <label className="block mb-2 font-medium text-gray-700">
              Mật khẩu
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Nhập mật khẩu"
              required
              className="
                w-full
                bg-gray-50
                border
                border-gray-200
                p-4
                rounded-2xl
                outline-none
                focus:border-blue-500
                focus:bg-white
                transition
              "
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-4
              rounded-2xl
              font-bold
              text-lg
              transition
              shadow-lg
            "
          >
            {loading
              ? "Đang đăng ký..."
              : "Đăng ký"}
          </button>

        </form>

        {/* LOGIN */}
        <div className="mt-8 text-center">

          <p className="text-gray-600">
            Đã có tài khoản?
            <Link
              to="/login"
              className="
              inline-block
              mt-2
              text-blue-600
              font-bold
              hover:underline
            "
            >
              Đăng nhập ngay
            </Link>
          </p>



        </div>

        

      </div>
    </div>
  );
};

export default Register;

