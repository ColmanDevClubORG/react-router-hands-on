import { Link, useNavigate } from "react-router";
import { HOME_CONSTANTS } from "../constants/HomeConstants";
import { ROUTE_CONSTANTS } from "../constants/RoutesUrlConstants";
import { PAGE_CONSTANTS } from "../constants/PagesConstants";

function HomePage() {
  const navigate = useNavigate();
  return (
    <div>
      <nav>
        <Link to={ROUTE_CONSTANTS.CONTACT}>{PAGE_CONSTANTS.CONTACT} </Link>
        <Link to={ROUTE_CONSTANTS.ABOUT_US}> {PAGE_CONSTANTS.ABOUT_US}</Link>
      </nav>

      <h1>{HOME_CONSTANTS.HOME_PAGE}</h1>
      <p>{HOME_CONSTANTS.WELCOME_TO_WEBSITE}.</p>

      <div style={{ marginTop: "20px" }}>
        <h3>P{HOME_CONSTANTS.USING_USENAVIGATE}</h3>
        <button onClick={() => navigate(ROUTE_CONSTANTS.USER_123)}>
          {HOME_CONSTANTS.GO_TO_USER_123}
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>{HOME_CONSTANTS.ADDITIONAL_NAVIGATION}</h3>
        <nav>
          <Link to={ROUTE_CONSTANTS.USER_123}>
            {HOME_CONSTANTS.GO_TO_USER_123}
          </Link>
        </nav>
      </div>
    </div>
  );
}

export default HomePage;
