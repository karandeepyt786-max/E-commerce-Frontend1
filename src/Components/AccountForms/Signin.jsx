import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { UserData, Userstatus } from '../../../Redux/User'

const Signin = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [errorMsg, setErrorMsg] = useState("")

  const SubmitHandler = async (e) => {
    e.preventDefault()
    setErrorMsg("")
    const formData = new FormData(e.target)
    const email = formData.get("Email")?.trim()
    const password = formData.get("Password")

    if (email && password) {
      try {
        const response = await axios.post(
          "https://e-commerce-backend1-4xl3.onrender.com/user/signin",
          { Email: email, Password: password },
          { withCredentials: true }
        )
        if (response.status === 200) {
          dispatch(Userstatus({ status: 200 }))
          if (response.data.user) {
            dispatch(UserData({ Details: response.data.user }))
          }
          navigate("/")
        }
      } catch (err) {
        console.log("Signin error:", err.message)
        setErrorMsg(err.response?.data?.message || "Invalid Email Address or Password")
      }
    }
  }

  return (
    <div className='min-h-screen w-full flex justify-center items-center bg-[#F9F9F9] p-4 sm:p-6'>
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col md:flex-row">

        {/* Left Side Image */}
        <div className="hidden md:block md:w-1/2">
          <img src="../Accounts/image1.png" className='w-full h-full object-cover' alt="Signin Visual" />
        </div>

        {/* Right Side Form */}
        <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <div className="text-4xl lg:text-5xl volkhov text-gray-400 mb-8 tracking-tight">FASCO</div>
            <h2 className="text-lg font-bold volkhov text-[#484848] mb-6">Sign In To FASCO</h2>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors w-full cursor-pointer">
                <img src="../Accounts/Google.png" className='w-5 h-5' alt="Google" />
                <span className="text-xs font-bold text-gray-600">Sign in with Google</span>
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors w-full cursor-pointer">
                <img src="../Accounts/Email.png" className='w-5 h-5' alt="Email" />
                <span className="text-xs font-bold text-gray-600">Sign in with Email</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <span className="relative px-4 bg-white text-gray-400 text-sm font-bold">- OR -</span>
            </div>

            {errorMsg && (
              <div className="text-red-500 text-xs font-bold text-center mb-4">{errorMsg}</div>
            )}

            <form onSubmit={SubmitHandler} className="flex flex-col gap-6">
              <input
                type="email"
                name='Email'
                required
                className='w-full border-b border-gray-200 py-2 text-sm focus:border-black outline-none transition-colors'
                placeholder='Email Address'
              />
              <input
                type="password"
                name='Password'
                required
                className='w-full border-b border-gray-200 py-2 text-sm focus:border-black outline-none transition-colors'
                placeholder='Password'
              />

              <div className="flex flex-col gap-4 mt-4">
                <button type='submit' className="w-full bg-black text-white py-4 rounded-xl font-bold shadow-lg shadow-black/20 hover:bg-gray-800 transition-colors cursor-pointer">
                  Sign In
                </button>
                <button type='button' onClick={() => navigate("/Signup")} className="w-full border border-[#5B86E5] text-[#5B86E5] py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors cursor-pointer">
                  Register Now
                </button>
              </div>
            </form>

            <div className="mt-6 flex flex-col gap-2 items-end text-xs font-bold">
              <Link to="/ForgetPassword" name='forget' className="text-[#5B86E5] hover:underline">Forget Password?</Link>
              <div className="text-gray-400">Sign in as admin <Link to="/AdminSigninPanel" className='text-[#5B86E5] hover:underline'>Signin</Link></div>
            </div>

            <div className="mt-12 text-[10px] text-gray-400 font-medium text-right">
              FASCO Terms & Conditions
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signin
