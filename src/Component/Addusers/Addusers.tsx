import axios from 'axios'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
interface userdetails {
  id?: string,
  firstName: string,
  lastName: string,
  email: string,
  age: number | null,
  phone: string,
  birthDate: string
}

export default function Addusers() {
  let location = useLocation()
  let user = location.state || {}
  console.log(user)
  let navigate = useNavigate()
  let { register, handleSubmit, reset, formState: { errors } } = useForm<userdetails>()
  let onsubmit = async (data: userdetails) => {
    try {
      if (location.state) {
        await axios.put(`https://dummyjson.com/users/${data.id}`, data)
        toast.success("User is update successfuly")
        navigate('/dashboard/userlist')
      } else {
        await axios.post("https://dummyjson.com/users/add", data)
        toast.success("User is added successfuly")
        navigate('/dashboard/userlist')
      }
    }
    catch (error) {
      toast.error("User not added")
    }
  }
  useEffect(() => {
    if (location.state) {
      reset(location.state)
    } else {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        age:null,
        phone: "",
        birthDate: ""
      });
    }
  }, [location.state,reset])
  return (
    <>
      <div className="adduser-container p-3 h-100">
        {location.state ? <h5>Update User</h5> : <h5>Add User</h5>}
        <hr />
        <form onSubmit={handleSubmit(onsubmit)} className='bg-white rounded-4 justify-content-center'>
          <div className="row my-4  px-md-5 py-md-4 py-sm-5 px-sm-3 ">
            <div className="col-md-6">
              <label className='mt-2'>First Name</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your First Name' {...register("firstName", { required: 'Firstname is required' })} />
              {errors.firstName && <span className='text-danger'>{errors.firstName.message}<br /></span>}
              <label className='mt-2'>Email</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Email' {...register("email", { required: 'Email is required', pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, message: 'Email has spesific pattern' } })} />
              {errors.email && <span className='text-danger'>{errors.email.message}<br /></span>}
              <label className='mt-2'>Phone Number</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Phone Number' {...register("phone", { required: 'Phonenumber is required' })} />
              {errors.phone && <span className='text-danger'>{errors.phone.message}<br /></span>}
            </div>
            <div className="col-md-6">
              <label className='mt-2'>Last Name</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Last Name' {...register("lastName", { required: 'Lastname is required' })} />
              {errors.lastName && <span className='text-danger'>{errors.lastName.message}<br /></span>}
              <label className='mt-2'>Age</label>
              <input type="number" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Age' {...register("age", { required: 'Age is required', max: { value: 60, message: "Max age is 60" }, min: { value: 20, message: 'Min age is 20' } })} />
              {errors.age && <span className='text-danger'>{errors.age.message}<br /></span>}
              <label className='mt-2'>birth Date</label>
              <input type="text" className='form-control w-md-75 w-sm-100 my-2' placeholder='Enter Your Birthdate' {...register("birthDate", { required: 'Birthdate is required' })} />
              {errors.birthDate && <span className='text-danger'>{errors.birthDate.message}<br /></span>}
            </div>
          </div>
          <div className='text-center '>
            {location.state ? <button className='btn btn-warning text-white w-50 mb-4'>Update User</button> : <button className='btn btn-warning text-white w-50 mb-4'>Add User</button>}
          </div>
        </form>
      </div>
    </>
  )
}
