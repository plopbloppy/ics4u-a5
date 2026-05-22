import { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { ImageGrid, LinkGroup, Pagination } from "@/components";
import {
  AIRING_TODAY_ENDPOINT,
  getImageUrl,
  IMAGE_PLACEHOLDER,
  type ImageCell,
  type MediaResponse,
  ON_THE_AIR_ENDPOINT,
  POPULAR_TV_ENDPOINT,
  TOP_RATED_TV_ENDPOINT,
} from "@/core";
import { useTmdb } from "@/hooks";

export const TelevisionView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [page, setPage] = useState<number>(1);
  const endpoint =
    category === "airing-today"
      ? AIRING_TODAY_ENDPOINT
      : category === "on-the-air"
        ? ON_THE_AIR_ENDPOINT
        : category === "popular"
          ? POPULAR_TV_ENDPOINT
          : TOP_RATED_TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(endpoint, { page });

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path ?? IMAGE_PLACEHOLDER),
    primaryText: result.original_name,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <LinkGroup
          options={[
            { label: "Airing Today", to: "/tv/category/airing-today" },
            { label: "On The Air", to: "/tv/category/on-the-air" },
            { label: "Popular", to: "/tv/category/popular" },
            { label: "Top Rated", to: "/tv/category/top-rated" },
          ]}
        />
      </div>
      <ImageGrid images={gridData} onClick={(image) => navigate(`/tv/${image.id}/summary`)} />
      <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      <Outlet />
    </section>
  );
};
