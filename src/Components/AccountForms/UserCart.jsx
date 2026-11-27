import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import useLoginLoggedout from '../../../Hooks/useLoginLoggedout'
import { Link } from 'react-router-dom'

const UserCart = () => {
  const { Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User")
  const UserCartData = useSelector(state => state.User.User)
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)

  const activeEmail = Email || UserCartData?.[0]?.emailAddress

  useEffect(() => {
    async function fetchCart() {
      if (!activeEmail) {
        setLoading(false)
        return
      }
      try {
        const res = await axios.post("https://e-commerce-backend1-4xl3.onrender.com/user/CartGetter", { Email: activeEmail }, { withCredentials: true })
        setCartItems(res.data?.Cart || [])
      } catch (e) {
        console.log("Error loading cart:", e.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCart()
  }, [activeEmail])

  return (
    <div className='flex flex-col items-center p-6 sm:p-10 bg-gray-50 min-h-screen'>
      <h1 className="text-2xl font-bold volkhov text-[#484848] mb-8">My Cart Items</h1>

      {loading ? (
        <div className="text-gray-400 py-10">Loading cart...</div>
      ) : cartItems && cartItems.length > 0 ? (
        <div className='flex flex-wrap justify-center gap-6 w-full max-w-6xl'>
          {cartItems.map((ite, index) => {
            const product = ite.ProductDataById || ite
            return (
              <div key={index} className='w-full max-w-[280px] bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md transition-shadow'>
                <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50">
                  <img
                    src={product.ProductImage?.startsWith('http') ? product.ProductImage : 'https://e-commerce-backend1-4xl3.onrender.com/Products/' + product.ProductImage}
                    className='w-full h-full object-cover'
                    alt={product.ProductName || "Cart item"}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    {product.ProductBrand || "AI Karam"}
                  </div>
                  <h3 className="text-lg font-bold text-[#484848] truncate">{product.ProductName || "Product"}</h3>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                  <span className="text-black font-bold text-lg">${product.ProductPrice}</span>
                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full font-bold text-gray-500">Qty: {ite.ProductQuantity || 1}</span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-16 flex flex-col items-center gap-4">
          <p className="text-gray-400">No items in cart</p>
          <Link to="/Shop" className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
            Shop Now
          </Link>
        </div>
      )}
    </div>
  )
}

export default UserCart
