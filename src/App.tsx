import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layouts";
import {
  CreditsView,
  ErrorView,
  GenreView,
  HomeView,
  MoviesView,
  MovieView,
  ReviewsView,
  SearchView,
  SeasonsView,
  TelevisionView,
  TrailersView,
  TrendingView,
} from "@/views";
import { SummaryView } from "./views/modal/SummaryView";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/" />
      <Route element={<MainLayout />}>
        <Route element={<MoviesView />} path="/movie/category/:category" />
        <Route element={<TelevisionView />} path="/tv/category/:category" />
        <Route element={<TrendingView />} path="/trending/:category" />
        <Route element={<GenreView />} path="/genre/:category/:genre" />

        <Route element={<SearchView />} path="/search" />
        <Route element={<MovieView />} path="/:category/:id">
          <Route element={<SummaryView />} path="summary" />
          <Route element={<CreditsView />} path="credits" />
          <Route element={<TrailersView />} path="trailers" />
          <Route element={<ReviewsView />} path="reviews" />
          <Route element={<SeasonsView />} path="seasons" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
