import { NOT_FOUND_CONSTANTS } from "../constants/NotFoundConstants";

function NotFound() {
  return (
    <div>
      <h1>{NOT_FOUND_CONSTANTS.PAGE_NOT_FOUND}</h1>
      <p>{NOT_FOUND_CONSTANTS.PAGE_NOT_EXIST}</p>
    </div>
  );
}

export default NotFound;
