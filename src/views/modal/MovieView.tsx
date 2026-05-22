import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { LinkGroup, Modal } from "@/components";
import { getBackdropUrl, getImageUrl, ICON_SIZE, type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const MovieView = () => {
  const { favorites, toggleFavorite } = useUserContext();
  const navigate = useNavigate();
  const { id, category } = useParams();
  const endpoint = category === "movie" ? MOVIE_ENDPOINT : TV_ENDPOINT;
  const { data } = useTmdb<MediaResponse>(`${endpoint}/${id}`, {});

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <Modal onClick={() => navigate(-1)}>
      <div className="grid h-full grid-rows-[auto_1fr]">
        <img alt={data.title ?? data.name} className="h-50 w-full rounded-2xl object-cover" src={getBackdropUrl(data.backdrop_path)} />
        <div className="grid min-h-0 grid-cols-[auto_1fr] gap-5 p-5">
          <img alt={data.title ?? data.name} className="w-50 rounded-xl object-cover" src={getImageUrl(data.poster_path)} />
          <div className="space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h1 className="font-bold text-3xl">{data.title ?? data.name}</h1>
              <p className="font-bold text-blue-400">{data.tagline}</p>

              {/* Shows cart button on movie view if it is a movie */}
              {category === "movie" && (
                <button
                  className="rounded-full p-2 transition hover:bg-black/40"
                  // change this to the cart option
                  onClick={() =>
                    toggleFavorite({
                      id: data.id,
                      imageUrl: getImageUrl(data.poster_path),
                      primaryText: data.title ?? data.name,
                    })
                  }
                >
                  {favorites.has(data.id) ? (
                    <FaHeart className="text-blue-500" size={ICON_SIZE} />
                  ) : (
                    <FaRegHeart className="text-white" size={ICON_SIZE} />
                  )}
                </button>
              )}
            </div>
            <LinkGroup
              options={[
                { label: "Summary", to: "summary" },
                ...(category === "tv" ? [{ label: "Seasons", to: "seasons" }] : []),
                { label: "Credits", to: "credits" },
                { label: "Trailers", to: "trailers" },
                { label: "Reviews", to: "reviews" },
              ]}
            />
            <Outlet />
          </div>
        </div>
      </div>
    </Modal>
  );
};
