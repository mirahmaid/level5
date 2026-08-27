import Expenses from "./pages/Expenses";
import Add from "./pages/Add";
import Root from "./pages/Root";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expenses />} />
      <Route path="Add" element={<Add />} />
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;