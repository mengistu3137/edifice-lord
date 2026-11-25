import { RouterProvider } from "react-router-dom";
import { AppProviders } from "./app/providers/AppProviders.jsx";
import { router } from "./app/router/index.jsx";

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
