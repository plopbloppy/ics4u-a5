import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ImageGrid, Pagination } from "@/components";
import { getImageUrl, IMAGE_PLACEHOLDER, SEARCH_ENDPOINT, type SearchResponse } from "@/core";
import { useDebounce, useTmdb } from "@/hooks";

export const SearchView = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState<number>(1);
  const [searchparams] = useSearchParams();
  const query = searchparams.get("q") ?? "";
  const type = searchparams.get("type") ?? "movie";
  const debouncedQuery = useDebounce(query, 500);
  const { data } = useTmdb<SearchResponse>(`${SEARCH_ENDPOINT}/${type}`, { page, query: debouncedQuery });

  useEffect(() => {
    setPage(1);
  }, []);

  const gridData = (data?.results ?? []).map((result) => ({
    id: result.id,

    // Search is not working bc the tmbd link keeps getting added to the image placeholder link. 
    imageUrl: getImageUrl(
      result.poster_path !== null
        ? getImageUrl(result.poster_path)
        : result.profile_path !== null
          ? getImageUrl(result.profile_path)
          : IMAGE_PLACEHOLDER,
    ),
    primaryText: result.title ?? result.name,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="mx-auto max-w-300 space-y-5 p-10">
      <h1 className="text-left font-bold text-3xl">Search for: {query}</h1>
      <ImageGrid
        images={gridData}
        onClick={(image) => {
          navigate(`/${type}/${image.id}/summary`);
        }}
      />
      {data.results.length ? (
        <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
      ) : (
        <p className="text-center text-gray-400">No search results found</p>
      )}
    </section>
  );
};
