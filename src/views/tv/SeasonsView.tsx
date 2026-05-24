import { useNavigate, useParams } from "react-router-dom";
import { ImageGrid, ImageOverlay } from "@/components";
import {
  calculatePrice,
  cartAction,
  favoriteAction,
  getImageUrl,
  IMAGE_PLACEHOLDER,
  type ImageCell,
  type SeasonsResponse,
  TV_ENDPOINT,
} from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const SeasonsView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { favorites, toggleFavorite, cart, toggleCart } = useUserContext();
  const { data } = useTmdb<SeasonsResponse>(`${TV_ENDPOINT}/${id}`, {});

  const gridData: ImageCell[] = (data?.seasons ?? []).map((season) => ({
    id: season.id,
    imageUrl: getImageUrl(season.poster_path ?? IMAGE_PLACEHOLDER),
    media: "tv",
    primaryText: `${data?.name} - ${season.name}`,
    secondaryText: calculatePrice(season.air_date),
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="space-y-5 p-5">
      {data.seasons.length ? (
        <ImageGrid
          images={gridData.filter((season) => season.primaryText !== `${data?.name} - Specials`)}
          onClick={(image) => {
            const season = data?.seasons.find((s) => s.id === Number(image.id));
            navigate(`/tv/${id}/season/${season?.season_number}`);
          }}
        >
          {(image) => (
            <>
              <ImageOverlay actions={[cartAction((image: ImageCell) => cart.has(image.id), toggleCart)]} image={image} />
              <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />s
            </>
          )}
        </ImageGrid>
      ) : (
        <p className="text-center text-gray-400">No seasons available.</p>
      )}
    </section>
  );
};
