
import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import ContactsPage from "../pages/ContactsPage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SingupPage";
import AllEmpPage from "../pages/AllEmpPage";
import PrivateRoute from "../privateRoute/PrivateRoute";
import EditEmpPage from "../pages/EditEmpPage";
import CreateEmpPage from "../pages/CreateEmpPage";
export const myRoutes = createBrowserRouter([
 {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/contacts",
    element: <ContactsPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/create-emp",
    element: (
      <PrivateRoute>
        <CreateEmpPage />
      </PrivateRoute>
    ),
  },
  {
    path: "/all-emp",
    element: (
      <PrivateRoute>
        <AllEmpPage />
      </PrivateRoute>
    ),
  },
  {
    path: "/edit-emp/:id", // dynamic route
    element: <EditEmpPage />,
  },
]);