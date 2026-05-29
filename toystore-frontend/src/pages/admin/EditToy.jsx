import { useEffect, useState } from 'react';

import {
    useNavigate,
    useParams
} from 'react-router-dom';

import axios from '../../api/axios';

const EditToy = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        image: '',
        description: ''
    });


    // LOAD TOY
    useEffect(() => {

        const fetchToy = async () => {

            try {

                const res = await axios.get(`/toys/${id}`);

                const toy = res.data.toy;

                setFormData({
                    name: toy.name || '',
                    category: toy.category || '',
                    price: toy.price || '',
                    stock: toy.stock || '',
                    image: toy.image || '',
                    description: toy.description || ''
                });

            } catch (error) {

                console.error(error);

                alert('Không tìm thấy sản phẩm');

            } finally {

                setLoading(false);
            }
        };

        fetchToy();

    }, [id]);


    // HANDLE CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    // SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        setSubmitting(true);

        try {

            await axios.put(`/toys/${id}`, {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            });

            alert('Cập nhật sản phẩm thành công');

            navigate('/admin');

        } catch (error) {

            console.error(error);

            alert('Cập nhật thất bại');

        } finally {

            setSubmitting(false);
        }
    };


    if (loading) {

        return (

            <div
                className="
                    min-h-screen
                    flex
                    items-center
                    justify-center
                    text-2xl
                    font-bold
                "
            >
                Loading...
            </div>
        );
    }


    return (

        <div
            className="
                min-h-screen
                bg-gray-100
                py-10
                px-4
            "
        >

            <div
                className="
                    max-w-3xl
                    mx-auto
                    bg-white
                    rounded-2xl
                    shadow-sm
                    p-8
                "
            >

                <h1
                    className="
                        text-3xl
                        font-bold
                        mb-8
                        text-gray-800
                    "
                >
                    Sửa thông tin sản phẩm
                </h1>


                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    {/* NAME */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Toy Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* CATEGORY */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Category
                        </label>

                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* PRICE */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* STOCK */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Stock
                        </label>

                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* IMAGE */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Image URL
                        </label>

                        <input
                            type="text"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* DESCRIPTION */}
                    <div>

                        <label className="block mb-2 font-semibold">
                            Description
                        </label>

                        <textarea
                            rows="5"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            className="
                                w-full
                                border
                                rounded-xl
                                px-4
                                py-3
                                outline-none
                                focus:border-blue-500
                            "
                        />
                    </div>


                    {/* BUTTONS */}
                    <div className="flex gap-4 pt-4">

                        <button
                            type="submit"
                            disabled={submitting}
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                px-6
                                py-3
                                rounded-xl
                                font-semibold
                                transition
                            "
                        >
                            {
                                submitting
                                    ? 'Updating...'
                                    : 'Update Toy'
                            }
                        </button>


                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="
                                bg-gray-200
                                hover:bg-gray-300
                                px-6
                                py-3
                                rounded-xl
                                font-semibold
                                transition
                            "
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditToy;