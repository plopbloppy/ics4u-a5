import type { ReactNode } from "react";
import { UserContext } from "@/context";
import { CART_KEY, FAVORITES_KEY, GENRES_KEY, type Genre, type ImageCell, USERNAME_KEY } from "@/core";
import { useLocalStorage } from "@/hooks";

type UserProviderProps = {
  children: ReactNode;
};

export const UserProvider = ({ children }: UserProviderProps) => {
  const [userName, setUserName] = useLocalStorage<string, string>(USERNAME_KEY, "User");
  const [favorites, setFavorites] = useLocalStorage<Map<number, ImageCell>, [number, ImageCell][]>(FAVORITES_KEY, new Map(), {
    deserialize: (entries) => new Map(entries),
    serialize: (map) => Array.from(map.entries()),
  });

  const [cart, setCart] = useLocalStorage<Map<number, ImageCell>, [number, ImageCell][]>(CART_KEY, new Map(), {
    deserialize: (entries) => new Map(entries),
    serialize: (map) => Array.from(map.entries()),
  });

  const [genres, setGenres] = useLocalStorage<Map<number, Genre>, [number, Genre][]>(GENRES_KEY, new Map(), {
    deserialize: (entries) => new Map(entries),
    serialize: (map) => Array.from(map.entries()),
  });

  const toggleFavorite = (image: ImageCell) => {
    setFavorites((prev) => {
      const cloned = new Map(prev);

      if (cloned.has(image.id)) {
        cloned.delete(image.id);
      } else {
        cloned.set(image.id, image);
        setCart((prevCart) => {
          const cart = new Map(prevCart);
          cart.delete(image.id);
          return cart;
        });
      }

      return cloned;
    });
  };

  const toggleCart = (image: ImageCell) => {
    setCart((prev) => {
      const cloned = new Map(prev);

      if (cloned.has(image.id)) {
        cloned.delete(image.id);
      } else {
        cloned.set(image.id, image);
        setFavorites((prevFavorites) => {
          const favorites = new Map(prevFavorites);
          favorites.delete(image.id);
          return favorites;
        });
      }

      return cloned;
    });
  };

  const toggleGenres = (genre: Genre) => {
    setGenres((prev) => {
      const cloned = new Map(prev);

      if (cloned.has(genre.id) && cloned.get(genre.id)?.media === genre.media) {
        cloned.delete(genre.id);
      } else {
        cloned.set(genre.id, genre);
      }

      return cloned;
    });
  };

  return (
    <UserContext.Provider
      value={{
        cart,
        favorites,
        genres,
        prevUserName: userName,
        setUserName,
        toggleCart,
        toggleFavorite,
        toggleGenres,
        userName,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
