import express from "express";

import {
    createOrder,
    getOrders,
    getUserOrders,
    updateOrderStatus,
    deleteOrder,
} from "../controllers/orderController.js";

import { authenticateToken } from "../middlewares/auth.js";

const router = express.Router();


// TẠO ĐƠN HÀNG
router.post(
    "/",
    authenticateToken,
    createOrder
);


// LẤY ĐƠN HÀNG CỦA USER
router.get(
    "/my-orders",
    authenticateToken,
    getUserOrders
);


// LẤY TẤT CẢ ĐƠN HÀNG
router.get(
    "/",
    authenticateToken,
    getOrders
);


// CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG
router.put(
    "/:id",
    authenticateToken,
    updateOrderStatus
);


// XÓA ĐƠN HÀNG
router.delete(
    "/:id",
    authenticateToken,
    deleteOrder
);


export default router;