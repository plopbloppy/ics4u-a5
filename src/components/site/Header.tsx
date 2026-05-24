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
    <header className="mx-auto max-w-7xl space-y-2 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h1 className="font-bold text-2xl text-white">TMDB Explorer</h1>

            <h2 className="mt-2 font-bold text-3xl text-white tracking-tight">
              Welcome, <span className="text-blue-500">{userName}</span>
            </h2>
          </div>

          <nav className="flex gap-3">
            <LinkGroup
              options={[
                { label: "Movies", match: "/movie/category/:category", to: "/movie/category/now-playing" },
                { label: "TV", match: "tv/category/:category", to: "/tv/category/airing-today" },
                { label: "Trending", match: "trending/:category", to: "/trending/movie" },
                { label: "Genre", match: "genre/:category/:genre", to: "/genre/movie/action" },
              ]}
            />
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <SearchBar
            onChange={(query) => {
              setQuery(query);
              navigate(`/search?q=${query}&type=${type}`);
            }}
            value={query}
          />
          <ButtonGroup
            onClick={(type) => {
              setType(type as Media);
              navigate(`/search?q=${debouncedQuery}&type=${type}`);
            }}
            options={[
              { label: "Movies", value: "movie" },
              { label: "TV", value: "tv" },
              { label: "Person", value: "person" },
            ]}
            value={type}
          />

          <div className="flex items-center gap-2">
            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/favorites")}>
              <FaRegHeart size={ICON_SIZE} />
              {favorites.size !== 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                  {favorites.size}
                </span>
              )}
            </button>

            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/cart")}>
              <BsCart size={ICON_SIZE} />
              {cart.size !== 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                  {cart.size}
                </span>
              )}
            </button>

            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/settings")}>
              <GoGear size={ICON_SIZE} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
