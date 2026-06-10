import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../redux/thunks/productThunks";
import { addToCart } from "../redux/slices/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { product } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(getProduct(id));
  }, [dispatch, id]);

  if (!product) {
    return (
      <h2 className="text-center mt-5">
        Loading...
      </h2>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={
              product.image ||
              "https://via.placeholder.com/500"
            }
            alt={product.name}
            className="img-fluid"
          />
        </div>

        <div className="col-md-6">
          <h2>{product.name}</h2>

          <p>{product.description}</p>

          <h4>₹{product.price}</h4>

          <button
            className="btn btn-success"
            onClick={() =>
              dispatch(addToCart(product))
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}