import { Link } from "react-router";
import { PAGE_CONSTANTS } from "../constants/PagesConstants";
import { ABOUT_CONSTANTS } from "../constants/AboutUsConstants";
import { ROUTE_CONSTANTS } from "../constants/RoutesUrlConstants";

function AboutUs() {
  return (
    <div>
      <nav>
        <Link to={ROUTE_CONSTANTS.HOME_PAGE}>{PAGE_CONSTANTS.HOME_PAGE} </Link>
        <Link to={ROUTE_CONSTANTS.CONTACT}>{PAGE_CONSTANTS.CONTACT}</Link>
      </nav>

      <h1>{PAGE_CONSTANTS.ABOUT_US}</h1>
      <p>{ABOUT_CONSTANTS.LEARN_MORE}</p>

      <div style={{ marginTop: "20px" }}>
        <Link to={ROUTE_CONSTANTS.HOME_PAGE}>{PAGE_CONSTANTS.GO_HOME}</Link>
      </div>
    </div>
  );
}

export default AboutUs;
