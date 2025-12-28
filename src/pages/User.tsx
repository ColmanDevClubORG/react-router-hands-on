import { Link, useParams } from "react-router";
import { USER_CONSTANTS } from "../constants/UserConstants";
import { ROUTE_CONSTANTS } from "../constants/RoutesUrlConstants";
import { PAGE_CONSTANTS } from "../constants/PagesConstants";

function User() {
  const { id } = useParams();

  return (
    <div>
      <h1>{USER_CONSTANTS.USER_PROFILE}</h1>
      <p>
        {USER_CONSTANTS.USER_ID} {id}
      </p>
      <p>{USER_CONSTANTS.PAGE_DEMONSTRATES}</p>
      <Link to={ROUTE_CONSTANTS.HOME_PAGE}>{PAGE_CONSTANTS.GO_HOME}</Link>
    </div>
  );
}

export default User;
