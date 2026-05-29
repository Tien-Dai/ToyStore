import { useEffect, useState } from 'react';
import axios from '../../api/axios';
import ToyCard from '../../components/common/ToyCard';

const Category = () => {

  const [toys, setToys] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {

    const fetchToys = async () => {

      try {

        const res = await axios.get('/toys');

        setToys(res.data);

      } catch (error) {

        console.error(error);
      }
    };

    fetchToys();

  }, []);

  const categories = [
    'All',
    ...new Set(toys.map((toy) => toy.type))
  ];

  const filteredToys =
    selectedCategory === 'All'
      ? toys
      : toys.filter((toy) => toy.type === selectedCategory);

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold mb-6">
        Categories
      </h1>

      <div className="flex gap-3 flex-wrap mb-8">

        {
          categories.map((category) => (

            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                px-5 py-2 rounded-xl font-semibold transition
                ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-700'
                }
              `}
            >
              {category}
            </button>

          ))
        }

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {
          filteredToys.map((toy) => (

            <ToyCard
              key={toy._id}
              id={toy._id}
              name={toy.name}
              type={toy.type}
              image={toy.image}
              price={toy.price}
            />

          ))
        }

      </div>

    </div>
  );
};

export default Category;