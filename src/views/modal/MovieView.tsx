import { Outlet, useNavigate, useParams } from "react-router-dom";
import { ImageOverlay, LinkGroup, Modal } from "@/components";
import { calculatePrice, cartAction, getBackdropUrl, getImageUrl, type MediaResponse, MOVIE_ENDPOINT, TV_ENDPOINT } from "@/core";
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
        <img alt={data.title ?? data.name} className="h-56 w-full rounded-2xl object-cover" src={getBackdropUrl(data.backdrop_path)} />

        <div className="grid min-h-0 grid-cols-[auto_1fr] gap-6 p-6">
          <div className="relative w-fit">
            <img alt={data.title ?? data.name} className="w-52 rounded-xl object-cover" src={getImageUrl(data.poster_path)} />
          </div>

          <div className="grid min-h-0 grid-rows-[auto_1fr] gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h1 className="font-bold text-3xl">{data.title ?? data.name}</h1>

                {category === "movie" && (
                  <div className="relative -translate-x-10 -translate-y-6">
                    <ImageOverlay
                      actions={[cartAction((image) => cart.has(image.id), toggleCart)]}
                      image={{
                        id: data.id,
                        imageUrl: getImageUrl(data.poster_path),
                        media: category,
                        primaryText: data.title ?? data.name,
                        secondaryText:
                          category === "movie" && data.release_date ? `$${calculatePrice(data.release_date)}` : data.first_air_date,
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <h2 className="font-bold text-blue-400 text-md">{data.tagline}</h2>

                {category === "movie" && (
                  <p className="whitespace-nowrap font-semibold text-blue-400 text-lg">${calculatePrice(data.release_date)}</p>
                )}
              </div>
            </div>

            <div className="grid min-h-0 grid-rows-[auto_1fr] gap-4">
              <div className="border-white/10 border-b pb-3">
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

              <div className="-mt-2 min-h-0 overflow-y-auto">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
