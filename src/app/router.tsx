import {createBrowserRouter} from "react-router";
import {AppShell} from "./AppShell";
import {WorkoutsPage} from "./pages/WorkoutsPage";
import {ProfilePage} from "./pages/ProfilePage";
import {NotFoundPage} from "./pages/NotFoundPage";

// ROUTE: richtet die Routen der App ein, der Router entsteht einmal außerhalb von React: https://reactrouter.com/start/data/routing
export const router = createBrowserRouter([
  {
    Component: AppShell,                           // Layout Route, der Rahmen jeder Seite
    children: [
      {index: true, Component: WorkoutsPage},      // /
      {path: "profile", Component: ProfilePage},   // /profile
      {path: "*", Component: NotFoundPage},        // jede andere URL
    ],
  },
]);
