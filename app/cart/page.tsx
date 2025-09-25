"use client";
import { useCart } from "../context/CartProvider";

export default function CartPage() {
  const { items, remove, total, clear } = useCart();

  if (items.length === 0) return <p>Giỏ hàng trống!</p>;

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">Giỏ hàng</h1>
      <ul>
        {items.map(i => (
          <li key={i.product.id} className="flex justify-between mb-2">
            <span>
              {i.product.name} x {i.qty}
            </span>
            <span>${(i.qty * i.product.price).toFixed(2)}</span>
            <button
              className="ml-4 text-red-500"
              onClick={() => remove(i.product.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-semibold">Tổng: ${total.toFixed(2)}</p>
      <button
        onClick={clear}
        className="mt-2 px-4 py-2 bg-gray-400 text-white rounded"
      >
        Xóa hết
      </button>
    </div>
  );
}
