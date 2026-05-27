import React, { useContext, useMemo } from "react";
import { AppContext } from "./AppContextProvider";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, setCart, currentUser, orders, setOrders } =
    useContext(AppContext);
  const Navigate = useNavigate();
  const orderValue = useMemo(() => {
    return (
      cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    );
  }, [cart]);
  const placeOrder = () => {
    if (!currentUser?.email) {
      Navigate("/login");
    } else {
      const myorder = {
        email: currentUser.email,
        orderValue,
        items: cart,
        status: "Pending",
      };
      setOrders([...orders, myorder]);
      setCart([]);
      Navigate("/order");
    }
  };
  return (
    <div>
      <h3>My Cart</h3>
      {cart &&
        cart.map((item) => (
          <li>
            {item.name}-{item.price}-<button>-</button>
            {item.quantity}
            <button>+</button>-{item.price * item.quantity}
          </li>
        ))}
      <p>Order Value:{orderValue}</p>
      <p>
        <button onClick={placeOrder}>Place Order</button>
      </p>
    </div>
  );
}
