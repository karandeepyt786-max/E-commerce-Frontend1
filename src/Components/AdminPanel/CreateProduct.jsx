import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import useLoginLoggedout from '../../../Hooks/useLoginLoggedout'

const CreateProduct = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { Result, Email } = useLoginLoggedout("https://e-commerce-backend1-4xl3.onrender.com/Admin/isLoginOut", "Admin")
    const adminData = useSelector(state => state.Admin.Admin)

    const [BrandName, setBrandName] = useState("")
    const [ProductName, setProductName] = useState("")
    const [ProductPrice, setProductPrice] = useState("")
    const [ProductImage, setProductImage] = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [ProductCategory, setProductCategory] = useState("Shoes")
    const [Size, setSize] = useState([])
    const [ProductStock, setProductStock] = useState("")
    const [ProductColors, setProductColors] = useState([])
    const [ProductCode, setProductCode] = useState("")
    const [ProductTags, setProductTags] = useState([])
    const [Tags, setTags] = useState("")
    const [submitting, setSubmitting] = useState(false)

    const creatorEmail = location.state?.Email || Email || adminData?.[0]?.emailAddress || "admin@fasco.com"

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setProductImage(file)
            const previewUrl = URL.createObjectURL(file)
            setImagePreview(previewUrl)
        }
    }

    // Clean up preview URL on unmount or change
    useEffect(() => {
        return () => {
            if (imagePreview && imagePreview.startsWith("blob:")) {
                URL.revokeObjectURL(imagePreview)
            }
        }
    }, [imagePreview])

    const Formhandler = async (e) => {
        e.preventDefault();

        if (!ProductName) {
            alert("Please provide a product name.");
            return;
        }

        setSubmitting(true);
        const formData = new FormData();
        formData.append("CreatorAdmin", creatorEmail);
        formData.append("BrandName", BrandName || "FASCO");
        formData.append("ProductName", ProductName);
        formData.append("ProductPrice", Number(ProductPrice) || 0);
        formData.append("ProductCategory", ProductCategory || "Shoes");
        if (ProductImage) {
            formData.append("ProductImage", ProductImage);
        }
        formData.append("ProductStock", Number(ProductStock) || 0);
        formData.append("ProductCode", Number(ProductCode) || 0);

        Size.forEach(s => formData.append("Size", s));
        ProductColors.forEach(c => formData.append("ProductColors", c));
        ProductTags.forEach(t => formData.append("ProductTags", t));

        try {
            const response = await axios.post("https://e-commerce-backend1-4xl3.onrender.com/Admin/CreateProduct", formData, {
                withCredentials: true,
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            alert("Product created successfully!");
            navigate("/AdminAllProducts");
        } catch (err) {
            console.error("Error creating product:", err.response ? err.response.data : err.message);
            alert("Error creating product: " + (err.response?.data?.message || err.message));
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className='w-full min-h-screen py-10 flex flex-col items-center justify-center p-4 bg-gray-50/50'>
            <div className="w-[90%] max-w-6xl mb-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold volkhov text-[#484848]">Create New Product</h1>
                <span className="text-xs text-gray-400">Live preview updates in real-time</span>
            </div>

            <form encType='multipart/form-data' onSubmit={Formhandler} className="BoxForProductCreation w-[90%] max-w-6xl bg-white rounded-3xl border border-gray-200 flex flex-col lg:flex-row items-start justify-between p-6 sm:p-8 shadow-sm gap-8">

                {/* Left Side: Upload & Live Output Card */}
                <div className="w-full lg:w-[35%] flex flex-col items-center gap-6">
                    <label className="UploadImage bg-white w-full h-44 border-2 border-black border-dashed rounded-2xl flex flex-col items-center justify-center text-xs p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                        <input
                            onChange={handleImageChange}
                            className="hidden"
                            type="file"
                            accept="image/*"
                        />
                        <span className="font-bold text-gray-700 mb-1">Click to Select Product Image</span>
                        <span className="text-[10px] text-gray-400">PNG, JPG, WEBP</span>
                        {ProductImage && <span className="text-xs text-green-600 font-bold mt-2">✓ {ProductImage.name}</span>}
                    </label>

                    {/* Live Output Card */}
                    <div className="w-full flex flex-col items-center gap-2">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider self-start">Live Output Preview:</div>
                        <div className='w-full max-w-[280px] rounded-2xl flex flex-col items-center p-4 bg-white shadow-md border border-gray-100 gap-3'>
                            <div className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center">
                                {imagePreview ? (
                                    <img src={imagePreview} className='w-full h-full object-cover' alt="Live Preview" />
                                ) : (
                                    <div className="text-gray-400 text-xs font-medium text-center p-4">Image preview will appear here</div>
                                )}
                            </div>

                            <div className="w-full flex flex-col gap-1.5">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="text-[#484848] font-bold text-sm truncate">{ProductName || "Product Title"}</div>
                                    <div className="flex shrink-0">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <img key={i} className='w-3 h-3' src="../Main4/Stars.png" alt="Star" />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-[11px] text-[#8A8A8A]">
                                    <span>{BrandName || "FASCO"}</span>
                                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{ProductCategory}</span>
                                </div>

                                <div className="text-[11px] font-medium text-[#484848]">
                                    0 Customer Reviews
                                </div>

                                <div className="flex items-center justify-between mt-1">
                                    <span className="text-[#484848] font-bold text-lg">${ProductPrice ? Number(ProductPrice).toFixed(2) : "0.00"}</span>
                                    {Number(ProductStock) > 10 ? (
                                        <span className="text-[9px] text-white bg-green-500 px-2 py-0.5 rounded-full font-bold">Stock Available</span>
                                    ) : Number(ProductStock) > 0 ? (
                                        <span className="text-[9px] text-white bg-orange-500 px-2 py-0.5 rounded-full font-bold">Low Stock ({ProductStock})</span>
                                    ) : (
                                        <span className="text-[9px] text-white bg-red-500 px-2 py-0.5 rounded-full font-bold">Out of Stock</span>
                                    )}
                                </div>

                                {ProductColors.length > 0 && (
                                    <div className="flex gap-1.5 mt-1 items-center">
                                        <span className="text-[10px] text-gray-400">Colors:</span>
                                        {ProductColors.map(c => (
                                            <div key={c} className="w-3.5 h-3.5 rounded-full border border-gray-300" style={{ backgroundColor: c }} title={c} />
                                        ))}
                                    </div>
                                )}

                                {Size.length > 0 && (
                                    <div className="text-[10px] text-gray-400 mt-0.5">
                                        Sizes: <span className="text-black font-medium">{Size.join(", ")}</span>
                                    </div>
                                )}

                                {ProductTags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {ProductTags.map((t, idx) => (
                                            <span key={idx} className="text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded">
                                                #{t}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form Details */}
                <div className="ProductDetails w-full lg:w-[60%] rounded-2xl flex flex-col justify-center gap-4 py-2">
                    <div className="BrandName bg-white">
                        <input
                            type="text"
                            value={BrandName}
                            onChange={(e) => { setBrandName(e.target.value) }}
                            name='BrandName'
                            className='BrandName w-full focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                            placeholder='Brand Name (e.g. FASCO)'
                        />
                    </div>

                    <div className="ProductName bg-white">
                        <input
                            required
                            value={ProductName}
                            onChange={(e) => { setProductName(e.target.value) }}
                            type="text"
                            name='ProductName'
                            className='ProductName w-full focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                            placeholder='Product Name'
                        />
                    </div>

                    <div className="ProductPrice bg-white">
                        <input
                            required
                            value={ProductPrice}
                            placeholder="Price ($)"
                            onChange={(e) => { setProductPrice(e.target.value) }}
                            type="number"
                            name='ProductPrice'
                            className='ProductPrice w-full focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                        />
                    </div>

                    <div className="flex items-center gap-4 py-1">
                        <span className="text-xs font-bold text-gray-500">Category:</span>
                        <select
                            name="category"
                            className='border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none cursor-pointer'
                            value={ProductCategory}
                            onChange={(e) => { setProductCategory(e.target.value) }}
                        >
                            <option value="Shoes">Shoes</option>
                            <option value="Clothes">Clothes</option>
                            <option value="Mobiles">Mobiles</option>
                            <option value="Laptops">Laptops</option>
                            <option value="Hats">Hats</option>
                        </select>
                    </div>

                    <div>
                        <span className="text-xs font-bold text-gray-500 block mb-1">Available Sizes:</span>
                        <div className="Size flex gap-4 text-sm" name="Sizes">
                            {["S", "M", "L", "XL"].map((sz) => (
                                <label key={sz} className="flex items-center gap-1 cursor-pointer">
                                    <span>{sz}</span>
                                    <input
                                        type="checkbox"
                                        name={sz}
                                        checked={Size.includes(sz)}
                                        onChange={(e) => {
                                            e.target.checked
                                                ? setSize(prev => [...prev, e.target.name])
                                                : setSize(prev => prev.filter((ite) => (ite !== e.target.name)))
                                        }}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <span className="text-xs font-bold text-gray-500 block mb-1">Available Colors:</span>
                        <div className="Size flex flex-wrap gap-3 text-xs" name="Colors">
                            {["red", "blue", "green", "pink", "gray", "black", "orange", "cyan"].map((clr) => (
                                <label key={clr} className="flex items-center gap-1 capitalize cursor-pointer">
                                    <span>{clr}</span>
                                    <input
                                        name={clr}
                                        type="checkbox"
                                        checked={ProductColors.includes(clr)}
                                        onChange={(e) => {
                                            e.target.checked
                                                ? setProductColors(prev => [...prev, clr])
                                                : setProductColors(prev => prev.filter((ite) => (ite !== clr)))
                                        }}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <input
                            type="number"
                            name='ProductStock'
                            value={ProductStock}
                            placeholder='Product Stock'
                            className='w-full focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                            onChange={(e) => { setProductStock(e.target.value) }}
                        />
                    </div>

                    <div className="flex gap-2 items-center">
                        <input
                            type="text"
                            value={Tags}
                            placeholder='Add Product Tag'
                            className='w-[70%] focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                            onChange={(e) => { setTags(e.target.value) }}
                        />
                        <button
                            type="button"
                            onClick={() => {
                                if (Tags.trim()) {
                                    setProductTags(prev => [...prev, Tags.trim()]);
                                    setTags("");
                                }
                            }}
                            className="bg-gray-200 hover:bg-gray-300 text-black text-xs font-bold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                        >
                            Add Tag
                        </button>
                    </div>

                    {ProductTags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {ProductTags.map((t, i) => (
                                <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                    #{t}
                                </span>
                            ))}
                        </div>
                    )}

                    <div>
                        <input
                            type="number"
                            name='DiscountCode'
                            value={ProductCode}
                            placeholder='Discount Code Number'
                            className='w-full focus:outline-none border-b pb-2 border-b-gray-300 text-sm'
                            onChange={(e) => { setProductCode(e.target.value) }}
                        />
                    </div>

                    <div className="mt-4">
                        <input
                            type="submit"
                            disabled={submitting}
                            value={submitting ? "Publishing..." : "Create Product"}
                            className='bg-black text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-gray-800 transition-colors'
                        />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default CreateProduct
