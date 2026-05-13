import { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { ImageGrid, LinkGroup, Pagination } from "@/components";
import {
  getImageUrl,
  IMAGE_PLACEHOLDER,
  type ImageCell,
  type MediaResponse,
  NOW_PLAYING_ENDPOINT,
  POPULAR_MOVIE_ENDPOINT,
  TOP_RATED_MOVIE_ENDPOINT,
  UPCOMING_ENDPOINT,
} from "@/core";
import { useTmdb } from "@/hooks";

export const MoviesView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [page, setPage] = useState<number>(1);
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
    imageUrl: getImageUrl(result.poster_path !== null ? result.poster_path : IMAGE_PLACEHOLDER),
    primaryText: result.original_title,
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
      <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/credits`)} />
      <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      <Outlet />
    </section>
  );
};
