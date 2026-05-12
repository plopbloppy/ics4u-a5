import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layouts";
import { CreditsView, ErrorView, HomeView, MoviesView, MovieView } from "@/views";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<MoviesView />} path="/movie/category/:category" />
        <Route element={<MovieView />} path="/:category/:id"></Route>
        <Route element={<CreditsView />} path="credits" />
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
