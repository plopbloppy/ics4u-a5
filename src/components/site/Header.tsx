import { useEffect, useState } from "react";
import { BsCart } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { GoGear } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import { ButtonGroup, LinkGroup, SearchBar } from "@/components/index";
import { ICON_SIZE } from "@/core";
import { useDebounce, useUserContext } from "@/hooks";

export const Header = () => {
  const navigate = useNavigate();
  const { userName, favorites } = useUserContext();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("movie");
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      navigate(`/search?q=${debouncedQuery}&type=${type}`);
    }
  }, [debouncedQuery, type, navigate]);

  return (
    <header>
      <nav className="flex h-30 items-center gap-6 bg-gray-900 p-4">
        <h1 className="font-bold text-2xl text-white-900">TMDB Explorer</h1>
        <div className="font-bold text-3xl text-white-800">
          <h1>Welcome, {userName}</h1>
        </div>
        <div className="flex items-center gap-4">
          <LinkGroup
            options={[
              { label: "Movies", match: "/movie/category/:category", to: "/movie/category/now-playing" },
              { label: "TV", match: "tv/category/:category", to: "/tv/category/airing-today" },
              { label: "Trending", match: "trending/:category", to: "/trending/movie" },
              { label: "Genre", match: "genre/:category/:genre", to: "/genre/movie/action" },
            ]}
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <SearchBar onChange={(query) => setQuery(query)} value={query} />
          <ButtonGroup
            onClick={(type) => setType(type)}
            options={[
              { label: "Movies", value: "movie" },
              { label: "TV", value: "tv" },
              { label: "Person", value: "person" },
            ]}
            value={type}
          />
          <div className="flex items-center">
            <h1 className="mr-4 text-gray-300 text-xl">{userName}</h1>
            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/favorites")}>
              <FaRegHeart size={ICON_SIZE} />
              {favorites.size > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                  {favorites.size}
                </span>
              )}
            </button>
            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/cart")}>
              <BsCart size={ICON_SIZE} />
              {favorites.size > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px] text-white">
                  {favorites.size}
                </span>
              )}
            </button>
            <button className="relative rounded-full p-2 transition hover:bg-gray-700" onClick={() => navigate("/settings")}>
              <GoGear size={ICON_SIZE} />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};
