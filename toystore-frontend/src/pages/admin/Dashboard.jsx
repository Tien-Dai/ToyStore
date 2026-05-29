import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';

const Dashboard = () => {

  const [toys, setToys] = useState([]);

  // Lấy danh sách đồ chơi
  const fetchToys = async () => {

    try {

      const res = await axios.get('/toys');

      setToys(res.data.toys);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchToys();

  }, []);




  // XÓA
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Bạn có chắc muốn xóa sản phẩm này?'
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(`/toys/${id}`);

      alert('Xóa thành công');

      fetchToys();

    } catch (error) {

      console.log(error);

      alert('Xóa thất bại');
    }
  };



  return (

    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Quản lý sản phẩm 
        </h1>

        <div className="flex gap-3">

          {/* THÊM */}
          <Link
            to="/admin/add-toy"
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-3
              rounded-xl
            "
          >
            + Thêm sản phẩm
          </Link>

          {/* HOME */}
          <Link
            to="/home"
            className="
              bg-gray-500
              hover:bg-gray-600
              text-white
              px-4
              py-2
              rounded-xl
              text-sm
            "
          >
            Trang người dùng
          </Link>

        </div>

      </div>




      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>

              <th className="p-4 text-left">
                Ảnh
              </th>

              <th className="p-4 text-left">
                Tên
              </th>

              <th className="p-4 text-left">
                Danh mục
              </th>

              <th className="p-4 text-left">
                Giá
              </th>

              <th className="p-4 text-left">
                Kho
              </th>

              <th className="p-4 text-center">
                Hành động
              </th>

            </tr>

          </thead>




          <tbody>

            {
              toys.map((toy) => (

                <tr
                  key={toy._id}
                  className="border-b"
                >

                  {/* IMAGE */}
                  <td className="p-4">

                    <img
                      src={toy.image}
                      alt={toy.name}
                      className="
                        w-20
                        h-20
                        object-cover
                        rounded-lg
                      "
                    />

                  </td>



                  {/* NAME */}
                  <td className="p-4 font-semibold">
                    {toy.name}
                  </td>



                  {/* CATEGORY */}
                  <td className="p-4">
                    {toy.category}
                  </td>



                  {/* PRICE */}
                  <td className="p-4">
                    ${toy.price}
                  </td>



                  {/* STOCK */}
                  <td className="p-4">
                    {toy.stock}
                  </td>



                  {/* ACTIONS */}
                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      {/* EDIT */}
                      <Link
                        to={`/admin/edit/${toy._id}`}
                        className="
                          bg-yellow-500
                          hover:bg-yellow-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Sửa
                      </Link>



                      {/* DELETE */}
                      <button
                        onClick={() => handleDelete(toy._id)}
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Xóa
                      </button>

                    </div>

                  </td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;