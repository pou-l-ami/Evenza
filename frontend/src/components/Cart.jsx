import React, { useMemo, useState } from 'react';
import { postCheckout } from '../api';

export default function Cart({ cart, updateCartItem, onCheckoutSuccess }) {
  const [msg, setMsg] = useState(null);

  const subtotal = useMemo(
    () => cart.reduce((s, it) => s + it.product.price * it.qty, 0),
    [cart]
  );

  const handleCheckout = async () => {
    if (!cart.length) return;
    try {
      const items = cart.map((it) => ({
        productId: it.product._id,
        qty: it.qty,
      }));
      const res = await postCheckout({
        name: 'Guest',
        email: 'guest@example.com',
        items,
      });
      setMsg({
        type: 'success',
        text: `Order ${res.data.orderId} placed (₹${res.data.summary.grandTotal})`,
      });
      onCheckoutSuccess();
    } catch (err) {
      setMsg({ type: 'error', text: 'Checkout failed' });
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Cart</h3>

      {/* Empty cart */}
      {!cart.length && (
        <div className="p-4 rounded-lg bg-blue-50 text-blue-700">
          Cart is empty.
        </div>
      )}

      {/* Cart items */}
      <div className="space-y-4">
        {cart.map((it) => (
          <div
            key={it.product._id}
            className="flex justify-between items-center border border-gray-200 rounded-lg p-4 hover:shadow-sm transition"
          >
            <div>
              <p className="font-semibold text-gray-800">{it.product.name}</p>
              <p className="text-sm text-gray-500">₹{it.product.price}</p>
            </div>
            <input
              type="number"
              min="0"
              value={it.qty}
              onChange={(e) =>
                updateCartItem(it.product._id, Number(e.target.value))
              }
              className="w-20 px-2 py-1 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
          </div>
        ))}
      </div>

      {/* Subtotal + Checkout */}
      {cart.length > 0 && (
        <div className="mt-6">
          <p className="text-lg font-semibold text-gray-800">
            Total: <span className="text-purple-700">₹{subtotal}</span>
          </p>
          <button
            onClick={handleCheckout}
            className="mt-4 w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Checkout
          </button>
        </div>
      )}

      {/* Messages */}
      {msg && (
        <div
          className={`mt-4 p-3 rounded-lg text-sm font-medium ${
            msg.type === 'success'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
