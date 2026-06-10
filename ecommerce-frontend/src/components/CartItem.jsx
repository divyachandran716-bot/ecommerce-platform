import { useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/slices/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="card mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5>{item.name}</h5>

          <p>
            ₹{item.price}
          </p>

          <p>
            Quantity: {item.quantity}
          </p>
        </div>

        <div>
          <button
            className="btn btn-secondary me-2"
            onClick={() =>
              dispatch(
                decreaseQuantity(item._id)
              )
            }
          >
            -
          </button>

          <button
            className="btn btn-secondary me-2"
            onClick={() =>
              dispatch(
                increaseQuantity(item._id)
              )
            }
          >
            +
          </button>

          <button
            className="btn btn-danger"
            onClick={() =>
              dispatch(
                removeFromCart(item._id)
              )
            }
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}