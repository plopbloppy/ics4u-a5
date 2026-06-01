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
    <section className="mx-auto max-w-7xl p-6">
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="flex shrink-0 flex-col gap-4">
          <img alt={data.name} className="h-82.5 w-55 rounded-xl object-cover shadow-lg" src={`${IMAGE_BASE_URL}${data.profile_path}`} />

          <Button onClick={() => navigate(-1)}>← Back</Button>
        </div>

        <div className="flex-1">
          <h1 className="mb-6 font-bold text-4xl">{data.name}</h1>

          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <DetailItem label="Place of Birth" value={data.place_of_birth ?? "N/A"} />
            <DetailItem label="Known For" value={data.known_for_department ?? "N/A"} />
            <DetailItem label="Born" value={data.birthday ?? "N/A"} />
            <DetailItem label="Died" value={data.deathday ?? "N/A"} />
          </div>

          <div className="mb-8">
            <h2 className="mb-3 font-semibold text-xl">Biography</h2>
            <p className="text-gray-300 leading-7">{data.biography || "No biography available."}</p>
          </div>

          <LinkGroup
            options={[
              { label: "Career", to: "career" },
              { label: "Images", to: "images" },
            ]}
          />
        </div>
      </div>

      <div className="mt-8">
        <Outlet />
      </div>
    </section>
  );
};
