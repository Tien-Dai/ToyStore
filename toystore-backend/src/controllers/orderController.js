import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Toy from "../models/Toy.js";


// TẠO ĐƠN HÀNG
export const createOrder = async (req, res) => {
    try {
        const {
            shippingAddress,
            paymentMethod,
            phoneNumber,
        } = req.body;

        // Lấy giỏ hàng của user
        const cartItems = await Cart.find({
            userId: req.user.id,
        }).populate("toyId");

        // Kiểm tra giỏ hàng
        if (cartItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Giỏ hàng đang trống!",
            });
        }

        // Tính tổng tiền
        let totalPrice = 0;

        const orderItems = cartItems.map((item) => {
            totalPrice += item.toyId.price * item.quantity;

            return {
                toyId: item.toyId._id,
                quantity: item.quantity,
                price: item.toyId.price,
            };
        });

        // Tạo đơn hàng
        const order = await Order.create({
            userId: req.user.id,
            items: orderItems,
            totalPrice,
            shippingAddress,
            paymentMethod,
            phoneNumber,
        });

        // Xóa giỏ hàng sau khi đặt
        await Cart.deleteMany({
            userId: req.user.id,
        });

        res.status(201).json({
            success: true,
            message: "Đặt hàng thành công!",
            order,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



// LẤY TẤT CẢ ĐƠN HÀNG
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("userId", "name email")
            .populate("items.toyId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



// LẤY ĐƠN HÀNG CỦA USER
export const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            userId: req.user.id,
        })
        .populate("items.toyId")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            orders,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



// CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG
export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Đơn hàng không tồn tại!",
            });
        }

        order.status = status;

        await order.save();

        res.status(200).json({
            success: true,
            message: "Cập nhật trạng thái đơn hàng thành công!",
            order,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



// XÓA ĐƠN HÀNG
export const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Đơn hàng không tồn tại!",
            });
        }

        await order.deleteOne();

        res.status(200).json({
            success: true,
            message: "Xóa đơn hàng thành công!",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};