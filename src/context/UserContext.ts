import { createContext } from "react";
import type { ImageCell } from "@/core";

export type UserContextType = {
  userName: string;
  prevUserName: string;
  favorites: Map<number, ImageCell>;
  cart: Map<number, ImageCell>;
  preferences: { movie: string[]; tv: string[] };
  setUserName: (userName: string) => void;
  toggleFavorite: (image: ImageCell) => void;
  toggleCart: (image: ImageCell) => void;
  setCart: (cart: Map<number, ImageCell>) => void;
  setPreferences: (preferences: { movie: string[]; tv: string[] }) => void;
};

export const UserContext = createContext<UserContextType | undefined>(undefined);
