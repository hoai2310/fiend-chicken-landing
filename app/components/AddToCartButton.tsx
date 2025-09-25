"use client";
import { useCart } from "@/app/context/CartProvider";
import type { Product } from "@/data/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <button
      onClick={() => add(product)}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
    >
      Thêm vào giỏ
    </button>
  );
}
