import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ButtonGroup, ImageGrid, ImageOverlay, LinkGroup } from "@/components";
import { calculatePrice, favoriteAction, getImageUrl, type ImageCell, type Media, type MediaResponse, TRENDING_ENDPOINT } from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const TrendingView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const { favorites, toggleFavorite } = useUserContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const interval = searchParams.get("interval") || "day";
  const { data } = useTmdb<MediaResponse>(`${TRENDING_ENDPOINT}/${category}/${interval}`, { time_window: interval });

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    media: category as Media,
    primaryText: result.original_title ?? result.original_name,
    secondaryText: category === "movie" && result.release_date
    ? `$${calculatePrice(result.release_date)}`
    : undefined,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <LinkGroup
          options={[
            { label: "Movies", to: "/trending/movie" },
            { label: "TV", to: "/trending/tv" },
          ]}
        />

        <ButtonGroup
          onClick={(value) => setSearchParams({ interval: value })}
          options={[
            { label: "Today", value: "day" },
            { label: "Week", value: "week" },
          ]}
          value={interval}
        />
      </div>
      {category === "movie" ? (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${category}/${image.id}/summary`)}>
          {(image) => (
            <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
          )}
        </ImageGrid>
      ) : (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${category}/${image.id}/summary`)} />
      )}
    </section>
  );
};
