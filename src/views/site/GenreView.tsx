import { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { ImageGrid, ImageOverlay, LinkGroup, Pagination } from "@/components";
import {
  calculatePrice,
  DISCOVER_ENDPOINT,
  favoriteAction,
  GENRE_MAP,
  getImageUrl,
  type ImageCell,
  type Media,
  type MediaResponse,
} from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const GenreView = () => {
  const navigate = useNavigate();
  const { category, genre } = useParams() as { category: Media; genre: string };
  const { favorites, toggleFavorite } = useUserContext();
  const [page, setPage] = useState<number>(1);
  const genreOptions = Object.keys(category === "movie" ? GENRE_MAP.movie : GENRE_MAP.tv).map((genre) => ({
    label: genre.charAt(0).toUpperCase() + genre.slice(1),
    to: `/genre/${category}/${genre}`,
  }));

  const { data } = useTmdb<MediaResponse>(`${DISCOVER_ENDPOINT}/${category}`, {
    page,
    // biome-ignore lint/suspicious/noExplicitAny: <GENRE_MAP is an index type so any is used here>
    with_genres: (GENRE_MAP as any)[category][genre],
  });

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title ?? result.original_name,
    secondaryText: category === "movie" && result.release_date ? `$${calculatePrice(result.release_date)}` : undefined,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <LinkGroup
          options={[
            { label: "Movies", match: "genre/movie/:genre", to: "/genre/movie/action" },
            { label: "TV", match: "genre/tv/:genre", to: "/genre/tv/action" },
          ]}
        />
      </div>
      <LinkGroup options={genreOptions} />
      {category === "movie" ? (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${category}/${image.id}/summary`)}>
          {(image) => (
            <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
          )}
        </ImageGrid>
      ) : (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${category}/${image.id}/summary`)} />
      )}
      <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      <Outlet />
    </section>
  );
};
