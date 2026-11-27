import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'

const NewPassword = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const userEmail = location.state?.Email || ""

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [loading, setLoading] = useState(false)

  const handleResetPassword = async (e) => {
    e?.preventDefault()
    if (!password || !confirmPassword) {
      setErrorMsg("Please fill in all password fields.")
      return
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.")
      return
    }

    setLoading(true)
    setErrorMsg("")
    try {
      const res = await axios.post("https://e-commerce-backend1-4xl3.onrender.com/user/resetPassword", {
        Email: userEmail,
        newPassword: password,
      })
      if (res.status === 200) {
        alert("Password reset successfully! You can now log in.")
        navigate("/Signin")
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to reset password.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen w-full flex justify-center items-center bg-[#F9F9F9] p-4 sm:p-6'>
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col md:flex-row">

        <div className="hidden md:block md:w-1/2 h-[400px] md:h-auto">
          <img
            src="../Accounts/image1.png"
            className='w-full h-full object-cover'
            alt="Authentication"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h1 className="Logo volkhov text-4xl mb-12 text-gray-800 text-center md:text-left">FASCO</h1>

            <div className="mb-8 text-center md:text-left">
              <h2 className="text-2xl font-bold volkhov text-gray-800 mb-2">Create New Password</h2>
              <p className="text-gray-500 text-sm">Please choose a strong password for your account.</p>
            </div>

            {errorMsg && (
              <div className="text-red-500 text-xs font-bold mb-4">{errorMsg}</div>
            )}

            <form onSubmit={handleResetPassword} className="space-y-6">
              <div className="relative">
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full border-b-2 border-gray-200 focus:border-black outline-none py-3 text-lg transition-colors placeholder:text-gray-300'
                  placeholder='New Password'
                />
              </div>
              <div className="relative">
                <input
                  required
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className='w-full border-b-2 border-gray-200 focus:border-black outline-none py-3 text-lg transition-colors placeholder:text-gray-300'
                  placeholder='Confirm New Password'
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-500 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-[0.98] cursor-pointer"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>

            <div className="mt-20 pt-8 border-t border-gray-50 text-center md:text-right">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">FASCO Terms & Conditions</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default NewPassword
