import { Outlet, useNavigate, useParams } from "react-router-dom";
import { Button, DetailItem, LinkGroup } from "@/components";
import type { PersonResponse } from "@/core";
import { IMAGE_BASE_URL, PERSON_ENDPOINT } from "@/core";
import { useTmdb } from "@/hooks";

export const PersonView = () => {
  const navigate = useNavigate();
  const { person } = useParams();
  const { data } = useTmdb<PersonResponse>(`${PERSON_ENDPOINT}/${person}`, {});

  if (!data) {
    return <p className="text-center text-gray-400">Loading...</p>;
  }

  return (
    <section>
      <div className="space-y-6 p-6">
        <div className="flex gap-8">
          <img alt={data.name} className="h-82.5 w-55 rounded-xl object-cover" src={`${IMAGE_BASE_URL}${data.profile_path}`} />
          <Button onClick={() => navigate(-1)}>← Back</Button>
          <div className="flex-1 space-y-4">
            <h1 className="font-bold text-3xl">{data.name}</h1>

            <DetailItem label="Place of Birth" value={data.place_of_birth ?? "N/A"} />
            <DetailItem label="Born" value={data.birthday ?? "N/A"} />
            <DetailItem label="Died" value={data.deathday ?? "N/A"} />
            <DetailItem label="Known For" value={data.known_for_department ?? "N/A"} />

            <p className="text-gray-300">{data.biography}</p>
            <LinkGroup
              options={[
                { label: "Career", to: "career" },
                { label: "Images", to: "images" },
              ]}
            />
          </div>
        </div>
      </div>
      <Outlet />
    </section>
  );
};
