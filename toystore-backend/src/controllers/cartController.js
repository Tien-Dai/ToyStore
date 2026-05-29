import Cart from "../models/Cart.js";
import Toy from "../models/Toy.js";


// THÊM VÀO GIỎ HÀNG
export const addToCart = async (req, res) => {
  try {

    const { userId, toyId, quantity } = req.body;

    const toy = await Toy.findById(toyId);

    if (!toy) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy sản phẩm",
      });
    }

    const existingCart = await Cart.findOne({
      userId,
      toyId,
    });

    if (existingCart) {

      existingCart.quantity += quantity || 1;

      await existingCart.save();

      return res.status(200).json({
        success: true,
        message: "Cập nhật giỏ hàng thành công",
        cart: existingCart,
      });
    }

    const cart = await Cart.create({
      userId,
      toyId,
      quantity: quantity || 1,
    });

    res.status(201).json({
      success: true,
      message: "Đã thêm vào giỏ hàng",
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// LẤY GIỎ HÀNG
export const getCart = async (req, res) => {
  try {

    const { userId } = req.params;

    const cart = await Cart.find({ userId })
      .populate("toyId");

    res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// XÓA SẢN PHẨM KHỎI GIỎ
export const removeFromCart = async (req, res) => {
  try {

    const { cartId } = req.params;

    await Cart.findByIdAndDelete(cartId);

    res.status(200).json({
      success: true,
      message: "Đã xóa sản phẩm khỏi giỏ hàng",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// CẬP NHẬT SỐ LƯỢNG
export const updateCartQuantity = async (req, res) => {
  try {

    const { cartId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findByIdAndUpdate(
      cartId,
      { quantity },
      { new: true }
    );

    res.status(200).json({
      success: true,
      cart,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};