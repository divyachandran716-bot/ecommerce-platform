import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={
            product.image ||
            "https://tse4.mm.bing.net/th/id/OIP.FOZOfVNgJOpaVwq6hdNwFQHaHa?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3"
          }
          className="card-img-top"
          alt={product.name}
          style={{
            height: "250px",
            objectFit: "cover",
          }}
        />

        <div className="card-body d-flex flex-column">
          <h5>{product.name}</h5>

          <p className="text-muted">
            {product.category}
          </p>

          <p>
            ₹{product.price}
          </p>

          <div className="mt-auto">
            <Link
              to={`/product/${product._id}`}
              className="btn btn-primary me-2"
            >
              View
            </Link>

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
    </div>
  );
}