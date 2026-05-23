import { useNavigate, useSearchParams } from "react-router-dom";
import { ButtonGroup, ImageGrid, ImageOverlay } from "@/components";
import { favoriteAction, type ImageCell } from "@/core";
import { useUserContext } from "@/hooks";

export const FavoritesView = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useUserContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const interval = searchParams.get("interval") || "";

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-bold text-3xl">Favorites</h1>
        <h3 className="font-bold text-2xl text-gray-100">{interval === "movie" ? "Movies" : "TV Shows"}</h3>
        <ButtonGroup
          onClick={(value) => setSearchParams({ interval: value })}
          options={[
            { label: "Movies", value: "movie" },
            { label: "Tv", value: "tv" },
          ]}
          value={interval}
        />
      </div>
      {favorites.size === 0 ? (
        <p className="mt-10 text-gray-400">You have no favorite {interval === "movie" ? "movies" : "TV shows"} yet.</p>
      ) : (
        <ImageGrid images={Array.from(favorites.values())} onClick={(image) => navigate(`/${interval}/${image.id}/summary`)}>
          {(image) => (
            <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
          )}
        </ImageGrid>
      )}
    </section>
  );
};
