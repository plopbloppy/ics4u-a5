import { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { ImageGrid, ImageOverlay, LinkGroup, Pagination } from "@/components";
import {
  calculatePrice,
  favoriteAction,
  getImageUrl,
  type ImageCell,
  type MediaResponse,
  NOW_PLAYING_ENDPOINT,
  POPULAR_MOVIE_ENDPOINT,
  TOP_RATED_MOVIE_ENDPOINT,
  UPCOMING_ENDPOINT,
} from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const MoviesView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [page, setPage] = useState<number>(1);
  const { favorites, toggleFavorite } = useUserContext();
  const endpoint =
    category === "now-playing"
      ? NOW_PLAYING_ENDPOINT
      : category === "popular"
        ? POPULAR_MOVIE_ENDPOINT
        : category === "top-rated"
          ? TOP_RATED_MOVIE_ENDPOINT
          : UPCOMING_ENDPOINT;

  const { data } = useTmdb<MediaResponse>(endpoint, { page });

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    media: "movie",
    primaryText: result.original_title,
    secondaryText: `$${calculatePrice(result.release_date)}`,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <LinkGroup
          options={[
            { label: "Now Playing", to: "/movie/category/now-playing" },
            { label: "Popular", to: "/movie/category/popular" },
            { label: "Top Rated", to: "/movie/category/top-rated" },
            { label: "Upcoming", to: "/movie/category/upcoming" },
          ]}
        />
      </div>
      <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/summary`)}>
        {(image) => (
          <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
        )}
      </ImageGrid>
      <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      <Outlet />
    </section>
  );
};
