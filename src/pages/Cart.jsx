import { Link } from "react-router-dom";
import useStore from "../zustand/store";
import Swal from "sweetalert2";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useStore();

  const total = cart.reduce((acc, item) => acc + Number(item.product_price), 0);

  const handleRemove = (index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove this specific item?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // 2. بنبعت الـ index للـ store
        removeFromCart(index);
        Swal.fire("Removed!", "Item has been removed.", "success");
      }
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    Swal.fire({
      title: "Processing Order...",
      text: "Please wait while we process your order.",
      timer: 2000,
      didOpen: () => {
        Swal.showLoading();
      },
    }).then(() => {
      clearCart();
      Swal.fire({
        icon: "success",
        title: "Order Placed!",
        text: "Thank you for your purchase.",
      });
    });
  };

  const submitForm = (e) => {
    e.preventDefault();
    handleCheckout();
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 transition-colors">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full border border-gray-100">
          <div className="text-6xl mb-4 animate-bounce">🛒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 mb-6">
            Looks like you haven't added anything yet.
          </p>
          <Link
            to="/products"
            className="inline-block bg-purple-700 hover:bg-primary-hover text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all transform hover:scale-105">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-5xl my-10 mx-auto">
        <h1 className="text-3xl font-extrabold text-primary mb-8 px-2">
          Shopping Cart
        </h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6 border border-gray-100">
              <ul className="divide-y divide-gray-200">
                {cart.map((item, index) => (
                  <li
                    key={`${item.id}-${index}`}
                    className="p-6 flex items-center hover:bg-gray-50 transition-colors">
                    <Link
                      to={`/products/${item.id}`}
                      className="flex items-center flex-1 group">
                      <img
                        src={item.product_imageURL}
                        alt={item.product_name}
                        className="h-20 w-20 object-cover rounded-lg border border-gray-200 group-hover:opacity-80 transition-opacity"
                      />
                      <div className="ml-4 flex-1">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-700 transition-colors">
                          {item.product_name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <p className="text-primary font-bold">
                            L.E {Number(item.product_price).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </Link>
                    <button
                      onClick={() => handleRemove(index)}
                      className="ml-4 p-2 text-red-400 hover:cursor-pointer hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Remove item">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-between items-center px-2">
              <Link
                to="/products"
                className="text-primary font-semibold hover:underline flex items-center gap-2">
                ← Continue Shopping
              </Link>
              <button
                onClick={() => {
                  Swal.fire({
                    title: "Clear Cart?",
                    text: "Remove all items?",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#d33",
                    confirmButtonText: "Yes, clear it!",
                  }).then((res) => res.isConfirmed && clearCart());
                }}
                className="text-red-500 text-sm cursor-pointer font-semibold hover:text-red-700">
                Clear All
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <form className="lg:col-span-4 mt-8 lg:mt-0" onSubmit={submitForm}>
            <div className="">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                  Order Summary
                </h2>
                <div className="flow-root">
                  <dl className="-my-4 text-sm divide-y divide-gray-200">
                    <input type="text" placeholder="Full Name" className="w-full outline-purple-800 my-2 py-2 px-4 border rounded-[10px]" required />
                    <input type="email" placeholder="Email" className="w-full outline-purple-800 my-2 py-2 px-4 border rounded-[10px]" required />
                    <input type="text" placeholder="Address" className="w-full outline-purple-800 my-2 py-2 px-4 border rounded-[10px]" required />
                    <input type="text" placeholder="Phone Number" className="w-full outline-purple-800 my-2 py-2 px-4 border rounded-[10px]" required />
                    <div className="py-4 flex items-center justify-between">
                      <dt className="text-gray-600">Subtotal</dt>
                      <dd className="font-medium text-gray-900">
                        L.E {total.toFixed(2)}
                      </dd>
                    </div>
                    <div className="py-4 flex items-center justify-between">
                      <dt className="text-gray-600">Shipping</dt>
                      <dd className="font-medium text-gray-900">Free</dd>
                    </div>
                    <div className="py-4 flex items-center justify-between border-t border-gray-200 pt-4">
                      <dt className="text-base font-bold text-gray-900">
                        Order Total
                      </dt>
                      <dd className="text-xl font-bold text-primary">
                        L.E {total.toFixed(2)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6">
                  <button type="submit" className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-4 px-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-primary-hover transition-all transform active:scale-95 flex justify-center items-center gap-2 cursor-pointer">
                    Proceed to Checkout
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>

                <div className="mt-4 text-center text-xs text-gray-400">
                  Secure SSL Encrypted Transaction
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
