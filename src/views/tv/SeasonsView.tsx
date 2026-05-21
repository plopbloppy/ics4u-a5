import { useNavigate, useParams } from "react-router-dom";
import { ImageGrid, Modal } from "@/components";
import { getImageUrl, IMAGE_PLACEHOLDER, type SeasonsResponse, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const SeasonsView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useTmdb<SeasonsResponse>(`${TV_ENDPOINT}/${id}`, {});

  const gridData = (data?.seasons ?? []).map((season) => ({
    id: season.id,
    imageUrl: getImageUrl(season.poster_path ?? IMAGE_PLACEHOLDER),
    primaryText: season.name,
    secondaryText: season.air_date,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <Modal onClick={() => navigate(-1)}>
      <section className="px-2">
        <h2 className="mb-6 font-bold text-2xl">Seasons</h2>
        {data.seasons.length ? (
          <ImageGrid
            images={gridData.filter((season) => season.primaryText !== "Specials")}
            onClick={(image) => {
              const season = data?.seasons.find((s) => s.id === Number(image.id));
              navigate(`/tv/${id}/season/${season?.season_number}`);
            }}
          />
        ) : (
          <p className="text-center text-gray-400">No seasons available.</p>
        )}
      </section>
    </Modal>
  );
};
