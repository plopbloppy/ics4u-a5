import { useParams } from "react-router-dom";
import { ImageGrid } from "@/components";
import { getImageUrl, type ImageCell, PERSON_ENDPOINT, type PersonResponse } from "@/core";
import { useTmdb } from "@/hooks";

export const ImagesView = () => {
  const { person } = useParams();
  const { data } = useTmdb<PersonResponse>(`${PERSON_ENDPOINT}/${person}/images`, {});

  const gridData: ImageCell[] = (data?.profiles ?? []).map((profiles) => ({
    id: 0,
    imageUrl: getImageUrl(profiles.file_path),
    primaryText: "",
  }));

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section className="px-2">
      <h2 className="mb-6 font-bold text-2xl">Images</h2>
      {data.profiles.length ? <ImageGrid images={gridData} /> : <p className="text-center text-gray-400">No images available.</p>}
    </section>
  );
};
