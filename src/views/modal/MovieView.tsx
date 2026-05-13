import { FaCalendarAlt } from "react-icons/fa";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { LinkGroup, Modal } from "@/components";
import { getImageUrl, type MediaResponse, MOVIE_ENDPOINT, ORIGINAL_IMAGE_BASE_URL, TV_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const MovieView = () => {
  const navigate = useNavigate();
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(`${endpoint}/${id}`, {});

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <Modal onClick={() => navigate(-1)}>
      <div className="space-y-6 p-6">
        <div
          className="h-105 rounded-2xl bg-center bg-cover"
          style={{
            backgroundImage: `url(${ORIGINAL_IMAGE_BASE_URL}${data.backdrop_path})`,
          }}
        />
        <div className="flex gap-8">
          <img alt={data.title} className="h-82.5 w-55 rounded-xl object-cover" src={getImageUrl(data.poster_path)} />
          <div className="flex-1 space-y-4">
            <h1 className="font-bold text-3xl">{data.title ?? data.name}</h1>
            <p className="flex items-center gap-2 text-gray-400">
              <FaCalendarAlt />
              {data.release_date ?? data.first_air_date}
            </p>
            {category === "tv" && (
              <p className="text-gray-400">
                {data.number_of_seasons} Seasons - {data.number_of_episodes} Episodes
              </p>
            )}
            <p className="text-gray-300">{data.overview}</p>
            <LinkGroup
              options={[
                { label: "Summary", to: "summary" },
                ...(category === "tv" ? [{ label: "Seasons", to: "seasons" }] : []),
                { label: "Credits", to: "credits" },
                { label: "Trailers", to: "trailers" },
                { label: "Reviews", to: "reviews" },
              ]}
            />
          </div>
        </div>
        <Outlet />
      </div>
    </Modal>
  );
};
