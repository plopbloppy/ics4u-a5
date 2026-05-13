import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layouts";
import { CreditsView, ErrorView, HomeView, MoviesView, MovieView, SeasonsView, TelevisionView } from "@/views";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<MoviesView />} path="/movie/category/:category" />
        <Route element={<TelevisionView />} path="/tv/category/:category" />
        <Route element={<MovieView />} path="/:category/:id">
          <Route element={<CreditsView />} path="credits" />
          <Route element={<SeasonsView />} path="seasons" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
