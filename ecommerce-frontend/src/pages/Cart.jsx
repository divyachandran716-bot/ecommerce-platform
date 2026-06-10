import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cartItems } = useSelector(
    (state) => state.cart
  );

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartItem
              key={item._id}
              item={item}
            />
          ))}

          <h4>Total: ₹{total}</h4>
        </>
      )}
    </div>
  );
}