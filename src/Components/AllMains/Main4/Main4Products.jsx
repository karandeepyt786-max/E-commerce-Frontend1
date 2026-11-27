import axios from 'axios';
import React, { useState } from 'react'
import { IoIosAddCircle } from "react-icons/io";
import { useLocation, useNavigate } from 'react-router-dom';

const Main4Products = (props) => {
  const location = useLocation()
  const navigate = useNavigate()

  const [Sales, setSales] = useState(props.ProductSale || 0)
  const [currentSale, setCurrentSale] = useState(props.ProductSale || 0)

  const precentage = (percent, price) => {
    return ((Number(percent) || 0) / 100) * (Number(price) || 0)
  }

  const productId = props.productKey || props._id

  const SaleSetter = async (e, key) => {
    e.stopPropagation()
    try {
      const response = await axios.post(
        "https://e-commerce-backend1-4xl3.onrender.com/Admin/AddSales",
        { id: key, Sales: Number(Sales) },
        { withCredentials: true }
      )
      setCurrentSale(Number(Sales))
      alert(`Sale updated to ${Sales}%!`)
    } catch (err) {
      console.log("Error updating sale:", err.message)
    }
  }

  const handleCardClick = () => {
    if (productId) {
      navigate(`/Products/${productId}`)
    }
  }

  return (
    <div
      onClick={handleCardClick}
      className='w-full max-w-[320px] rounded-2xl flex flex-col items-center p-4 bg-white shadow-sm hover:shadow-md transition-shadow gap-4 relative border border-gray-100 cursor-pointer'
    >
      <div className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
        <img
          src={props.ProductImage?.startsWith('http') ? props.ProductImage : `https://e-commerce-backend1-4xl3.onrender.com/Products/${props.ProductImage}`}
          className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
          alt={props.ProductName}
        />
      </div>

      <div className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[#484848] font-bold text-base truncate">{props.ProductName}</div>
          <div className="flex shrink-0">
            {Array.from({ length: props.ProductRating || 5 }).map((_, i) => (
              <img key={i} className='w-3 h-3' src="../Main4/Stars.png" alt="Star" />
            ))}
          </div>
        </div>

        <div className="text-[12px] text-[#8A8A8A]">
          {props.ProductBrand || "AI Karam"}
        </div>

        <div className="text-[12px] font-medium text-[#484848]">
          {props.ProductReviews || "31"} Customer Reviews
        </div>

        <div className="flex items-center justify-between mt-1">
          <div className="flex items-baseline gap-2">
            {currentSale > 0 ? (
              <>
                <span className="text-[#484848] font-bold text-xl">
                  ${((Number(props.ProductPrice) || 0) - precentage(currentSale, props.ProductPrice)).toFixed(2)}
                </span>
                <strike className="text-gray-400 text-sm">
                  ${props.ProductPrice}
                </strike>
              </>
            ) : (
              <span className="text-[#484848] font-bold text-xl">${props.ProductPrice}</span>
            )}
          </div>

          {props.ProductStock > 10 ? (
            <span className="text-[10px] text-white bg-green-500 px-2 py-1 rounded-full">Stock Available</span>
          ) : props.ProductStock > 0 ? (
            <span className="text-[10px] text-white bg-orange-500 px-2 py-1 rounded-full">Low Stock</span>
          ) : (
            <span className="text-[10px] text-white bg-red-500 px-2 py-1 rounded-full">Out of Stock</span>
          )}
        </div>

        {location.pathname === "/AdminAllProducts" && (
          <div
            className='mt-4 flex items-center gap-2 border-t pt-4'
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="number"
              onChange={(e) => setSales(e.target.value)}
              placeholder='Sale %'
              className='text-[12px] border rounded px-2 py-1 w-full focus:outline-none focus:border-black'
            />
            <IoIosAddCircle
              className="text-green-500 cursor-pointer shrink-0 hover:text-green-600 transition-colors"
              size={32}
              onClick={(e) => SaleSetter(e, productId)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Main4Products
