// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getOrders } from "../redux/thunks/orderThunks";

// export default function Orders() {
//   const dispatch = useDispatch();

//   const { orders, loading } = useSelector(
//     (state) => state.orders
//   );

//   useEffect(() => {
//     dispatch(getOrders());
//   }, [dispatch]);

//   return (
//     <div className="container mt-4">
//       <h2>My Orders</h2>

//       {loading ? (
//         <p>Loading...</p>
//       ) : (
//         orders.map((order) => (
//           <div
//             key={order._id}
//             className="card mb-3"
//           >
//             <div className="card-body">
//               <h5>Order ID: {order._id}</h5>

//               <p>Status: {order.status}</p>

//               <p>
//                 Total: ₹{order.totalAmount}
//               </p>
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }







import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrders } from "../redux/thunks/orderThunks";

export default function Orders() {
  const dispatch = useDispatch();

  const { orders, loading, error } = useSelector(
    (state) => state.orders
  );

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="container mt-5">
        <h4>Loading orders...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <h4 className="text-danger">{error}</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Orders</h2>

      {orders.length === 0 ? (
        <div className="alert alert-info">
          No orders found.
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="card mb-3 shadow-sm"
          >
            <div className="card-body">
              <h5>
                Order ID: {order._id}
              </h5>

              <p>
                <strong>Status:</strong>{" "}
                {order.status || "Pending"}
              </p>

              <p>
                <strong>Total Amount:</strong>{" "}
                ₹{order.totalAmount}
              </p>

              <h6>Products:</h6>

              <ul>
                {order.products?.map(
                  (item, index) => (
                    <li key={index}>
                      {item.product?.name ||
                        "Product"}{" "}
                      × {item.quantity}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        ))
      )}
    </div>
  );
}