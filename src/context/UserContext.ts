import { createContext } from "react";
import type { Genre, ImageCell } from "@/core";

export type UserContextType = {
  userName: string;
  prevUserName: string;
  favorites: Map<number, ImageCell>;
  cart: Map<number, ImageCell>;
  genres: Map<number, Genre>;
  setUserName: (userName: string) => void;
  toggleFavorite: (image: ImageCell) => void;
  toggleCart: (image: ImageCell) => void;
  toggleGenres: (genre: Genre) => void;
};

export const UserContext = createContext<UserContextType | undefined>(undefined);
