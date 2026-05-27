import { useNavigate, useParams } from "react-router-dom";
import { ImageGrid } from "@/components";
import type { CreditsResponse, ImageCell } from "@/core";
import { getImageUrl, PERSON_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const CareerView = () => {
  const navigate = useNavigate();
  const { person } = useParams();
  const { data } = useTmdb<CreditsResponse>(`${PERSON_ENDPOINT}/${person}/movie_credits`, {});

  const gridData: ImageCell[] = (data?.cast ?? []).map((results) => ({
    id: results.id,
    imageUrl: getImageUrl(results.poster_path),
    primaryText: results.title,
    secondaryText: results.character,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="px-2">
      <h2 className="mb-6 font-bold text-2xl">Career</h2>
      {data.cast.length ? (
        <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/summary`)} />
      ) : (
        <p className="text-center text-gray-400">No career details available.</p>
      )}
    </section>
  );
};
