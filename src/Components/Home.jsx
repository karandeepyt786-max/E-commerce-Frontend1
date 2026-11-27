import React, { useMemo, useState } from 'react'
import Nav from './HomeThreeComponents/Nav'
import Main from './HomeThreeComponents/Main'
import Footer from './HomeThreeComponents/Footer'
import { useEffect } from 'react'
import axios from "axios"
import { UserData, Userstatus } from '../../Redux/User'
import { AdminData, AdminStatus } from '../../Redux/Admin'
import { useDispatch, useSelector } from 'react-redux'
import useLoginLoggedout from '../../Hooks/useLoginLoggedout'



const Home = () => {


  const dispatch = useDispatch()
  const userData = useSelector(state => state.User.User)

  const { Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User")


  const Sendif = useMemo(() => {
    return <Main />
  }, [Email])

  return (
    <div className='w-screen h-auto '>
      {Sendif}
    </div>
  )
}

export default Home













// const isLogInOut = async () => {
//   try {
//     await axios.post("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", {}, { withCredentials: true }).then((data) => {
//       let resposeuserdata = data.data.data
//       console.log("resposeuserdata is ",resposeuserdata.data.data)
//       dispatch(UserData({ Details: resposeuserdata }))
//       console.log("loginout response ", data,dispatch(Userstatus({ status: data.status })))
//     })
//   }
//   catch (err) {
//     console.log(err.message)
//   }
// }

// useEffect(() => {
//   isLogInOut()
// }, [])