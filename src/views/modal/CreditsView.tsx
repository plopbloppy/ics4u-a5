import { useNavigate, useParams } from "react-router-dom";
import { ImageGrid } from "@/components";
import { type CreditsResponse, getImageUrl, IMAGE_PLACEHOLDER, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const CreditsView = () => {
  const navigate = useNavigate();
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<CreditsResponse>(`${endpoint}/${id}/credits`, {});

  const gridData = (data?.cast ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.profile_path !== null ? result.profile_path : IMAGE_PLACEHOLDER),
    primaryText: result.name,
    secondaryText: result.character,
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
      <section className="px-2">
        <h2 className="mb-6 font-bold text-2xl">Credits</h2>
        {data.cast.length ? (
          <ImageGrid images={gridData} onClick={(image) => navigate(`/person/${image.id}`)} />
        ) : (
          <p className="text-center text-gray-400">No credits available.</p>
        )}
      </section>
  );
};
