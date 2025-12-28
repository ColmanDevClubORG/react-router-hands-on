import { Link } from "react-router";
import { PAGE_CONSTANTS } from "../constants/PagesConstants";
import { CONTACT_CONSTANTS } from "../constants/ContactConstants";
import { ROUTE_CONSTANTS } from "../constants/RoutesUrlConstants";

function Contact() {
  return (
    <div>
      <nav>
        <Link to={ROUTE_CONSTANTS.HOME_PAGE}>{PAGE_CONSTANTS.HOME_PAGE} </Link>
        <Link to={ROUTE_CONSTANTS.ABOUT_US}>{PAGE_CONSTANTS.ABOUT_US}</Link>
      </nav>

      <h1>{PAGE_CONSTANTS.CONTACT}</h1>
      <p>{CONTACT_CONSTANTS.GET_IN_TOUCH}</p>

      <div style={{ marginTop: "20px" }}>
        <button>{PAGE_CONSTANTS.GO_HOME}</button>
      </div>
    </div>
  );
}

export default Contact;
