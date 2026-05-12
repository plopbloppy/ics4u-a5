import { useNavigate } from "react-router-dom";
import { Button, ImageGrid } from "@/components";
import { getImageUrl } from "@/core";
import { NOW_PLAYING_ENDPOINT } from "@/core/constants/constants";
import type { ImageCell, MediaResponse } from "@/core/types/types";
import { useTmdb } from "@/hooks";

export const HomeView = () => {
  const navigate = useNavigate();
  const { data } = useTmdb<MediaResponse>(NOW_PLAYING_ENDPOINT, {});

  const gridData: ImageCell[] = (data?.results.slice(0, 5) ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  return (
    <div className="flex min-h-screen flex-col bg-gray-900 text-white">
      <main className="mx-auto flex max-w-7xl flex-1 flex-col items-center justify-center px-4">
        <section className="space-y-8 text-center">
          <h1 className="font-bold text-5xl tracking-tight">TMDB Explorer</h1>
          <p className="text-gray-400 text-lg">Explore movies and discover people using a fast, modern interface.</p>
          <Button onClick={() => navigate("/movie/category/now-playing")}>Enter</Button>
          <ImageGrid images={gridData}></ImageGrid>
        </section>
      </main>
    </div>
  );
};
