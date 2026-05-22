import { FaCalendarAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { Button, ImageGrid } from "@/components";
import { getImageUrl, IMAGE_PLACEHOLDER, type ImageCell, type SeasonsResponse, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const EpisodeView = () => {
  const navigate = useNavigate();
  const { id, season } = useParams();
  const { data } = useTmdb<SeasonsResponse>(`${TV_ENDPOINT}/${id}/season/${season}`, {});

  const gridData: ImageCell[] = (data?.episodes ?? []).map((episode) => ({
    id: episode.id,
    imageUrl: getImageUrl(episode.still_path ?? IMAGE_PLACEHOLDER),
    primaryText: `Ep ${episode.episode_number}: ${episode.name}`,
    secondaryText: episode.air_date,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="px-2">
      <div className="flex-1 space-y-4">
        <Button onClick={() => navigate(-1)}>← Back</Button>
        <h1 className="font-bold text-3xl">Season {season}</h1>
        <p className="flex items-center gap-2 text-gray-400">
          <FaCalendarAlt />
          {data.air_date}
        </p>
        <p className="text-gray-300">{data.overview}</p>
        <h1 className="mb-6 font-bold text-2xl">Episodes</h1>
        {data.episodes.length ? <ImageGrid images={gridData} /> : <p className="text-center text-gray-400">No episodes available.</p>}
      </div>
    </section>
  );
};
