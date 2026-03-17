import { useContext, useEffect } from "react"
import { AuthContext } from "../AuthContext/AuthContext"
import { Button, Card } from "react-bootstrap"
import { FaFemale, FaMale, FaUsers } from "react-icons/fa"
import { UsersContext } from "../UsersContext/UsersContex"
import { useNavigate } from "react-router-dom"

export default function Home() {
  let { userData }: any = useContext(AuthContext)
  let { users, maleUsers, femaleUsers, getUsers }: any = useContext(UsersContext)
  let navigate=useNavigate()
  let moveToUserslist=()=>{
    navigate('/dashboard/userlist')
  }
  useEffect(() => {
    getUsers()
  }, [users])
  return (
    <>
      <div className="container-fluid home-content  p-3">
        <div className="p-3">
          <h1 className="text-white">Hello <span>{userData?.firstName}</span> !!!</h1>
          <hr className="text-white" />
        </div>
        <div className="row">
          <div className="col-md-4 mb-sm-2">
            <Card>
              <Card.Body className="d-flex justify-content-between">
                <Card.Title className="d-flex flex-column">Total Users
                  <span className="mt-3 text-center fs-4 text-warning">{users.length}</span>
                </Card.Title>
                <FaUsers size={50} />
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-sm-2">
            <Card>
              <Card.Body className="d-flex justify-content-between">
                <Card.Title className="d-flex flex-column">Female Users
                  <span className="mt-3 text-center fs-4 text-warning">{femaleUsers.length}</span>
                </Card.Title>
                <FaFemale size={50} />
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4 mb-sm-2">
            <Card>
              <Card.Body className="d-flex justify-content-between">
                <Card.Title className="d-flex flex-column">Male Users
                  <span className="mt-3 text-center fs-4 text-warning">{maleUsers.length}</span>
                </Card.Title>
                <FaMale size={50} />
              </Card.Body>
            </Card>
          </div>
        </div>
        <div className="mt-5">
          <div>
            <div className="d-md-flex justify-content-md-between m-2">
              <h3 className="text-white mb-3">Recent Registered Users</h3>
              <Button variant="light" className="text-warning" onClick={moveToUserslist}>Show All Users</Button>
            </div>
            <div className="bg-white rounded p-3">
              {users.slice(0, 5).map((user:any) => (
                <div key={user.id} className="d-md-flex align-items-center mb-2 border-bottom pb-2">
                  <img src={user.image} width="40" className="rounded-circle me-3" />
                  <span className="text-dark">{user.firstName} {user.lastName}</span>
                  <br />
                  <span className="ms-auto text-muted small ">{user.email}</span>
                </div>
              ))}
            </div>
          </div>
        </div>


      </div>
    </>
  )
}
