import { useEffect, useState } from "react"
import axios from "axios"

export default function Profile() {
  interface userdetails {
    id?: string,
    firstName: string,
    lastName: string,
    email: string,
    age: number,
    phone: string,
    birthDate: string,
    image:string
  }
  let [userData, setuserData] = useState<userdetails | null>(null)
  let getUserData = async () => {
    try {
      let response = await axios.get("https://dummyjson.com/user/me",
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("userToken")}`
          }
        })
      setuserData(response?.data)
      console.log(userData)
    } catch (error) {
        console.log(error)
    }
  }
  useEffect(() => {
    getUserData()
  }, [])
  return (
    <>
      <div className="adduser-container p-3 h-100">
        <h5>Profile</h5>
        <hr />
        <form className='bg-white rounded-4 justify-content-center profile-form'>
          <img src={userData?.image} alt="profile" className=" rounded-circle m-auto profile-image" />
          <div className="row my-5  px-md-5 py-md-4 py-sm-5 px-sm-3 ">
            <div className="col-md-6 mt-4">
              <label className='mt-2'>First Name</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your First Name' value={userData?.firstName} />
              <label className='mt-2'>Email</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Email' value={userData?.email} />
              <label className='mt-2'>Phone Number</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Phone Number' value={userData?.phone} />
            </div>
            <div className="col-md-6 mt-4">
              <label className='mt-2'>Last Name</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Last Name' value={userData?.lastName} />
              <label className='mt-2'>Age</label>
              <input type="number" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Age' value={userData?.age} />
              <label className='mt-2'>birth Date</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Birthdate' value={userData?.birthDate} />
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
