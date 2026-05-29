import { useEffect, useState } from 'react';

import axios from '../../api/axios';

const Orders = () => {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);


    // FETCH ORDERS
    const fetchOrders = async () => {

        try {

            const res = await axios.get('/orders');

            setOrders(res.data || []);

        } catch (error) {

            console.error(error);

            alert('Không thể tải danh sách đơn hàng');

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {

        fetchOrders();

    }, []);


    // DELETE ORDER
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Bạn có chắc muốn xóa đơn hàng này không?'
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(`/orders/${id}`);

            setOrders((prev) =>
                prev.filter((order) => order._id !== id)
            );

            alert('Xóa đơn hàng thành công');

        } catch (error) {

            console.error(error);

            alert('Xóa đơn hàng thất bại');
        }
    };


    // UPDATE STATUS
    const handleStatusChange = async (id, status) => {

        try {

            await axios.put(`/orders/${id}`, {
                status
            });

            setOrders((prev) =>
                prev.map((order) =>
                    order._id === id
                        ? { ...order, status }
                        : order
                )
            );

        } catch (error) {

            console.error(error);

            alert('Cập nhật trạng thái thất bại');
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
                p-6
            "
        >

            <div
                className="
                    bg-white
                    rounded-2xl
                    shadow-sm
                    p-6
                "
            >

                <div
                    className="
                        flex
                        justify-between
                        items-center
                        mb-6
                    "
                >

                    <h1
                        className="
                            text-3xl
                            font-bold
                            text-gray-800
                        "
                    >
                        Orders Management
                    </h1>
                </div>


                {
                    orders.length === 0 ? (

                        <div
                            className="
                                text-center
                                py-10
                                text-gray-500
                            "
                        >
                            Chưa có đơn hàng nào
                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead>

                                    <tr
                                        className="
                                            border-b
                                            text-left
                                        "
                                    >

                                        <th className="py-4 px-3">
                                            Customer
                                        </th>

                                        <th className="py-4 px-3">
                                            Product
                                        </th>

                                        <th className="py-4 px-3">
                                            Price
                                        </th>

                                        <th className="py-4 px-3">
                                            Quantity
                                        </th>

                                        <th className="py-4 px-3">
                                            Status
                                        </th>

                                        <th className="py-4 px-3">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {
                                        orders.map((order) => (

                                            <tr
                                                key={order._id}
                                                className="
                                                    border-b
                                                    hover:bg-gray-50
                                                "
                                            >

                                                <td className="py-4 px-3">

                                                    {
                                                        order.user?.name
                                                        ||
                                                        'Unknown'
                                                    }

                                                </td>


                                                <td className="py-4 px-3">

                                                    {
                                                        order.toy?.name
                                                        ||
                                                        'No Product'
                                                    }

                                                </td>


                                                <td className="py-4 px-3 font-semibold">

                                                    $
                                                    {
                                                        order.totalPrice
                                                        ||
                                                        0
                                                    }

                                                </td>


                                                <td className="py-4 px-3">

                                                    {
                                                        order.quantity
                                                        ||
                                                        1
                                                    }

                                                </td>


                                                <td className="py-4 px-3">

                                                    <select
                                                        value={
                                                            order.status
                                                            ||
                                                            'pending'
                                                        }
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                order._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="
                                                            border
                                                            rounded-lg
                                                            px-3
                                                            py-2
                                                            outline-none
                                                        "
                                                    >

                                                        <option value="pending">
                                                            Pending
                                                        </option>

                                                        <option value="processing">
                                                            Processing
                                                        </option>

                                                        <option value="completed">
                                                            Completed
                                                        </option>

                                                        <option value="cancelled">
                                                            Cancelled
                                                        </option>

                                                    </select>

                                                </td>


                                                <td className="py-4 px-3">

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(order._id)
                                                        }
                                                        className="
                                                            bg-red-500
                                                            hover:bg-red-600
                                                            text-white
                                                            px-4
                                                            py-2
                                                            rounded-lg
                                                            transition
                                                        "
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>
                                        ))
                                    }

                                </tbody>

                            </table>

                        </div>
                    )
                }

            </div>
        </div>
    );
};

export default Orders;