import { Outlet, useNavigate, useParams } from "react-router-dom";
import { Modal } from "@/components";
import { type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const SummaryView = () => {
  const navigate = useNavigate();
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(`${endpoint}/${id}`, {});

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <Modal onClick={() => navigate(-1)}>
      <section className="space-y-6 p-6">
        <p className="text-gray-300">{data.overview}</p>
        <p className="flex items-center gap-2 text-gray-400">Release</p>
        <p className="font-bold text-gray-300">{data.release_date ?? data.first_air_date}</p>

        {category === "movie" ? (
          <>
            <p className="flex items-center gap-2 text-gray-400">Runtime</p>
            <p className="font-bold text-gray-300">
              {data.runtime < 60 ? `0h ${data.runtime}min` : `${Math.round(data.runtime / 60)}h  ${data.runtime % 60}min`}
            </p>
            <p className="flex items-center gap-2 text-gray-400">Genres</p>
            {/* Fix this later */}
            {/* <p className="font-bold text-gray-300">{data.genres.stringify}</p> */}
            <p className="flex items-center gap-2 text-gray-400">Rating</p>
            <p className="font-bold text-gray-300">{Math.round(data.vote_average * 10)}%</p>
          </>
        ) : (
          <>
            <p className="flex items-center gap-2 text-gray-400">Status</p>
            <p className="font-bold text-gray-300">{data.status}</p>
            <p className="flex items-center gap-2 text-gray-400">Seasons</p>
            <p className="font-bold text-gray-300">{data.number_of_seasons}</p>
            <p className="flex items-center gap-2 text-gray-400">Episodes</p>
            <p className="font-bold text-gray-300">{data.number_of_episodes}</p>
          </>
        )}
        <Outlet />
      </section>
    </Modal>
  );
};
