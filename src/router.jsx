import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import {
  MainPage,
  CategoriesPage,
  CharacterDetail,
  LocationDetail,
  EpisodeDetail,
  Login,
  NotFound,
} from "./pages";
import { ProtectedRoute } from "./components";
import { Layout } from "./components";
import "./App.css";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<MainPage />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/characters"
          element={<CategoriesPage type="characters" />}
        />
        <Route
          path="/locations"
          element={<CategoriesPage type="locations" />}
        />
        <Route path="/episodes" element={<CategoriesPage type="episodes" />} />

        <Route path="/characters/:id" element={<CharacterDetail />} />
        <Route path="/locations/:id" element={<LocationDetail />} />
        <Route path="/episodes/:id" element={<EpisodeDetail />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  )
);
