import { useParams } from "react-router-dom";
import { type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const TrailersView = () => {
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(`${endpoint}/${id}`, { append_to_response: "videos" });

  const trailerVideo =
    data?.videos?.results.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.name?.toLowerCase().includes("official")) ||
    data?.videos?.results.find((v) => v.site === "YouTube" && v.type === "Trailer");

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="space-y-5 p-5">
      {trailerVideo ? (
        <div className="h-63 w-md">
          <iframe
            allowFullScreen
            className="h-full w-full rounded-xl"
            src={`https://www.youtube.com/embed/${trailerVideo.key}`}
            title="Movie Trailer"
          />
        </div>
      ) : (
        <p className="text-left text-gray-400">No trailers available.</p>
      )}
    </section>
  );
};
