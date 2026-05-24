import { Route, Routes } from "react-router-dom";
import { MainLayout } from "@/layouts";
import {
  CareerView,
  CartView,
  CreditsView,
  EpisodeView,
  ErrorView,
  FavoritesView,
  GenreView,
  HomeView,
  ImagesView,
  MoviesView,
  MovieView,
  PersonView,
  ReviewsView,
  SearchView,
  SeasonsView,
  SettingsView,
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
        <Route element={<PersonView />} path="/person/:person">
          <Route element={<CareerView />} path="career" />
          <Route element={<ImagesView />} path="images" />
        </Route>
        <Route element={<SearchView />} path="/search" />
        <Route element={<FavoritesView />} path="/favorites" />
        <Route element={<CartView />} path="/cart" />
        <Route element={<SettingsView />} path="/settings" />
        <Route element={<MovieView />} path="/:category/:id">
          <Route element={<SummaryView />} path="summary" />
          <Route element={<CreditsView />} path="credits" />
          <Route element={<TrailersView />} path="trailers" />
          <Route element={<ReviewsView />} path="reviews" />
          <Route element={<SeasonsView />} path="seasons" />
          <Route element={<EpisodeView />} path="season/:season" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
