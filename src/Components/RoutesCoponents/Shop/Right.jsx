import React, { lazy, Suspense, useState, useEffect } from 'react'
const ProductBox = lazy(() => import('./ProductBox'))
import axios from "axios"
import { FaAngleDown } from "react-icons/fa6";

const Right = () => {
    const [Paramspage, setParamspage] = useState(0)
    const [Sorting, setSorting] = useState("latest")
    const [products, setproducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const GetAllProducts = async (page = Paramspage, sortVal = Sorting) => {
        setLoading(true);
        try {
            const res = await axios.get(`https://e-commerce-backend1-4xl3.onrender.com/Admin/GetAllProducts/${page}/${sortVal}`);
            setproducts(res.data);
        } catch (err) {
            console.log("Error fetching products:", err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSortChange = async (e) => {
        const selectedSort = e.target.value;
        setSorting(selectedSort);
        GetAllProducts(Paramspage, selectedSort);
    };

    useEffect(() => {
        GetAllProducts(Paramspage, Sorting);
    }, [Paramspage]);

    return (
        <div className="w-full flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-b border-gray-100">
                <form className="w-full sm:w-auto" onSubmit={(e) => e.preventDefault()}>
                    <select
                        value={Sorting}
                        onChange={handleSortChange}
                        name='Sorting'
                        className="block w-full sm:w-[150px] text-sm font-bold bg-transparent border-0 focus:outline-none cursor-pointer"
                    >
                        <option value="latest">Latest</option>
                        <option value="popular">Popular</option>
                        <option value="sales">Sales</option>
                        <option value="high">High Price</option>
                        <option value="low">Low Price</option>
                    </select>
                </form>

                <div className="hidden sm:block">
                    <ul className='flex gap-3'>
                        {[3, 4, 5, 6, 7].map(num => (
                            <li key={num}>
                                <img src={`../Routes/Shop/image${num}.png`} alt="" className='w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition-opacity' />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 py-8">
                <Suspense fallback={<div className='text-3xl w-[100%] h-[100%] flex items-center justify-center'>The Products are Loading ......</div>}>
                    {loading ? (
                        <div className='col-span-full text-center py-10 text-gray-400'>Loading products...</div>
                    ) : products && products.length > 0 ? (
                        products.map((ite, index) => (
                            <ProductBox
                                key={ite._id || index}
                                ID={ite._id}
                                ProductStock={ite.ProductStock}
                                Productname={ite.ProductName}
                                ProductPrice={ite.ProductPrice}
                                ImageUrl={ite.ProductImage}
                            />
                        ))
                    ) : (
                        <div className='col-span-full text-center py-10 text-gray-400'>No Products Available</div>
                    )}
                </Suspense>
            </div>

            <div className="flex justify-center py-10 mt-auto">
                <div className="flex items-center gap-2">
                    {[0, 1, 2].map(page => (
                        <div
                            key={page}
                            className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${Paramspage === page ? 'bg-black text-white' : 'hover:bg-gray-100'}`}
                            onClick={() => setParamspage(page)}
                        >
                            {page + 1}
                        </div>
                    ))}
                    <div
                        className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100"
                        onClick={() => setParamspage(prev => prev + 1)}
                    >
                        <img src="../Routes/Shop/Right/Slide.png" className='w-2 h-2' alt="Next" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Right
