import { useEffect, useState } from "react";
import { CiHeart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { ButtonGroup, LinkGroup, SearchBar } from "@/components/index";
import { useDebounce } from "@/hooks";

export const Header = () => {
  const navigate = useNavigate();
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
      <nav className="flex h-30 items-center gap-6 bg-gray-800 p-4">
        <h1 className="font-bold text-2xl text-white-900">TMDB Explorer</h1>
        <div className="font-bold text-3xl text-white-800">
          <h1>Welcome, User</h1>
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
          <CiHeart onClick={() => navigate(`/favorites`)} />
        </div>
      </nav>
    </header>
  );
};
