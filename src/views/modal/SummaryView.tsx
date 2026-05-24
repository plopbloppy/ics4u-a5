import { Outlet, useParams } from "react-router-dom";
import { DetailItem } from "@/components";
import { type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const SummaryView = () => {
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(`${endpoint}/${id}`, {});
  const genres = data?.genres?.map((genre) => genre.name).join(", ") ?? "N/A";

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="space-y-5 p-5">
      <p className="text-gray-300 leading-relaxed">{data.overview}</p>
      {category === "movie" ? (
        <div className="grid grid-cols-2 gap-4 pt-2">
          <DetailItem label="Release" value={data.release_date} />
          <DetailItem
            label="Runtime"
            value={`${data.runtime < 60 ? `0h ${data.runtime}min` : `${Math.trunc(data.runtime / 60)}h  ${data.runtime % 60}min`}`}
          />
          <DetailItem label="Genres" value={genres} />
          <DetailItem label="Rating" value={`${Math.round(data.vote_average * 10)}%`} />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 pt-2">
          <DetailItem label="Release" value={data.first_air_date} />
          <DetailItem label="Status" value={data.status} />
          <DetailItem label="Seasons" value={data.number_of_seasons} />
          <DetailItem label="Episodes" value={data.number_of_episodes} />
        </div>
      )}
      <div className="mt-8 w-full">
        <Outlet />
      </div>
    </section>
  );
};
