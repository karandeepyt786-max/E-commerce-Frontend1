import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios"
import { useDispatch } from 'react-redux'
import { AdminStatus, AdminData } from '../../../Redux/Admin'

const AdminSignupPanel = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [errorMsg, setErrorMsg] = useState("")

    const SubmitHandler = async (e) => {
        e.preventDefault()
        setErrorMsg("")
        const formData = new FormData(e.target)

        const password = formData.get("Password")
        const confirmPassword = formData.get("confirmPassword")

        if (password !== confirmPassword) {
            setErrorMsg("Passwords do not match")
            return
        }

        try {
            const res = await axios.post(
                "https://e-commerce-backend1-4xl3.onrender.com/Admin/Signup",
                {
                    firstName: formData.get("firstName"),
                    lastName: formData.get("lastName"),
                    Email: formData.get("Email"),
                    Phone: formData.get("Phone"),
                    Password: password,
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
            console.log("Admin signup error:", err.message)
            setErrorMsg(err.response?.data?.message || "Failed to create admin account")
        }
    }

    return (
        <div className='w-[100%] h-[100vh] flex justify-center items-center'>
            <div className="MainBox w-[80%] h-[90%] rounded-2xl border-1 border-[#DBDBDB] flex">
                <div className="Image w-[50%] h-[100%]">
                    <img src="../Accounts/image2.png" className='w-[100%] h-[100%] object-cover rounded-l-2xl' alt="Signup Visual" />
                </div>

                <div className="Content w-[50%] h-[100%] flex flex-col justify-end items-center">
                    <div className="w-[70%] h-[93%] relative">
                        <div className="Logo volkhov text-[40px] pb-10 text-gray-500">FASCO</div>
                        <div className="Heading volkhov text-[15px] font-bold pb-3">Create Admin Account</div>

                        <div className="SigninWays flex gap-8">
                            <div className="Google items-center flex w-45 h-9 border-1 border-[#5B86E5] Heading volkhov text-[12px] justify-center gap-2 rounded cursor-pointer">
                                <div className="Icon"><img src="../Accounts/Google.png" className='w-5 h-5' alt="" /></div>
                                <div className="text font-bold text-[10px] text-gray-600">Sign up with Google</div>
                            </div>
                            <div className="Email items-center flex w-45 h-9 border-1 border-[#5B86E5] Heading volkhov text-[12px] justify-center gap-3 rounded cursor-pointer">
                                <div className="Icon"><img src="../Accounts/Email.png" className='w-5 h-5' alt="" /></div>
                                <div className="text font-bold text-[10px] text-gray-600">Sign up with Email</div>
                            </div>
                        </div>

                        <div className="Or text-[20px] text-gray-500 font-bold text-center pb-6 pt-8">- OR -</div>

                        {errorMsg && (
                            <div className="text-red-500 text-xs font-bold text-center mb-4">{errorMsg}</div>
                        )}

                        <form onSubmit={SubmitHandler}>
                            <div className="Inputs flex flex-col gap-4">
                                <div className="Line1 flex justify-between gap-2 w-[100%]">
                                    <input required type="text" name='firstName' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='First Name' />
                                    <input required type="text" name='lastName' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='Last Name' />
                                </div>
                                <div className="Line2 flex justify-between gap-2 w-[100%]">
                                    <input required type="email" name='Email' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='Email Address' />
                                    <input required type="tel" maxLength={10} name='Phone' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='Phone Number' />
                                </div>
                                <div className="Line3 flex justify-between gap-2 w-[100%]">
                                    <input required type="password" name='Password' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='Password' />
                                    <input required type="password" name='confirmPassword' className='w-[50%] border-b-1 focus:outline-none border-b-gray-300 text-gray-800 text-[10px] pb-1' placeholder='Confirm Password' />
                                </div>
                            </div>

                            <div className="Btns">
                                <input type='submit' value={"Create Account"} className="checkoutButton text-center mt-6 bg-black text-white w-[90%] h-10 flex items-center justify-center rounded mx-auto shadow-2xl text-[12px] cursor-pointer hover:bg-gray-800 transition-colors" />
                            </div>
                        </form>

                        <div className="ForgetPassword text-[11px] font-bold text-end mr-5 mt-2">
                            Already have an account? <span onClick={() => navigate("/AdminSigninPanel")} className='text-[#5B86E5] cursor-pointer hover:underline'>Login</span>
                        </div>
                        <div className="ForgetPassword text-[11px] font-bold text-end mr-5 mt-2">
                            Signup as user <Link to={"/Signup"} className='text-[#5B86E5]'>User Signup</Link>
                        </div>
                        <div className="TermAndCondition text-[11px] text-end absolute bottom-3 right-[-25px] font-[500]">FASCO Terms & Conditions</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminSignupPanel
