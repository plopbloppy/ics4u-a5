import { FaRegHeart, FaRegTrashCan } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { ImageGrid } from "@/components";
import { cartAction, favoriteAction, type ImageCell } from "@/core";
import { useUserContext } from "@/hooks";

export const CartView = () => {
  const navigate = useNavigate();
  const { cart, toggleCart, favorites, toggleFavorite } = useUserContext();

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-bold text-3xl">Cart</h1>
      </div>
      {cart.size === 0 ? (
        <p className="mt-10 text-gray-400">Your cart is empty.</p>
      ) : (
        <>
          <div className="col col-span-5 items-center gap-4">
            <h1 className="font-bold text-3xl">Items</h1>
            <ImageGrid images={Array.from(cart.values())} onClick={(image) => navigate(`/movie/${image.id}/credits`)}>
              {() => (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      cartAction((image: ImageCell) => cart.has(image.id), toggleCart);
                    }}
                  >
                    <FaRegTrashCan />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite);
                    }}
                  >
                    <FaRegHeart />
                  </button>
                </>
              )}
            </ImageGrid>
          </div>
          <div className="col items-right col-span-5 gap-4">
            <h1 className="font-bold text-3xl">Type</h1>
            <p className="text-gray-400 text-sm">{}</p>
            <h1 className="font-bold text-3xl">Price</h1>
            <p className="text-gray-400 text-sm">{}</p>
            <h1 className="font-bold text-3xl">Action</h1>
            <p className="text-gray-400 text-sm">{}</p>
          </div>
        </>
      )}
    </section>
  );
};
