import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import axios from "axios"

const Cart = React.memo((props) => {
  const dispatch = useDispatch()
  const [Checked, setChecked] = useState(false)
  const navigate = useNavigate()

  const userData = useSelector(state => state.User.User)

  const percentage = (percent, price) => {
    return ((Number(percent) || 0) / 100) * (Number(price) || 0)
  }

  const addToCart = async () => {
    try {
      await axios.patch(
        "https://e-commerce-backend1-4xl3.onrender.com/user/Cart",
        {
          Email: props.Email || userData?.[0]?.emailAddress,
          ProductSize: props.Size,
          Color: props.Color,
          ProductQuantity: props.forsubtotal,
          Productid: props.Productid,
          Wrap: Checked,
        },
        { withCredentials: true }
      )
    } catch (err) {
      console.log("Error in addToCart:", err.message)
    }
  }

  const unitDiscountedPrice = (Number(props.ProductPrice) || 0) - percentage(props?.AllData?.ProductSale, props.ProductPrice);
  const itemsTotal = unitDiscountedPrice * (Number(props.forsubtotal) || 1);
  const subtotalWithWrap = itemsTotal + (Checked ? 10 : 0);

  return (
    <div className={`layer fixed w-[100%] h-[100vh] bg-gray-500/40 top-0 z-100 left-0 ${!props.ishidden && "hidden"}`}>
      <div className='w-[500px] h-[100%] [@media(max-width:663px)]:w-[80%] absolute right-0 top-0 bg-white px-6 flex flex-col justify-between'>
        <div className="Top mt-4">

          <div className="Box1 flex justify-between">
            <div className="Heading text-[25px] font-bold volkhov">Shopping Cart</div>
            <div className="Cross cursor-pointer" onClick={() => { props.senddata() }}>
              <img src="../Routes/Products/image18.png" className='w-3 h-3' alt="Close" />
            </div>
          </div>

          <div className="Box2 text-gray-400">
            Buy <span className='font-bold text-black'>$122.35</span> more and get <span className='font-bold text-black'>free shipping</span>
          </div>

          <div className="Box3 flex mt-8 mb-10 flex-wrap justify-center gap-6">
            <div className="ImageBox">
              <img
                src={props.ProductImage?.startsWith('http') ? props.ProductImage : 'https://e-commerce-backend1-4xl3.onrender.com/Products/' + props.ProductImage}
                className='w-[200px] h-[150px] object-cover rounded-xl'
                alt={props.ProductName}
              />
            </div>
            <div className="DetailsBox pl-3 flex flex-col gap-1">
              <div className="Name font-bold volkhov">{props.ProductBrand || "FASCO"}</div>
              <div className="Color text-gray-400">Color : {props.Color}</div>
              <div className="Price font-bold volkhov">
                ${itemsTotal.toFixed(2)}
              </div>
              <div className="Quantity flex w-30 h-10 bg-gray-100 border border-gray-300 rounded items-center justify-around">
                <button type="button" className="Remove text-[17px] font-bold cursor-pointer" onClick={() => { props.ChildDecrement() }}>-</button>
                <div className="AddRemoveNumber text-[14px] font-bold">{props.forsubtotal}</div>
                <button type="button" className="Add text-[17px] font-bold cursor-pointer" onClick={() => { props.ChildIncrement() }}>+</button>
              </div>
            </div>
          </div>

          <hr className='border-t border-gray-100' />
        </div>

        <div className="horizon w-[100%] h-1"></div>

        <div className="Bottom pb-6">
          <div className="Tickeer flex items-baseline gap-2">
            <div className="icons">
              <input
                type="checkbox"
                checked={Checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="cursor-pointer"
              />
            </div>
            <div className="text text-gray-400">
              For <span className='font-bold text-black'>$10.00</span> please wrap the product
            </div>
          </div>

          <hr className='border-t border-gray-100 mb-6 mt-4' />

          <div className="Subtotal flex justify-between font-bold">
            <div className="left">Subtotal</div>
            <div className="right">${subtotalWithWrap.toFixed(2)}</div>
          </div>

          <div
            onClick={async () => {
              await addToCart();
              const Data = {
                Productid: props.Productid,
                ProductBrand: props.ProductBrand,
                ProductName: props.ProductName,
                ProductPrice: Number(props.ProductPrice) || 0,
                ProductCategory: props.ProductCategory,
                ProductSale: props.ProductSale || 0,
                ProductRating: props.ProductRating || 5,
                ProductSize: props.Size,
                ProductColor: props.Color,
                ProductQuantity: props.forsubtotal,
                ProductStock: props.ProductStock,
                ProductReviews: props.ProductReviews,
                ProductImage: props.ProductImage,
                WrapChecked: Checked,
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
            Checkout
          </div>

          <div
            onClick={async () => {
              await addToCart();
              navigate("/Cart");
            }}
            className="ViewCart font-bold volkhov text-center pt-4 pb-4 underline cursor-pointer hover:text-gray-700"
          >
            View Cart
          </div>

        </div>

      </div>
    </div>
  )
})

export default Cart
