import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from '../../api/axios';

const ToyCard = ({ id, name, category, image, price }) => {

  const navigate = useNavigate();

  const handleBuyNow = () => {

    const token = localStorage.getItem('token');

    if (!token) {

      alert('Vui lòng đăng nhập để mua hàng!');

      navigate('/login');

      return;
    }
    navigate(`/toy/${id}`);
  };




  return (

    <div className="bg-white rounded-3xl p-5 shadow-sm hover:shadow-md transition">
      
      <div className="flex justify-between items-start mb-4">

        <div>

          <h3
            onClick={() => navigate(`/toy/${id}`)}
            className="text-xl font-bold text-secondary-500 cursor-pointer hover:text-blue-600"
          >
            {name}
          </h3>

          <p className="text-secondary-300 text-sm">
            {category}
          </p>

        </div>

        <Heart className="text-secondary-300 cursor-pointer hover:text-red-500" />

      </div>

      {/* IMAGE */}
      <div
        onClick={() => navigate(`/toy/${id}`)}
        className="h-48 flex items-center justify-center cursor-pointer"
      >

        <img
          src={image}
          alt={name}
          className="max-h-40 object-contain hover:scale-105 transition"
          onError={(e) => {
            e.target.src =
              'https://via.placeholder.com/200x150?text=Toy';
          }}
        />

      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center mt-6">

        <h2 className="text-3xl font-bold">
          ${price}
        </h2>

        <div className="flex gap-2">

          <button
            onClick={handleBuyNow}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl flex items-center gap-2"
          >
            <ShoppingCart size={18} />
            Mua
          </button>

        </div>

      </div>

    </div>
  );
};

export default ToyCard;