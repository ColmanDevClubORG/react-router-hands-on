import { Route, Routes } from "react-router";
import "./App.css";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import User from "./pages/User";
import HomePage from "./pages/HomePage";
import Contact from "./pages/Contact";
import { ROUTE_CONSTANTS } from "./constants/RoutesUrlConstants";

function App() {
  return (
    <>
      <Routes>
        <Route path={ROUTE_CONSTANTS.HOME_PAGE} element={<HomePage />} />
        <Route path={ROUTE_CONSTANTS.USER} element={<User />} />
        <Route path={ROUTE_CONSTANTS.CONTACT} element={<Contact />} />
        <Route path={ROUTE_CONSTANTS.ABOUT_US} element={<AboutUs />} />
        <Route path={ROUTE_CONSTANTS.NOT_FOUND} element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
