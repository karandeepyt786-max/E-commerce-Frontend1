import React from 'react'
import { CgProfile } from "react-icons/cg";
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { logoutAdmin } from '../../../Redux/Admin';
import { Link, useNavigate } from 'react-router-dom';

const ProfileData = (props) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const dataSelect = useSelector(state => state.Admin.Admin)
  const currentAdmin = dataSelect?.[0] || {}

  const Logout = async () => {
    try {
      await axios.post("https://e-commerce-backend1-4xl3.onrender.com/Admin/Logout", {}, { withCredentials: true })
      dispatch(logoutAdmin())
      navigate("/AdminSigninPanel")
    } catch (err) {
      console.log("Admin logout error:", err.message)
      dispatch(logoutAdmin())
      navigate("/AdminSigninPanel")
    }
  }

  return (
    <div className={`absolute left-[-150%] border backdrop-blur bg-white/95 border-gray-200 bottom-[-160px] w-44 h-44 rounded-2xl z-20 flex justify-center ${props.ShowProfile ? "" : "hidden"} items-center shadow-xl`}>
      <div className="DataCenter h-[100%] w-[100%] flex flex-col justify-around py-2">
        <div className="ProfileD px-3 gap-2 flex items-center justify-around">
          <div className="Left flex items-center justify-center">
            <CgProfile size={35} className="text-gray-700" />
          </div>

          <div className="Right text-[12px] font-bold">
            <div className="truncate max-w-[100px]">{currentAdmin.firstName ? `${currentAdmin.firstName}` : "Admin"}</div>
            <div className="text-[10px] text-gray-500">{currentAdmin.phoneNumber ? `+91 ${currentAdmin.phoneNumber}` : "Administrator"}</div>
          </div>
        </div>

        <Link to={"/AdminAllProducts"} className='self-center w-[100%] flex items-center font-bold text-xs justify-center hover:bg-gray-100 h-8 transition-colors'>
          Manage Products
        </Link>
        <Link to={"/CreateProduct"} className='self-center w-[100%] flex items-center font-bold text-xs justify-center hover:bg-gray-100 h-8 transition-colors'>
          Create Product
        </Link>
        <div
          onClick={Logout}
          className='self-center w-[90%] px-2 h-8 rounded bg-red-500 hover:bg-red-600 text-white flex items-center font-bold text-xs justify-center cursor-pointer transition-colors shadow-sm'
        >
          Logout
        </div>
      </div>
    </div>
  )
}

export default ProfileData
