import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axios";

const ToyDetail = () => {
  const { id } = useParams();

  const [toy, setToy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToy = async () => {
      try {
        const res = await axios.get(`/toys/${id}`);
        setToy(res.data.toy);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchToy();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  if (!toy) {
    return (
      <div className="text-center mt-20 text-2xl font-semibold">
        Không tìm thấy sản phẩm
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* PRODUCT */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          <div className="grid lg:grid-cols-2 gap-10 p-8 lg:p-12">

            {/* IMAGE */}
            <div className="bg-gray-50 rounded-3xl flex items-center justify-center p-8">

              <img
                src={toy.image}
                alt={toy.name}
                className="
                  w-full
                  max-w-md
                  object-contain
                  hover:scale-105
                  transition-all
                  duration-300
                "
              />

            </div>

            {/* INFO */}
            <div className="flex flex-col justify-center">

              <span
                className="
                  bg-blue-100
                  text-blue-600
                  px-4
                  py-2
                  rounded-full
                  w-fit
                  font-medium
                  mb-5
                "
              >
                {toy.category}
              </span>

              <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-5">
                {toy.name}
              </h1>

              <p className="text-gray-600 text-lg leading-8 mb-8">
                {toy.description}
              </p>

              <div className="flex items-center gap-4 mb-8">

                <h2 className="text-5xl font-extrabold text-blue-600">
                  ${toy.price}
                </h2>

                <span
                  className="
                    bg-red-100
                    text-red-500
                    px-3
                    py-1
                    rounded-lg
                    font-semibold
                  "
                >
                  HOT
                </span>

              </div>

              <div className="flex items-center gap-2 mb-8">

                <div className="w-3 h-3 rounded-full bg-green-500"></div>

                <span className="text-green-600 font-medium">
                  Còn hàng
                </span>

              </div>

              <div className="flex gap-4 flex-wrap">

                <button
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-10
                    py-4
                    rounded-2xl
                    text-lg
                    font-semibold
                    transition
                  "
                >
                  🛒 Mua ngay
                </button>

                

              </div>

            </div>

          </div>

        </div>

        {/* SERVICE INFO */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">

            <div className="text-4xl mb-3">
              🚚
            </div>

            <h3 className="font-bold text-lg">
              Giao hàng nhanh
            </h3>

            <p className="text-gray-500 mt-2">
              Giao hàng toàn quốc
            </p>

          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">

            <div className="text-4xl mb-3">
              🛡️
            </div>

            <h3 className="font-bold text-lg">
              Chất lượng đảm bảo
            </h3>

            <p className="text-gray-500 mt-2">
              Sản phẩm chính hãng và an toàn
            </p>

          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm text-center">

            <div className="text-4xl mb-3">
              💳
            </div>

            <h3 className="font-bold text-lg">
              Thanh toán tiện lợi
            </h3>

            <p className="text-gray-500 mt-2">
              Hỗ trợ nhiều phương thức thanh toán
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ToyDetail;

