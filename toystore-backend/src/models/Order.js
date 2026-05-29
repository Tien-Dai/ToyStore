import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        items: [
            {
                toyId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Toy",
                    required: true,
                },

                quantity: {
                    type: Number,
                    required: true,
                    default: 1,
                },

                price: {
                    type: Number,
                    required: true,
                },
            },
        ],

        totalPrice: {
            type: Number,
            required: true,
        },

        shippingAddress: {
            type: String,
            required: true,
        },

        phoneNumber: {
            type: String,
            required: true,
        },

        paymentMethod: {
            type: String,
            default: "COD",
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "shipping",
                "delivered",
                "cancelled",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Order", orderSchema);