import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'

const Confimation = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const userEmail = location.state?.Email || ""

  const [code, setCode] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [loading, setLoading] = useState(false)

  const handleVerify = async (e) => {
    e?.preventDefault()
    if (!code) {
      setErrorMsg("Please enter the confirmation code.")
      return
    }

    setLoading(true)
    setErrorMsg("")
    try {
      const res = await axios.post("https://e-commerce-backend1-4xl3.onrender.com/user/verifyCode", {
        Email: userEmail,
        code: code.trim(),
      })
      if (res.status === 200) {
        navigate("/NewPassword", { state: { Email: userEmail, code: code.trim() } })
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Invalid confirmation code. Try 123456.")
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

            <div className="mb-8">
              <h2 className="text-2xl font-bold volkhov text-gray-800 mb-2">Enter Confirmation Code</h2>
              <p className="text-gray-500 text-sm">
                We've sent a code {userEmail ? `to ${userEmail}` : ""}. Please enter it below.
              </p>
            </div>

            {errorMsg && (
              <div className="text-red-500 text-xs font-bold mb-4">{errorMsg}</div>
            )}

            <form onSubmit={handleVerify} className="space-y-6">
              <div className="relative">
                <input
                  required
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className='w-full border-b-2 border-gray-200 focus:border-black outline-none py-3 text-lg transition-colors placeholder:text-gray-300'
                  placeholder='Confirmation Code (e.g. 123456)'
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-[0.98] cursor-pointer"
              >
                {loading ? "Verifying..." : "Recover Account"}
              </button>
            </form>

            <div className="mt-8 text-center md:text-left">
              <p className="text-sm font-medium text-gray-500">
                Didn't receive Confirmation Code?{" "}
                <button
                  type="button"
                  onClick={() => alert("Verification code is: 123456")}
                  className='text-blue-500 hover:underline cursor-pointer font-bold'
                >
                  Resend Now
                </button>
              </p>
            </div>

            <div className="mt-20 pt-8 border-t border-gray-50 text-center md:text-right">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">FASCO Terms & Conditions</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Confimation
