import axios from 'axios'
import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";

const ChangeSales = () => {
  const [Sale, setSale] = useState("All")
  const [openForm, setopenForm] = useState(false)

  const SalesBycategory = async (e) => {
    e.preventDefault()

    const formdata = new FormData(e.target)
    const percentage = formdata.get("percentage")

    try {
      let response = await axios.post(
        "https://e-commerce-backend1-4xl3.onrender.com/Admin/AddSales",
        { SaleCategory: Sale, SalePercentage: percentage },
        { withCredentials: true }
      )
      alert(response.data?.message || "Sales updated successfully!")
      setopenForm(false)
    } catch (err) {
      console.log("Error updating sales:", err.message)
      alert("Failed to update sales.")
    }
  }

  return (
    <>
      <div className='top-25 right-0 fixed z-10 flex w-55 h-70 flex-col justify-center items-center'>
        <div
          className="CirBox pl-2 flex items-center justify-center bg-black w-15 h-15 rounded-full cursor-pointer shadow-lg hover:bg-gray-800 transition-colors"
          onClick={() => { setopenForm(!openForm) }}
        >
          <FaEdit size={30} color='white' />
        </div>

        <div className={`bg-gray-300/90 backdrop-blur rounded-xl p-4 flex flex-col items-center w-60 justify-center shadow-xl mt-2 ${!openForm && "hidden"}`}>
          <form className='flex flex-col gap-3 w-full' onSubmit={SalesBycategory}>
            <input
              required
              type="number"
              className='bg-white px-3 py-2 rounded text-xs focus:outline-none'
              name="percentage"
              placeholder='Sale % (e.g. 20)'
            />
            <select
              name="SaleCategory"
              className='bg-white px-3 py-2 rounded text-xs focus:outline-none'
              value={Sale}
              onChange={(e) => { setSale(e.target.value) }}
            >
              <option value="All">All Categories</option>
              <option value="Shoes">Shoes</option>
              <option value="Clothes">Clothes</option>
              <option value="Mobiles">Mobiles</option>
              <option value="Laptops">Laptops</option>
              <option value="Hats">Hats</option>
            </select>
            <input
              type="submit"
              value="Apply Sale"
              className='bg-black text-white text-xs font-bold h-9 rounded cursor-pointer hover:bg-gray-800 transition-colors'
            />
          </form>
        </div>
      </div>
    </>
  )
}

export default ChangeSales
