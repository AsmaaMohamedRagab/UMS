import axios from "axios"
import { useContext } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { AuthContext } from "../AuthContext/AuthContext"

export default function Login() {
  interface loginInput {
    username: String,
    password: String
  }
  interface AuthContextType{
    saveUserData:()=>void
  }
  let {saveUserData}=useContext(AuthContext) as AuthContextType
  let { register, handleSubmit, formState: { errors } } = useForm<loginInput>()
  let navigate = useNavigate()
  let onSubmit = async (data: loginInput) => {
    try {
      let response=await axios.post("https://dummyjson.com/auth/login", data)
      localStorage.setItem("userToken",response.data.accessToken)
      saveUserData()
      toast.success("All is right", {
        position: "top-center"
      })
      navigate("/dashboard")
    } catch (error) {
      toast.warning("Something is wrong", {
        position: "top-center"
      })
    }
  }
  return (
    <>
      <div className="login-container">
        <div className="container-fluid">
          <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="bg-white p-5 rounded-4">
              <div className="title text-center">
                <h3 className="login-title ps-2">User Management System</h3>
                <h4 className="mt-5">SIGN IN</h4>
                <small className="text-secondary">Enter your credentials to access your account</small>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <label className="mt-3 mb-2">User Name</label>
                <input type="text" placeholder="Enter your username" className="form-control"
                  {...register('username', { required: 'username is required' })} />
                {errors.username && <span className="text-danger mt-5">{errors.username.message}<br /></span>}

                <label className="mt-3 mb-2">Password</label>
                <input type="password" placeholder="Enter your password" className="form-control"
                  {...register('password', { required: 'password is required' })} />
                {errors.password && <span className="text-danger mt-5">{errors.password.message}</span>}
                <button className="btn btn-warning w-100 text-white mt-5">SIGN IN</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
