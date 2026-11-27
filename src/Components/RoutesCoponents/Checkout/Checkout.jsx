import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Main8 from '../../AllMains/Main8/Main8'
import { useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router-dom'
import useLoginLoggedout from '../../../../Hooks/useLoginLoggedout'

const Checkout = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const datas = location?.state?.checkoutItems

    const countries = [
        "United States",
        "India",
        "United Kingdom",
        "Canada",
        "Australia",
        "Germany",
        "France",
        "Italy",
        "Spain",
        "China",
        "Japan",
        "Brazil",
        "South Africa",
        "Mexico",
        "Russia"
    ]

    const { Result, Email: loggedEmail } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/user/isLoginOut", "User")
    const userData = useSelector(state => state.User.User)
    const currentUser = userData?.[0] || Result || {}

    const [Email, setEmail] = useState("")
    const [UnitedState, setUnitedState] = useState("United States")
    const [FirstName, setFirstName] = useState("")
    const [Last, setLast] = useState("")
    const [Adress, setAdress] = useState("")
    const [City, setCity] = useState("")
    const [Postal, setPostal] = useState("")
    const [SaveForFuture, setSaveForFuture] = useState(false)
    const [CreditCard, setCreditCard] = useState("Amazon Pay ICICI")
    const [CardNumber, setCardNumber] = useState("")
    const [CardExpire, setCardExpire] = useState("")
    const [Security, setSecurity] = useState("")
    const [CardHolder, setCardHolder] = useState("")
    const [DiscountCode, setDiscountCode] = useState("")
    const [appliedDiscount, setAppliedDiscount] = useState(0)

    // Sync logged-in user details to form
    useEffect(() => {
        if (currentUser.emailAddress && !Email) {
            setEmail(currentUser.emailAddress)
        }
        if (currentUser.firstName && !FirstName) {
            setFirstName(currentUser.firstName)
        }
        if (currentUser.lastName && !Last) {
            setLast(currentUser.lastName)
        }
    }, [currentUser])

    const product = datas?.Data || {}
    const unitPrice = Number(product.ProductPrice) || 0
    const salePercentage = Number(product.ProductSale) || 0
    const discountAmountPerUnit = (salePercentage / 100) * unitPrice
    const unitDiscountedPrice = unitPrice - discountAmountPerUnit
    const quantity = Number(product.ProductQuantity) || 1
    const wrapFee = product.WrapChecked ? 10 : 0
    const subtotal = (unitDiscountedPrice * quantity) + wrapFee
    const shipping = 40.00
    const total = Math.max(0, subtotal + shipping - appliedDiscount)

    const handleApplyDiscount = () => {
        if (DiscountCode.trim().toUpperCase() === "FASCO10") {
            setAppliedDiscount(10)
            alert("Promo code applied: $10 off!")
        } else if (DiscountCode.trim().toUpperCase() === "SAVE20") {
            setAppliedDiscount(20)
            alert("Promo code applied: $20 off!")
        } else if (DiscountCode.trim()) {
            alert("Invalid or expired discount code")
        }
    }

    const AddToOrder = async (e) => {
        e.preventDefault()
        const activeEmail = Email || loggedEmail || currentUser.emailAddress

        if (!activeEmail) {
            alert("Please enter a valid email address.")
            return
        }

        const UserAllInformation = {
            Email: activeEmail,
            UnitedState: UnitedState,
            FirstName: FirstName,
            Last: Last,
            Adress: Adress,
            City: City,
            Postal: Postal,
            SaveForFuture: SaveForFuture,
            CreditCard: CreditCard,
            CardNumber: CardNumber,
            CardExpire: CardExpire,
            Security: Security,
            CardHolder: CardHolder,
            DiscountCode: DiscountCode
        }

        try {
            const Productid = product.Productid || product.ProductDataById?._id || product._id
            const res = await axios.post(
                "https://e-commerce-backend1-4xl3.onrender.com/user/Order",
                {
                    UserAllInformation: UserAllInformation,
                    ProductData: product,
                    Productid: Productid,
                    Quantity: quantity
                },
                { withCredentials: true }
            )

            if (res.status === 200) {
                alert("Order placed successfully!")
                navigate("/Order")
            }
        } catch (err) {
            console.log("Add To Order Error:", err.message)
            alert("Failed to place order. Please try again.")
        }
    }

    return (
        <div className='w-full min-h-screen bg-white'>
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl volkhov text-center mb-10">FASCO Demo Checkout</h1>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                    {/* Left Section: Information Form */}
                    <form onSubmit={AddToOrder} className="w-full lg:w-[60%] flex flex-col gap-10">
                        <section className="flex flex-col gap-6">
                            <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                                <h2 className="text-xl sm:text-2xl volkhov">Contact</h2>
                                <p className="text-xs">
                                    <span className='text-gray-400'>Have an account?</span>{" "}
                                    <span onClick={() => navigate("/Signin")} className='text-blue-500 font-bold cursor-pointer'>Login</span>
                                </p>
                            </div>
                            <input
                                required
                                name="Email"
                                value={Email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                placeholder='Email Address'
                                className='w-full h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                            />
                        </section>

                        <section className="flex flex-col gap-6">
                            <h2 className="text-xl sm:text-2xl volkhov border-b border-gray-100 pb-2">Delivery</h2>
                            <select
                                required
                                value={UnitedState}
                                onChange={(e) => setUnitedState(e.target.value)}
                                name="UnitedState"
                                className='w-full h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                            >
                                {countries.map((ite) => (
                                    <option key={ite} value={ite}>{ite}</option>
                                ))}
                            </select>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    required
                                    value={FirstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    type="text"
                                    placeholder='First Name'
                                    className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                />
                                <input
                                    required
                                    value={Last}
                                    onChange={(e) => setLast(e.target.value)}
                                    type="text"
                                    placeholder='Last Name'
                                    className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                />
                            </div>
                            <input
                                type="text"
                                required
                                value={Adress}
                                onChange={(e) => setAdress(e.target.value)}
                                placeholder='Address'
                                className='w-full h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    required
                                    value={City}
                                    onChange={(e) => setCity(e.target.value)}
                                    placeholder='City'
                                    className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                />
                                <input
                                    type="text"
                                    required
                                    value={Postal}
                                    onChange={(e) => setPostal(e.target.value)}
                                    placeholder='Postal Code'
                                    className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                />
                            </div>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    checked={SaveForFuture}
                                    onChange={(e) => setSaveForFuture(e.target.checked)}
                                    type="checkbox"
                                    className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black"
                                />
                                <span className="text-sm text-gray-500 font-medium">Save this info for future</span>
                            </label>
                        </section>

                        <section className="flex flex-col gap-6">
                            <h2 className="text-xl sm:text-2xl volkhov border-b border-gray-100 pb-2">Payment</h2>
                            <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                                <div className="flex justify-between items-center bg-gray-50 px-6 py-4 border-b border-gray-100">
                                    <span className="font-bold">Credit Card</span>
                                    <select
                                        required
                                        value={CreditCard}
                                        onChange={(e) => setCreditCard(e.target.value)}
                                        className='bg-transparent text-sm font-medium focus:outline-none'
                                    >
                                        <option value="Amazon Pay ICICI">Amazon Pay ICICI</option>
                                        <option value="SBI Cashback">SBI Cashback</option>
                                        <option value="HDFC Millennia">HDFC Millennia</option>
                                        <option value="Axis Ace">Axis Ace</option>
                                    </select>
                                </div>
                                <div className="p-6 flex flex-col gap-4">
                                    <input
                                        required
                                        type="text"
                                        value={CardNumber}
                                        onChange={(e) => setCardNumber(e.target.value)}
                                        placeholder='Card Number (16 digits)'
                                        maxLength={19}
                                        className='w-full h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            required
                                            type="text"
                                            value={CardExpire}
                                            onChange={(e) => setCardExpire(e.target.value)}
                                            placeholder='MM/YY'
                                            maxLength={5}
                                            className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                        />
                                        <input
                                            required
                                            type="password"
                                            value={Security}
                                            onChange={(e) => setSecurity(e.target.value)}
                                            placeholder='CVV'
                                            maxLength={4}
                                            className='h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                        />
                                    </div>
                                    <input
                                        required
                                        type="text"
                                        value={CardHolder}
                                        onChange={(e) => setCardHolder(e.target.value)}
                                        placeholder='Card Holder Name'
                                        className='w-full h-14 border border-gray-200 rounded-xl px-5 focus:border-black outline-none transition-colors'
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-black text-white py-5 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all shadow-xl shadow-black/20 active:scale-[0.98] cursor-pointer"
                            >
                                Pay Now (${total.toFixed(2)})
                            </button>
                            <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest mt-2">
                                Copyright © 2026 FASCO . All Rights Reserved.
                            </p>
                        </section>
                    </form>

                    {/* Right Section: Order Summary */}
                    <div className="w-full lg:w-[40%]">
                        <div className="bg-gray-50 rounded-3xl p-6 sm:p-8 sticky top-24 flex flex-col gap-8">
                            <h3 className="text-xl volkhov">Order Summary</h3>

                            <div className="flex items-center gap-4">
                                <div className="w-20 h-24 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex-shrink-0">
                                    <img
                                        src={product.ProductImage?.startsWith('http') ? product.ProductImage : 'https://e-commerce-backend1-4xl3.onrender.com/Products/' + product.ProductImage}
                                        className='w-full h-full object-cover'
                                        alt="Product"
                                    />
                                </div>
                                <div className="flex-grow flex flex-col gap-1">
                                    <div className="text-sm font-bold volkhov">{product.ProductName || "Selected Product"}</div>
                                    <div className="text-xs text-gray-400">Color: {product.ProductColor || "Default"}</div>
                                    <div className="text-sm font-bold mt-1">
                                        ${unitDiscountedPrice.toFixed(2)} x {quantity}
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <input
                                    value={DiscountCode}
                                    onChange={(e) => setDiscountCode(e.target.value)}
                                    type="text"
                                    placeholder='Discount code (e.g. FASCO10)'
                                    className='flex-grow h-12 bg-white border border-gray-200 rounded-xl px-4 text-sm focus:border-black outline-none'
                                />
                                <button
                                    type="button"
                                    onClick={handleApplyDiscount}
                                    className="bg-black text-white px-6 rounded-xl text-xs font-bold hover:bg-gray-800 transition-colors cursor-pointer"
                                >
                                    Apply
                                </button>
                            </div>

                            <div className="flex flex-col gap-3 pt-6 border-t border-gray-200">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-medium">Subtotal</span>
                                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                                </div>
                                {wrapFee > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500 font-medium">Gift Wrapping</span>
                                        <span className="font-bold">$10.00</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 font-medium">Shipping</span>
                                    <span className="font-bold">$40.00</span>
                                </div>
                                {appliedDiscount > 0 && (
                                    <div className="flex justify-between text-sm text-green-600">
                                        <span className="font-medium">Discount</span>
                                        <span className="font-bold">-${appliedDiscount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                    <span className="text-lg font-bold">Total</span>
                                    <span className="text-2xl font-bold">${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Main8 />
        </div>
    )
}

export default Checkout
