import { useMemo } from "react";
import { FaRegHeart, FaRegTrashCan } from "react-icons/fa6";
import type { ImageCell } from "@/core";
import { ICON_SIZE } from "@/core";
import { useUserContext } from "@/hooks";

export const CartView = () => {
  const { cart, toggleCart, setCart, toggleFavorite } = useUserContext();
  const items = Array.from(cart.values());

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + Number(item.secondaryText?.replace("$", "") ?? ""), 0);
  }, [items]);

  const taxes = useMemo(() => {
    return Number(items.reduce((sum, item) => sum + Number(item.secondaryText?.replace("$", "") ?? "") * 0.13, 0)).toFixed(2);
  }, [items]);

  const total = useMemo(() => {
    return Number(items.reduce((sum, item) => sum + Number(item.secondaryText?.replace("$", "") ?? "") * 1.13, 0)).toFixed(2);
  }, [items]);

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-6 py-5">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-3xl">Cart</h1>
        {cart.size === 0 && (
          <button className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600" onClick={() => setCart(new Map())}>
            Empty Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="mt-10 text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="rounded-xl border border-white/10 bg-black/20">
          <div className="grid grid-cols-12 border-white/10 border-b p-4 font-semibold text-base text-gray-300">
            <div className="col-span-6">Items</div>
            <div className="col-span-2 text-center">Type</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="divide-y divide-white/10">
            {items.map((image: ImageCell) => (
              <div className="grid grid-cols-12 items-center p-4" key={image.id}>
                <div className="col-span-6 flex items-center gap-5">
                  <img className="h-24 w-16 rounded-md object-cover" src={image.imageUrl} />
                  <div>
                    <p className="font-semibold text-lg text-white">{image.primaryText}</p>
                  </div>
                </div>

                <div className="col-span-2 text-center text-base text-gray-300">{image.media === "movie" ? "Movie" : "TV Show"}</div>

                <div className="col-span-2 text-center text-base text-white">{image.secondaryText}</div>

                <div className="col-span-2 flex justify-end gap-3 text-gray-300">
                  <button className="hover:text-pink-400" onClick={() => toggleFavorite(image)}>
                    <FaRegHeart size={ICON_SIZE} />
                  </button>
                  <button className="hover:text-red-400" onClick={() => toggleCart(image)}>
                    <FaRegTrashCan size={ICON_SIZE} />
                  </button>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-12 border-white/10 border-t bg-gray-900/30 p-4 text-base text-white">
              <div className="col-span-6 text-center font-semibold">Subtotal</div>
              <div className="col-span-6 text-center">${subtotal}</div>
            </div>

            <div className="grid grid-cols-12 border-white/10 border-t bg-gray-900/30 p-4 text-base text-white">
              <div className="col-span-6 text-center font-semibold">Taxes</div>
              <div className="col-span-6 text-center">${taxes}</div>
            </div>

            <div className="grid grid-cols-12 border-white/10 border-t bg-gray-900/50 p-4 font-bold text-lg text-white">
              <div className="col-span-6 text-center">Total</div>
              <div className="col-span-6 text-center text-blue-400">${total}</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
