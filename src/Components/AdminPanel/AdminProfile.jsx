import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Main1 from '../AllMains/Main1/Main1'
import Main3 from '../AllMains/Main3/Main3'
import Main4 from '../AllMains/Main4/Main4'
import Main8 from '../AllMains/Main8/Main8'
import { AdminData, AdminStatus } from '../../../Redux/Admin'
import ProfileData from './ProfileData'
import { useDispatch, useSelector } from 'react-redux'
import { CgProfile } from "react-icons/cg";
import axios from "axios"
import useLoginLoggedout from '../../../Hooks/useLoginLoggedout'


const AdminProfile = () => {

  const dispatch = useDispatch()

  const { Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/Admin/isLoginOut", "Admin")


  const login = useSelector(state => state.Admin.value)
  const [ShowProfile, setShowProfile] = useState(false)

  const navigate = useNavigate()

  console.log("Admin data from AdminProfile ", AdminData)

  return (

    <div className="flex flex-col items-center gap-3">
      <div id="NavContent" className='flex w-[65%]  justify-between items-center '>
        <div className='text-[35px] volkhov'>
          FASCO
        </div>
        <ul className='flex gap-10 text-[calc(var(--LogoSize)-16px)] items-center '>
          <Link to={"/AdminProfile"} className='border-b border-transparent hover:border-black cursor-pointer'>Home</Link>
          <li className='border-b border-transparent hover:border-black cursor-pointer'>Deals</li>
          <li className='border-b border-transparent hover:border-black cursor-pointer'>New Arrivals</li>
          <div onClick={() => { navigate("/CreateProduct", { state: { Email: Email } }) }} className='border-b border-transparent hover:border-black cursor-pointer'>Create Products</div>
          <Link to={"/AdminAllProducts"} className='border-b border-transparent hover:border-black cursor-pointer'>Shop</Link>
          {login !== 200 && <Link to={"/Signin"} className='border-b border-transparent hover:border-black cursor-pointer'> Sign in </Link>}
          {login !== 200 && <Link to={"/Signup"} className='border-1 px-6 py-2 rounded-[8px] bg-[#000000] text-[#FFFFFF]'>Sign up</Link>}
          {login == 200 && <Link className='w-10 h-10     flex items-center justify-center  rounded-full  text-black relative ProfileMain  ' onClick={() => { setShowProfile(!ShowProfile) }}><CgProfile size={30} />
            <ProfileData ShowProfile={ShowProfile} /></Link>}
        </ul>
      </div>
      <Main1 />
      <Main4 ImageUrl={"https://e-commerce-backend1-4xl3.onrender.com/Products/1774844789876-gro.jpg"} />
      <Main8 />
    </div>
  )
}

export default AdminProfile
{/* <img src="https://e-commerce-backend1-4xl3.onrender.com/Products/1774844789876-gro.jpg" alt="" srcset="" /> */ }






//   const isLogInOutAdmin=async()=>{
//     try{
//     await   axios.post("https://e-commerce-backend1-4xl3.onrender.com/Admin/isLoginOut",{},{withCredentials:true}).then((data)=>{
// let resposeuserdata=data.data.data
// dispatch(AdminStatus({status:data.status}))
//         dispatch(AdminData({Details:resposeuserdata}))
//    })
//     }
//     catch(err){
//       console.log(err.message)
//     }
//   }
//   useEffect(()=>{
//     isLogInOutAdmin()

//   },[])