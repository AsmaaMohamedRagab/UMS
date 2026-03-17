import axios from 'axios'
import { useContext, useEffect, useState } from 'react'
import { Table } from 'react-bootstrap'
import { CiTrash } from 'react-icons/ci'
import { FaEdit } from 'react-icons/fa'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { UsersContext } from '../UsersContext/UsersContex'


interface User {
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  birthDate: string,
  id: number,
  image: string
}
export default function UsersList() {
  let navigate = useNavigate()
  const [show, setShow] = useState(false);
  const [userid, setuserid] = useState<number | null>(null)
  const [userData, setuserData] = useState<User | null>(null)
  const { users, getUsers }: any = useContext(UsersContext)

  const handleClose = () => setShow(false);
  const handleShow = (user: User) => {
    setShow(true);
    setuserid(user.id)
    setuserData(user)
  }
  let deleteUser = async () => {
    try {
      await axios.delete(`https://dummyjson.com/users/${userid}`)
      handleClose()
      toast.success("the user is deleted")
      getUsers()
    } catch (error) {
      toast.error("the user not deleted")
    }
  }
  let moveToAddUser = () => {
    navigate("/dashboard/adduser")
  }
  let moveToUpdateUser = (user: User) => {
    navigate("/dashboard/adduser", { state: user })
  }

  useEffect(() => {
    getUsers()
  }, [])
  return (
    <>
      <div className='userlist-table'>
        <div className='d-md-flex justify-content-between mx-4 my-2'>
          <h5>Users List</h5>
          <button onClick={moveToAddUser} className='btn btn-warning text-white'>ADD NEW User</button>
        </div>
        <hr className='mx-2' />
        <Table striped bordered hover  className='mx-2'>
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Birth Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user: User) => (
              <tr key={user.id}>
                <td className='userlist-td'><img src={user.image} className='userlist-image' alt="#" /></td>
                <td>{user.firstName}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.birthDate}</td>
                <td>
                  <div className='d-flex'>
                    <FaEdit onClick={() => moveToUpdateUser(user)} className='text-warning mx-1' size={20} />
                    <CiTrash onClick={() => handleShow(user)} className='text-danger mx-1' size={25} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>You want delete {userData?.firstName} {userData?.lastName}</Modal.Title>
          </Modal.Header>
          <Modal.Body>Are you want continue ???</Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={deleteUser}>
              Delete
            </Button>
            <Button variant="warning" onClick={handleClose}>
              Cancel
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  )
}
