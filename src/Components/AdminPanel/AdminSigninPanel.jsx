import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { useDispatch } from 'react-redux'
import { AdminData, AdminStatus } from '../../../Redux/Admin'

const AdminSigninPanel = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [errorMsg, setErrorMsg] = useState("")

    const submitHandler = async (e) => {
        e.preventDefault()
        setErrorMsg("")
        const formData = new FormData(e.target)

        try {
            const res = await axios.post(
                "https://e-commerce-backend1-4xl3.onrender.com/Admin/Signin",
                {
                    Email: formData.get("Email"),
                    Password: formData.get("Password")
                },
                { withCredentials: true }
            )

            if (res.status === 200) {
                dispatch(AdminStatus({ status: 200 }))
                if (res.data.admin) {
                    dispatch(AdminData({ Details: res.data.admin }))
                }
                navigate("/AdminProfile")
            }
        } catch (err) {
            console.log("Admin signin error:", err.message)
            setErrorMsg(err.response?.data?.message || "Invalid Admin Email or Password")
        }
    }

    return (
        <div className='w-[100%] h-[100vh] flex justify-center items-center'>
            <div className="MainBox w-[80%] h-[90%] rounded-2xl border-1 border-[#DBDBDB] flex">
                <div className="Image w-[50%] h-[100%]">
                    <img src="../Accounts/image1.png" className='w-[100%] h-[100%] object-cover rounded-l-2xl' alt="Admin Visual" />
                </div>

                <div className="Content w-[50%] h-[100%] flex flex-col justify-end items-center">
                    <div className="w-[70%] h-[93%] relative">
                        <div className="Logo volkhov text-[40px] pb-10 text-gray-500">FASCO</div>
                        <div className="Heading volkhov text-[15px] font-bold pb-3">Sign In To FASCO Admin</div>

                        <div className="SigninWays flex gap-8">
                            <div className="Google items-center flex w-45 h-9 border-1 border-[#5B86E5] Heading volkhov text-[12px] justify-center gap-2 rounded cursor-pointer">
                                <div className="Icon"><img src="../Accounts/Google.png" className='w-5 h-5' alt="" /></div>
                                <div className="text font-bold text-[10px] text-gray-600">Sign in with Google</div>
                            </div>

                            <div className="Email items-center flex w-45 h-9 border-1 border-[#5B86E5] Heading volkhov text-[12px] justify-center gap-3 rounded cursor-pointer">
                                <div className="Icon"><img src="../Accounts/Email.png" className='w-5 h-5' alt="" /></div>
                                <div className="text font-bold text-[10px] text-gray-600">Sign in with Email</div>
                            </div>
                        </div>

                        <div className="Or text-[20px] text-gray-500 font-bold text-center pb-6 pt-10">- OR -</div>

                        {errorMsg && (
                            <div className="text-red-500 text-xs font-bold text-center mb-4">{errorMsg}</div>
                        )}

                        <form onSubmit={submitHandler}>
                            <div className="Inputs flex flex-col gap-2">
                                <input required type="email" name='Email' className='border-b-1 focus:outline-none border-b-gray-300 text-[12px] pb-1' placeholder='Email' />
                                <input required type="password" name='Password' className='border-b-1 focus:outline-none border-b-gray-300 text-[12px] pb-1' placeholder='Password' />
                            </div>

                            <div className="Btns">
                                <input value={"Sign in"} type='submit' className="checkoutButton text-center mt-6 bg-black text-white w-[90%] h-10 flex items-center justify-center rounded mx-auto shadow-2xl cursor-pointer hover:bg-gray-800 transition-colors" />

                                <div
                                    onClick={() => navigate("/AdminSignupPanel")}
                                    className="checkoutButton mt-4 border-1 border-[#5B86E5] text-[#5B86E5] w-[90%] h-10 flex items-center justify-center rounded mx-auto cursor-pointer hover:bg-blue-50 transition-colors font-bold text-sm"
                                >
                                    Register Now
                                </div>
                            </div>
                        </form>

                        <div className="ForgetPassword text-[#5B86E5] text-[11px] font-bold text-end mr-5 mt-2"><Link to={"/ForgetPassword"}>Forget Password?</Link></div>
                        <div className="ForgetPassword text-[11px] font-bold text-end mr-5 mt-2">Signin as user <Link to={"/Signin"} className='text-[#5B86E5]'>User Login</Link></div>

                        <div className="TermAndCondition text-[11px] text-end absolute bottom-3 right-[-25px] font-[500]">FASCO Terms & Conditions</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminSigninPanel
