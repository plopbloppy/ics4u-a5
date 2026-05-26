import { useMemo } from "react";
import { FaRegHeart, FaRegTrashCan } from "react-icons/fa6";
import { calculatePrice, type ImageCell } from "@/core";
import { useUserContext } from "@/hooks";

export const CartView = () => {
  const { cart, toggleCart, toggleFavorite } = useUserContext();
  const items = Array.from(cart.values());

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + calculatePrice(item.secondaryText ?? ""), 0);
  }, [items]);

  const taxes = useMemo(() => {
    return Number(items.reduce((sum, item) => sum + calculatePrice(item.secondaryText ?? "") * 0.13, 0)).toFixed(2);
  }, [items]);

  const total = useMemo(() => {
    return Number(items.reduce((sum, item) => sum + calculatePrice(item.secondaryText ?? "") * 1.13, 0)).toFixed(2);
  }, [items]);

  return (
    <section className="mx-auto max-w-6xl space-y-6 p-5">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-3xl">Cart</h1>

        <button className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600">Empty Cart</button>
      </div>

      {items.length === 0 ? (
        <p className="mt-10 text-gray-400">Your cart is empty.</p>
      ) : (
        <div className="rounded-xl border border-white/10 bg-black/20">
          <div className="grid grid-cols-12 border-white/10 border-b p-4 font-semibold text-gray-300 text-sm">
            <div className="col-span-6">Items</div>
            <div className="col-span-2 text-center">Type</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="divide-y divide-white/10">
            {items.map((image: ImageCell) => (
              <div className="grid grid-cols-12 items-center p-4" key={image.id}>
                <div className="col-span-6 flex items-center gap-4">
                  <img className="h-20 w-14 rounded-md object-cover" src={image.imageUrl} />
                  <div>
                    <p className="font-semibold text-white">{image.primaryText}</p>
                  </div>
                </div>

              {/* PRICES FOR TV SHOWS ARE NOT RIGHT */}
                <div className="col-span-2 text-center text-gray-300">{image.media === "movie" ? "Movie" : "TV Show"}</div>
                <div className="col-span-2 text-center text-white">
                  {image.secondaryText === undefined ? "n/a" : `$${calculatePrice(image.secondaryText)}`}
                </div>

                {/* buttons */}
                <div className="col-span-2 flex justify-end gap-3 text-gray-300">
                  <button className="hover:text-pink-400" onClick={() => toggleFavorite(image)}>
                    <FaRegHeart />
                  </button>
                  <button className="hover:text-red-400" onClick={() => toggleCart(image)}>
                    <FaRegTrashCan />
                  </button>
                </div>
              </div>
            ))}

            <div className="space-y-2 border-white/10 border-t p-4 text-right">
              <p className="text-gray-300">
                Subtotal: <span className="text-white">${subtotal}</span>
              </p>
              <p className="text-gray-300">
                Taxes: <span className="text-white">${taxes}</span>
              </p>
              <p className="font-bold text-lg text-white">
                Total: <span className="text-blue-400">${total}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
