import { useState } from 'react';
import axios from '../../api/axios';

import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const AddToy = () => {

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        brand: '',
        price: '',
        stock: '',
        image: '',
        description: '',
    });

    const [loading, setLoading] = useState(false);


    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    // SUBMIT
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await axios.post('/toys', {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
            });

            alert('✅ Thêm đồ chơi thành công');

            setFormData({
                name: '',
                category: '',
                brand: '',
                price: '',
                stock: '',
                image: '',
                description: '',
            });

        } catch (error) {

            console.error(error);

            alert(' Thêm đồ chơi thất bại');

        } finally {

            setLoading(false);
        }
    };


    return (

        <div
            className="
                min-h-screen
                bg-gray-100
                p-6
            "
        >

            <div
                className="
                    max-w-3xl
                    mx-auto
                    bg-white
                    p-8
                    rounded-2xl
                    shadow-sm
                "
            >

                {/* TITLE */}
                <h1
                    className="
                        text-3xl
                        font-bold
                        text-gray-800
                        mb-8
                    "
                >
                    Thêm sản phẩm mới
                </h1>


                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <Input
                        label="Toy Name"
                        name="name"
                        placeholder="Enter toy name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Category"
                        name="category"
                        placeholder="Lego, Robot, Barbie..."
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Brand"
                        name="brand"
                        placeholder="LEGO, Mattel..."
                        value={formData.brand}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Price"
                        type="number"
                        name="price"
                        placeholder="Enter price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Stock"
                        type="number"
                        name="stock"
                        placeholder="Enter stock quantity"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Image URL"
                        name="image"
                        placeholder="Paste image URL"
                        value={formData.image}
                        onChange={handleChange}
                        required
                    />


                    {/* DESCRIPTION */}
                    <div className="flex flex-col gap-2">

                        <label
                            className="
                                text-sm
                                font-medium
                                text-gray-700
                            "
                        >
                            Description
                        </label>

                        <textarea
                            name="description"
                            rows="5"
                            placeholder="Enter toy description..."
                            value={formData.description}
                            onChange={handleChange}
                            className="
                                w-full
                                px-4
                                py-3
                                rounded-xl
                                border
                                border-gray-300
                                outline-none
                                resize-none
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-200
                            "
                        />
                    </div>


                    {/* BUTTON */}
                    <Button
                        type="submit"
                        disabled={loading}
                        className="w-full"
                    >
                        {
                            loading
                                ? 'Adding...'
                                : 'Add Toy'
                        }
                    </Button>

                </form>
            </div>
        </div>
    );
};

export default AddToy;