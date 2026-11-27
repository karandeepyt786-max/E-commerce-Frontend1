import React, { useMemo, useEffect, useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import axios from "axios"
import useLoginLoggedout from '../../../../Hooks/useLoginLoggedout'
import { Link } from 'react-router-dom'

const Order = () => {
  const [OrderData, setOrderData] = useState([])
  const [isFetching, setIsFetching] = useState(true)

  const { Loading: authLoading, Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User")
  const userData = useSelector(state => state.User.User)
  const activeEmail = Email || userData?.[0]?.emailAddress || Result?.emailAddress

  const OrderGetter = useCallback(async () => {
    if (!activeEmail) {
      setIsFetching(false)
      return
    }
    try {
      setIsFetching(true)
      const data = await axios.post(
        "https://e-commerce-backend1-4xl3.onrender.com/user/OrderGetter",
        { Email: activeEmail },
        { withCredentials: true }
      )
      setOrderData(data.data || [])
    } catch (err) {
      console.log("Error loading orders:", err.message)
    } finally {
      setIsFetching(false)
    }
  }, [activeEmail])

  useEffect(() => {
    OrderGetter()
  }, [OrderGetter])

  const percentage = (sale, price, quantity) => {
    return ((Number(sale) || 0) / 100) * ((Number(price) || 0) * (Number(quantity) || 1))
  }

  const OrderDelete = async (data) => {
    const orderDeleteId = data._id || data.product?._id
    if (!orderDeleteId) return

    try {
      await axios.post(
        "https://e-commerce-backend1-4xl3.onrender.com/user/OrderDelete",
        {
          deleteOrderid: orderDeleteId,
          UserOrderEmail: activeEmail,
        },
        { withCredentials: true }
      )
      await OrderGetter()
    } catch (err) {
      console.log("Error deleting order:", err.message)
    }
  }

  const Orders = useMemo(() => {
    if (!OrderData || OrderData.length === 0) return null

    return OrderData.map((ite, index) => {
      const product = ite.product || {}
      const unitPrice = Number(product.ProductPrice) || 0
      const sale = Number(product.ProductSale) || 0
      const quantity = Number(ite.ProductQuantity) || 1
      const discount = percentage(sale, unitPrice, quantity)
      const itemsSubtotal = (unitPrice * quantity) - discount
      const totalAmount = itemsSubtotal + (ite.Wrap ? 10 : 0) + 40

      return (
        <div key={ite._id || index} className='w-full max-w-[300px] bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md transition-shadow relative'>
          <div className="w-full aspect-[4/3] overflow-hidden rounded-2xl bg-gray-50">
            <img
              src={product.ProductImage?.startsWith('http') ? product.ProductImage : 'https://e-commerce-backend1-4xl3.onrender.com/Products/' + product.ProductImage}
              className='w-full h-full object-cover'
              alt={product.ProductName || "Order Product"}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-bold text-[#484848] truncate pr-2">{product.ProductName || "Product"}</h3>
              {ite.Wrap && <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Wrapped</span>}
            </div>
            <div className="flex justify-between items-center text-xs text-gray-400 font-medium">
              <span>{product.ProductBrand || "AI Karam"}</span>
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-bold">Qty: {quantity}</span>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-gray-50 flex flex-col gap-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 font-medium">Order Status</span>
              <span className="text-green-500 font-bold">{ite.payment?.status || "Processing"}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold">Total Amount</span>
              <span className="text-black font-black text-xl">
                ${totalAmount.toFixed(2)}
              </span>
            </div>
            <div
              onClick={() => OrderDelete(ite)}
              className="bg-red-500 text-white text-center py-2 w-50 self-center rounded my-2 hover:bg-red-600 cursor-pointer text-sm font-bold transition-colors"
            >
              Cancel Order
            </div>
          </div>
        </div>
      )
    })
  }, [OrderData, activeEmail])

  return (
    <div className='w-full min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8'>
      {isFetching ? (
        <div className='text-2xl text-gray-400 w-full min-h-[50vh] flex items-center justify-center font-medium'>
          Loading your orders...
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold volkhov text-[#484848] mb-10 text-center">Your Orders</h1>

          {OrderData && OrderData.length > 0 ? (
            <div className='flex flex-wrap justify-center gap-8'>
              {Orders}
            </div>
          ) : (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <p className="text-gray-400 font-medium">No orders found yet.</p>
              <Link to="/Shop" className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                Start Shopping
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Order
