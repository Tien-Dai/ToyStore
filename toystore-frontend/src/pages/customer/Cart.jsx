import { useEffect, useState } from "react";
import axios from "../../api/axios";

const Cart = () => {

  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    const fetchCart = async () => {

      try {

        const res = await axios.get(`/cart/${user._id}`);

        setCart(res.data.cart);

      } catch (error) {

        console.error(error);

      }
    };

    fetchCart();

  }, []);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.toyId.price * item.quantity;
  }, 0);

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      <div className="space-y-4">

        {
          cart.map((item) => (

            <div
              key={item._id}
              className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
            >

              <div>
                <h2 className="font-bold">
                  {item.toyId.name}
                </h2>

                <p>
                  ${item.toyId.price}
                </p>

                <p>
                  Quantity: {item.quantity}
                </p>
              </div>

            </div>

          ))
        }

      </div>

      <div className="mt-8 text-2xl font-bold">
        Total: ${totalPrice}
      </div>

    </div>
  );
};

export default Cart;