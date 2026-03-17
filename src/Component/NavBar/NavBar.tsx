import { FormControl } from "react-bootstrap";
import { FaRegCirclePlay } from "react-icons/fa6";
import { IoIosNotificationsOutline } from "react-icons/io";


export default function NavBar() {
  

  return (
    <>
      <div className="d-flex justify-content-between p-2 bg-body-secondary">
        <div>
          <FaRegCirclePlay size={35} />
        </div>
        <div className="d-flex">
          <FormControl type="search" placeholder="Search....." />
          <IoIosNotificationsOutline size={35} className="pt-2 ps-1" />
        </div>
      </div>
    </>
  )
}
