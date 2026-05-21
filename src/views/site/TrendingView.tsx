import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ButtonGroup, ImageGrid, LinkGroup } from "@/components";
import type { MediaResponse } from "@/core";
import { getImageUrl, TRENDING_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const TrendingView = () => {
  const navigate = useNavigate();
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const interval = searchParams.get("interval") || "day";
  const { data } = useTmdb<MediaResponse>(`${TRENDING_ENDPOINT}/${category}/${interval}`, { time_window: interval });

  const gridData = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title ?? result.original_name,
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
      <ImageGrid images={gridData} onClick={(image) => navigate(`/${category}/${image.id}/summary`)} />
    </section>
  );
};
