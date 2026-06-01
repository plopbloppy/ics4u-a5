import { useState } from "react";
import { BsCart } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { GoGear } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { ButtonGroup, LinkGroup, SearchBar } from "@/components/index";
import { ICON_SIZE, type Media, RATE_LIMIT_DELAY } from "@/core";
import { useDebounce, useUserContext } from "@/hooks";

export const Header = () => {
  const navigate = useNavigate();
  const { userName, cart, favorites } = useUserContext();
  const [query, setQuery] = useState<string>("");
  const [type, setType] = useState<string>("movie");
  const debouncedQuery = useDebounce(query, RATE_LIMIT_DELAY);

  return (
    <header className="w-full bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="flex items-start justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-8">
              <h1 className="whitespace-nowrap font-bold text-2xl text-white">TMDB Explorer</h1>

              <LinkGroup
                options={[
                  { label: "Movies", match: "/movie/category/:category", to: "/movie/category/now-playing" },
                  { label: "TV", match: "tv/category/:category", to: "/tv/category/airing-today" },
                  { label: "Trending", match: "trending/:category", to: "/trending/movie" },
                  { label: "Genre", match: "genre/:category/:genre", to: "/genre/movie/action" },
                ]}
              />
            </div>

            <h2 className="font-bold text-3xl text-white tracking-tight">
              Welcome, <span className="text-blue-500">{userName}</span>
            </h2>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <SearchBar
                onChange={(q) => {
                  setQuery(q);
                  navigate(`/search?q=${q}&type=${type}`);
                }}
                value={query}
              />

              <ButtonGroup
                onClick={(t) => {
                  setType(t as Media);
                  navigate(`/search?q=${debouncedQuery}&type=${t}`);
                }}
                options={[
                  { label: "Movies", value: "movie" },
                  { label: "TV", value: "tv" },
                  { label: "Person", value: "person" },
                ]}
                value={type}
              />
            </div>

            <div className="flex items-center gap-2">
              <button className="relative rounded-full p-2 hover:bg-gray-700" onClick={() => navigate("/favorites")}>
                <FaRegHeart size={ICON_SIZE} />
                {favorites.size !== 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                    {favorites.size}
                  </span>
                )}
              </button>

              <button className="relative rounded-full p-2 hover:bg-gray-700" onClick={() => navigate("/cart")}>
                <BsCart size={ICON_SIZE} />
                {cart.size !== 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                    {cart.size}
                  </span>
                )}
              </button>

              <button className="relative rounded-full p-2 hover:bg-gray-700" onClick={() => navigate("/settings")}>
                <GoGear size={ICON_SIZE} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 border-white/10 border-b" />
      </div>
    </header>
  );
};
