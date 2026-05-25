import { BsCart } from "react-icons/bs";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { LinkGroup, Modal } from "@/components";
import { getBackdropUrl, getImageUrl, ICON_SIZE, type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
import { useTmdb, useUserContext } from "@/hooks";

export const MovieView = () => {
  const { cart, toggleCart } = useUserContext();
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
          <div className="grid min-h-0 grid-rows-[auto_1fr]">
            <div className="space-y-4">
              <div className="items-left flex flex-col justify-between">
                <h1 className="font-bold text-3xl">{data.title ?? data.name}</h1>
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-blue-400 text-md">{data.tagline}</h2>
                </div>
              </div>

              {category === "movie" && (
                <button
                  className="rounded-full p-2 transition hover:bg-black/40"
                  onClick={() =>
                    toggleCart({
                      id: data.id,
                      imageUrl: getImageUrl(data.poster_path),
                      primaryText: data.title ?? data.name,
                      secondaryText: data.release_date ?? data.first_air_date,
                    })
                  }
                >
                  {cart.has(data.id) ? (
                    <BsCart className="text-blue-500" size={ICON_SIZE} />
                  ) : (
                    <BsCart className="fill-white" size={ICON_SIZE} />
                  )}
                </button>
              )}

              <div className="border-black border-b pb-3">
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

            <div className="min-h-0 overflow-y-auto pt-4">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
