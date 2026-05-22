import { useParams } from "react-router-dom";
import { ImageGrid } from "@/components";
import { getImageUrl, type ImageCell, type SeasonsResponse, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const EpisodeView = () => {
  const { id, season } = useParams();
  const { data } = useTmdb<SeasonsResponse>(`${TV_ENDPOINT}/${id}/season/${season}`, {});

  const gridData: ImageCell[] = (data?.episodes ?? []).map((episode) => ({
    id: episode.id,
    imageUrl: getImageUrl(episode.still_path),
    primaryText: `Ep ${episode.episode_number}: ${episode.name}`,
    secondaryText: episode.air_date,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="space-y-5 p-5">
      <div className="flex-1 space-y-4">
        <h1 className="font-bold text-3xl">Season {season} Episodes</h1>
        {data.episodes.length ? <ImageGrid images={gridData} /> : <p className="text-center text-gray-400">No episodes available.</p>}
      </div>
    </section>
  );
};
