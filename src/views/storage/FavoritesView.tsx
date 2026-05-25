import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonGroup, ImageGrid, ImageOverlay } from "@/components";
import { favoriteAction, type ImageCell, type Media } from "@/core";
import { useUserContext } from "@/hooks";

export const FavoritesView = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useUserContext();
  const [interval, setInterval] = useState<Media>("movie");

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="items-left flex flex-col gap-4">
          <h1 className="font-bold text-3xl">Favorites</h1>
          <h2 className="font-semibold text-gray-300 text-xl">{interval === "tv" ? "TV Shows" : "Movies"}</h2>
        </div>
        <ButtonGroup
          onClick={(value) => setInterval(value as Media)}
          options={[
            { label: "Movies", value: "movie" },
            { label: "Tv", value: "tv" },
          ]}
          value={interval}
        />
      </div>
      {favorites.size === 0 ? (
        <p className="mt-10 text-gray-400">You have no favorite {interval === "tv" ? "TV shows" : "movies"} yet.</p>
      ) : (
        <ImageGrid
          images={Array.from(favorites.values()).filter((image) => image.media === interval)}
          onClick={(image) => {
            navigate(interval === "movie" ? `/${image.media}/${image.id}/summary` : `/${image.media}/${image.id}/seasons`);
          }}
        >
          {(image) => (
            <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
          )}
        </ImageGrid>
      )}
    </section>
  );
};
