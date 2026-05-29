import Toy from "../models/Toy.js";

export const getToys = async (req, res) => {

  try {

    const toys = await Toy.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      toys,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getToyById = async (req, res) => {

  try {

    const toy = await Toy.findById(req.params.id);

    if (!toy) {
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại!",
      });
    }

    res.status(200).json({
      success: true,
      toy,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createToy = async (req, res) => {

  try {

    const {
      name,
      category,
      price,
      image,
      stock,
      description,
      brand,
      ageGroup,
    } = req.body;

    const toy = await Toy.create({
      name,
      category,
      price,
      image,
      stock,
      description,
      brand,
      ageGroup,
    });

    res.status(201).json({
      success: true,
      message: "Thêm sản phẩm thành công!",
      toy,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateToy = async (req, res) => {

  try {

    const toy = await Toy.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!toy) {
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Cập nhật sản phẩm thành công!",
      toy,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const deleteToy = async (req, res) => {

  try {

    const toy = await Toy.findById(req.params.id);

    if (!toy) {
      return res.status(404).json({
        success: false,
        message: "Sản phẩm không tồn tại!",
      });
    }

    await toy.deleteOne();

    res.status(200).json({
      success: true,
      message: "Xóa sản phẩm thành công!",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};