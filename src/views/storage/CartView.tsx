import { useNavigate } from "react-router-dom";
import { ImageGrid, ImageOverlay } from "@/components";
import { favoriteAction, type ImageCell } from "@/core";
import { useUserContext } from "@/hooks";

export const CartView = () => {
  const navigate = useNavigate();
  const { cart, toggleCart } = useUserContext();

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-bold text-3xl">Cart</h1>
      </div>
      {cart.size === 0 ? (
        <p className="mt-10 text-gray-400">You have no favorite yet.</p>
      ) : (
        <ImageGrid images={Array.from(cart.values())} onClick={(image) => navigate(`/movie/${image.id}/credits`)}>
          {(image) => <ImageOverlay actions={[favoriteAction((image: ImageCell) => cart.has(image.id), toggleCart)]} image={image} />}
        </ImageGrid>
      )}
    </section>
  );
};
