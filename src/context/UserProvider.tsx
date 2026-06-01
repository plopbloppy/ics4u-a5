import type { ReactNode } from "react";
import { UserContext } from "@/context";
import { CART_KEY, FAVORITES_KEY, GENRE_MAP, type ImageCell, PREFERENCES_KEY, USERNAME_KEY } from "@/core";
import { useLocalStorage } from "@/hooks";

type UserProviderProps = {
  children: ReactNode;
};

export const UserProvider = ({ children }: UserProviderProps) => {
  const [userName, setUserName] = useLocalStorage<string, string>(USERNAME_KEY, "User");
  const [preferences, setPreferences] = useLocalStorage<{ movie: string[]; tv: string[] }>(PREFERENCES_KEY, {
    movie: Object.keys(GENRE_MAP.movie),
    tv: Object.keys(GENRE_MAP.tv),
  });

  const [favorites, setFavorites] = useLocalStorage<Map<number, ImageCell>, [number, ImageCell][]>(FAVORITES_KEY, new Map(), {
    // maps can't be directly stored in local storage, serialization -> Map to string array, deserialization -> string array to map
    deserialize: (entries) => new Map(entries),
    serialize: (map) => Array.from(map.entries()),
  });

  const [cart, setCart] = useLocalStorage<Map<number, ImageCell>, [number, ImageCell][]>(CART_KEY, new Map(), {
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

  return (
    <UserContext.Provider
      value={{
        cart,
        favorites,
        preferences,
        prevUserName: userName,
        setCart,
        setPreferences,
        setUserName,
        toggleCart,
        toggleFavorite,
        userName,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
