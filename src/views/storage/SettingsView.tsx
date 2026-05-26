import { useState } from "react";
import { Button } from "@/components";
import { GENRE_MAP } from "@/core";
import { useUserContext } from "@/hooks";

export const SettingsView = () => {
  const { userName, prevUserName, setUserName, preferences, setPreferences } = useUserContext();
  const [value, setValue] = useState(userName);
  const [error, setError] = useState("");
  const movie = Object.entries(GENRE_MAP.movie);
  const tv = Object.entries(GENRE_MAP.tv);

  return (
    <section className="mx-auto max-w-7xl space-y-5 p-5">
      <h1 className="font-bold text-3xl">Settings</h1>
      <div className="max-w-md space-y-4 rounded-2xl border border-gray-700 bg-gray-900 p-6">
        <div>
          <h2 className="font-semibold text-lg">Profile</h2>
          <p className="text-gray-400 text-sm">Update your display profile</p>
        </div>
        <div className="space-y-2">
          <label className="text-gray-300 text-sm">Username</label>
          <input
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
            placeholder="Enter your name"
            type="text"
            value={value}
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
        <div className="flex justify-end gap-2">
          <Button onClick={() => setValue(prevUserName)} variant="red">
            Reset
          </Button>
          <Button
            onClick={() => {
              const trimmed = value.trim();

              if (!trimmed) {
                setError("Username cannot be empty");
                return;
              } else {
                setUserName(trimmed);
                setError("");
              }
            }}
          >
            Save
          </Button>
        </div>
      </div>

      <div className="max-w-md space-y-4 rounded-2xl border border-gray-700 bg-gray-900 p-6">
        <div>
          <h2 className="font-semibold text-lg">Preferences</h2>
          <p className="text-gray-400 text-sm">Choose genres you like</p>
        </div>
        <div className="space-3">
          <h3 className="font-semibold text-gray-300 text-md">Movies</h3>
          {movie.map(([genre, id]) => (
            <div key={id}>
              <label>
                <input
                  checked={preferences.movie.includes(genre)}
                  onChange={() =>
                    setPreferences({
                      // spreads the array and adds it if it doesn't exist, otherwise filters it out
                      ...preferences,
                      movie: preferences.movie.includes(genre)
                        ? preferences.movie.filter((g) => g !== genre)
                        : [...preferences.movie, genre],
                    })
                  }
                  type="checkbox"
                />
                {` ${genre.charAt(0).toUpperCase() + genre.slice(1)}`}
              </label>
            </div>
          ))}

          <h3 className="font-semibold text-gray-300 text-md">TV</h3>
          {tv.map(([genre, id]) => (
            <div key={id}>
              <label>
                <input
                  checked={preferences.tv.includes(genre)}
                  onChange={() =>
                    setPreferences({
                      ...preferences,
                      tv: preferences.tv.includes(genre) ? preferences.tv.filter((g) => g !== genre) : [...preferences.tv, genre],
                    })
                  }
                  type="checkbox"
                />
                {` ${genre.charAt(0).toUpperCase() + genre.slice(1)}`}
              </label>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
