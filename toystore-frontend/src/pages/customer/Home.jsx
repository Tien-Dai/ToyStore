import { useEffect, useState, useMemo } from "react";
import axios from "../../api/axios";
import ToyCard from "../../components/common/ToyCard";

const Home = ({ category, search }) => {
  const [toys, setToys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchToys = async () => {
      try {
        const res = await axios.get("/toys");
        setToys(res.data.toys || []);
      } catch (error) {
        console.error("Fetch toys error:", error);
        setToys([]);
      } finally {
        setLoading(false);
      }
    };

    fetchToys();
  }, []);

  const filteredToys = useMemo(() => {
    return toys.filter((toy) => {
      const matchCategory =
        category === "all" ? true : toy.category === category;

      const matchSearch = toy.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [toys, category, search]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-10 shadow-xl mb-8">

        <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">

          <div>
            <span className="inline-block bg-white/20 px-4 py-2 rounded-full text-white text-sm">
              🎉 ToyStore
            </span>

            <h1 className="text-white text-5xl font-extrabold mt-5 leading-tight">
              Khám phá thế giới đồ chơi
            </h1>

            <p className="text-white/90 text-lg mt-5">
              Sản phẩm chất lượng từ các thương hiệu hàng đầu
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:scale-105 transition">
                Mua ngay
              </button>

              <button className="border border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition">
                Khám phá
              </button>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4">

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center text-white">
              <div className="text-5xl">🧸</div>
              <p className="mt-2 font-semibold">Gấu bông</p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center text-white">
              <div className="text-5xl">🚗</div>
              <p className="mt-2 font-semibold">Xe đồ chơi</p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center text-white">
              <div className="text-5xl">🤖</div>
              <p className="mt-2 font-semibold">Robot</p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 text-center text-white">
              <div className="text-5xl">🧱</div>
              <p className="mt-2 font-semibold">Lego</p>
            </div>

          </div>

        </div>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-3xl font-bold text-blue-600">
            {toys.length}
          </h3>
          <p className="text-gray-500">
            Sản phẩm hiện có
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-3xl font-bold text-blue-600">
            4
          </h3>
          <p className="text-gray-500">Danh mục</p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-3xl font-bold text-blue-600">
            100%
          </h3>
          <p className="text-gray-500">Chính hãng</p>
        </div>



      </div>

      {/* Product title */}
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold text-gray-800">
          Sản phẩm nổi bật
        </h2>

        <span className="text-gray-500">
          {filteredToys.length} sản phẩm
        </span>

      </div>

      {/* Products */}
      {filteredToys.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-gray-700">
            Không tìm thấy sản phẩm
          </h2>

          <p className="text-gray-500 mt-2">
            Hãy thử tìm kiếm hoặc chọn danh mục khác
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredToys.map((toy) => (
            <ToyCard
              key={toy._id}
              id={toy._id}
              name={toy.name}
              category={toy.category}
              image={toy.image}
              price={toy.price}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

