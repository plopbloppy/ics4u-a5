import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layouts";
import { HomeView, MoviesView } from "@/views";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<MoviesView />} path="/movie/category/:category" />
      </Route>
    </Routes>
  );
};
