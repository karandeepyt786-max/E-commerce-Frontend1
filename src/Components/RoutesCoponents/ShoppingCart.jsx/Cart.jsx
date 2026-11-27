import React, { useEffect, useState, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import useLoginLoggedout from '../../../../Hooks/useLoginLoggedout'

const Cart = (props) => {
  const navigate = useNavigate()

  const [HiddenIndex, setHiddenIndex] = useState(0)
  const [CartData, setCartData] = useState([])
  const [Checked, setChecked] = useState([])
  const [loading, setLoading] = useState(true)

  const { Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User")
  const userData = useSelector(state => state.User.User)
  const activeEmail = Email || userData?.[0]?.emailAddress

  const sendingData = useCallback(async () => {
    if (!activeEmail) {
      setLoading(false)
      return
    }
    try {
      setLoading(true)
      const res = await axios.post(
        `https://e-commerce-backend1-4xl3.onrender.com/user/CartGetter`,
        { Email: activeEmail },
        { withCredentials: true }
      )
      const cartItems = res.data?.Cart || []
      setCartData(cartItems)
      setChecked(cartItems)
    } catch (err) {
      console.log("Error fetching cart:", err.message)
    } finally {
      setLoading(false)
    }
  }, [activeEmail])

  useEffect(() => {
    sendingData()
  }, [sendingData])

  const percentageByPrice = (percent, price) => {
    return ((Number(percent) || 0) / 100) * (Number(price) || 0)
  }

  // Update item quantity in database
  const updateCartItemOnServer = async (item, newQuantity, newWrap) => {
    if (!activeEmail || !item?.ProductDataById?._id) return
    try {
      await axios.patch(
        "https://e-commerce-backend1-4xl3.onrender.com/user/Cart",
        {
          Email: activeEmail,
          Productid: item.ProductDataById._id,
          ProductSize: item.Size || "M",
          Color: item.Color || "Default",
          ProductQuantity: newQuantity,
          Wrap: newWrap,
        },
        { withCredentials: true }
      )
    } catch (err) {
      console.log("Error updating cart on server:", err.message)
    }
  }

  const CheckingData = async (index) => {
    const item = Checked[index]
    if (!item) return
    const updatedWrap = !item.Wrap

    const updated = Checked.map((ite, ind) =>
      ind === index ? { ...ite, Wrap: updatedWrap } : ite
    )
    setChecked(updated)
    setCartData(updated)

    await updateCartItemOnServer(item, item.ProductQuantity, updatedWrap)
  }

  const IncreaseQuantity = async (index) => {
    const item = Checked[index]
    if (!item) return
    const updatedQty = (Number(item.ProductQuantity) || 1) + 1

    const updated = Checked.map((ite, ind) =>
      ind === index ? { ...ite, ProductQuantity: updatedQty } : ite
    )
    setChecked(updated)
    setCartData(updated)

    await updateCartItemOnServer(item, updatedQty, item.Wrap)
  }

  const DecreaseQuantity = async (index) => {
    const item = Checked[index]
    if (!item) return
    const currentQty = Number(item.ProductQuantity) || 1
    if (currentQty <= 1) return
    const updatedQty = currentQty - 1

    const updated = Checked.map((ite, ind) =>
      ind === index ? { ...ite, ProductQuantity: updatedQty } : ite
    )
    setChecked(updated)
    setCartData(updated)

    await updateCartItemOnServer(item, updatedQty, item.Wrap)
  }

  const RemoveFromCart = async (item) => {
    const deleteId = item._id || item.ProductDataById?._id
    if (!deleteId) return

    try {
      await axios.delete(`https://e-commerce-backend1-4xl3.onrender.com/user/CartDelete`, {
        data: { Email: activeEmail, ProductId: deleteId },
        withCredentials: true,
      })
      sendingData()
    } catch (err) {
      console.log("Error removing item:", err.message)
    }
  }

  return (
    <>
      <div className="w-[95%] lg:w-[75%] mt-10">
        <div className="hidden sm:grid grid-cols-4 bg-black text-white p-4 rounded-t-xl text-sm font-bold uppercase tracking-wider">
          <div>Product</div>
          <div className="text-center">Price</div>
          <div className="text-center">Quantity</div>
          <div className="text-right">Total</div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading your cart...</div>
        ) : CartData && CartData.length > 0 ? (
          CartData.map((ite, index) => {
            const product = ite?.ProductDataById || {}
            const unitPrice = Number(product.ProductPrice) || 0
            const discount = percentageByPrice(product.ProductSale, unitPrice)
            const discountedPrice = unitPrice - discount
            const quantity = Checked[index]?.ProductQuantity || ite.ProductQuantity || 1
            const wrap = Checked[index]?.Wrap ?? ite.Wrap ?? false
            const itemTotal = (discountedPrice * quantity) + (wrap ? 10 : 0)

            return (
              <div key={ite._id || index} className='w-full border-b border-gray-100 py-6'>
                <div
                  className="grid grid-cols-1 sm:grid-cols-4 gap-6 items-center cursor-pointer"
                  onClick={() => setHiddenIndex(index)}
                >
                  {/* Product Info */}
                  <div className="flex gap-4 items-center">
                    <img
                      src={product.ProductImage?.startsWith('http') ? product.ProductImage : 'https://e-commerce-backend1-4xl3.onrender.com/Products/' + product.ProductImage}
                      className='w-20 h-24 object-cover rounded-lg'
                      alt={product.ProductName || "Product"}
                    />
                    <div className="flex flex-col gap-1">
                      <div className="font-bold text-[#484848] volkhov">{product.ProductName || "Product Name"}</div>
                      <div className="text-xs text-gray-400">Color: {ite?.Color || "Default"}</div>
                      <button
                        type="button"
                        className="text-xs text-red-500 hover:underline mt-1 text-left w-max cursor-pointer"
                        onClick={(e) => { e.stopPropagation(); RemoveFromCart(ite); }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex justify-between sm:justify-center items-center sm:text-center">
                    <span className="sm:hidden text-xs font-bold text-gray-400 uppercase">Price</span>
                    <div className="font-bold text-[#484848]">
                      ${discountedPrice.toFixed(2)}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex justify-between sm:justify-center items-center">
                    <span className="sm:hidden text-xs font-bold text-gray-400 uppercase">Quantity</span>
                    <div className="flex items-center border border-gray-200 rounded-lg h-9 px-2 gap-4">
                      <button
                        type="button"
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded cursor-pointer font-bold"
                        onClick={(e) => { e.stopPropagation(); DecreaseQuantity(index); }}
                      >
                        -
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{quantity}</span>
                      <button
                        type="button"
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 rounded cursor-pointer font-bold"
                        onClick={(e) => { e.stopPropagation(); IncreaseQuantity(index); }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between sm:justify-end items-center sm:text-right">
                    <span className="sm:hidden text-xs font-bold text-gray-400 uppercase">Total</span>
                    <div className="font-bold text-[#484848]">
                      ${itemTotal.toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Subtotal Section (Expandable) */}
                <div className={`mt-6 p-6 bg-gray-50 rounded-2xl flex flex-col gap-4 max-w-md ml-auto ${HiddenIndex === index ? "" : "hidden"}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                      checked={wrap}
                      onChange={() => { CheckingData(index) }}
                    />
                    <span className="text-sm text-gray-600">
                      For <span className='font-bold text-black'>$10.00</span> please wrap the product
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                    <span className="font-bold text-[#484848]">Subtotal</span>
                    <span className="font-bold text-xl text-black">
                      ${itemTotal.toFixed(2)}
                    </span>
                  </div>

                  <div
                    onClick={() => {
                      const Data = {
                        Productid: product._id,
                        ProductBrand: product.ProductBrand,
                        ProductName: product.ProductName,
                        ProductPrice: unitPrice,
                        ProductCategory: product.ProductCategory,
                        ProductSale: product.ProductSale,
                        ProductRating: product.ProductRating,
                        ProductSize: ite.Size,
                        ProductColor: ite.Color,
                        ProductQuantity: quantity,
                        ProductStock: product.ProductStock,
                        ProductReviews: product.ProductReviews,
                        ProductImage: product.ProductImage,
                        WrapChecked: wrap,
                      }
                      navigate("/Checkout", {
                        state: {
                          checkoutItems: { Data },
                          isDirectBuy: true
                        }
                      })
                    }}
                    className="checkoutButton mt-6 bg-black text-white w-[80%] h-10 flex items-center justify-center rounded mx-auto shadow-2xl cursor-pointer hover:bg-gray-800 transition-colors"
                  >
                    Proceed to Checkout
                  </div>

                  <button
                    type="button"
                    onClick={sendingData}
                    className="text-xs font-bold uppercase tracking-wider text-center hover:underline cursor-pointer"
                  >
                    Refresh Cart
                  </button>
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-16 flex flex-col items-center gap-4">
            <p className="text-gray-400 font-medium">Your shopping cart is currently empty.</p>
            <Link to="/Shop" className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export default Cart
