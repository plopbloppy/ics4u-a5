import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ImageGrid, ImageOverlay, Pagination } from "@/components";
import { favoriteAction, getImageUrl, type ImageCell, RATE_LIMIT_DELAY, SEARCH_ENDPOINT, type SearchResponse } from "@/core";
import { useDebounce, useTmdb, useUserContext } from "@/hooks";

export const SearchView = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useUserContext();
  const [page, setPage] = useState<number>(1);
  const [searchparams] = useSearchParams();
  const query = searchparams.get("q") ?? "";
  const type = searchparams.get("type") ?? "movie";
  const debouncedQuery = useDebounce(query, RATE_LIMIT_DELAY);
  const { data } = useTmdb<SearchResponse>(`${SEARCH_ENDPOINT}/${type}`, { page, query: debouncedQuery });
  const prevQuery = useRef(query);
  const prevType = useRef(type);

  useEffect(() => {
    if (prevQuery.current !== query || prevType.current !== type) {
      setPage(1);
      prevQuery.current = query;
      prevType.current = type;
    }
  }, [query, type]);

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path ?? result.profile_path),
    primaryText: result.title ?? result.name,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-10">
      <h1 className="text-left font-bold text-3xl">Search for: {query}</h1>

      {type === "movie" ? (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${type}/${image.id}/summary`)}>
          {(image) => (
            <ImageOverlay actions={[favoriteAction((image: ImageCell) => favorites.has(image.id), toggleFavorite)]} image={image} />
          )}
        </ImageGrid>
      ) : (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/${type}/${image.id}/summary`)} />
      )}

      {data.results.length ? (
        <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      ) : (
        <p className="text-center text-gray-400">No search results found</p>
      )}
    </section>
  );
};
