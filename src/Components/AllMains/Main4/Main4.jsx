import React, { useMemo, useState, useEffect } from 'react'
import Main4Products from './Main4Products'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const Main4 = () => {
    const navigate = useNavigate()
    const [products, setproducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");

    const GetAllProducts = async () => {
        try {
            const res = await axios.get("https://e-commerce-backend1-4xl3.onrender.com/Admin/GetAllProducts/0/latest");
            setproducts(res.data);
        } catch (err) {
            console.log("Error loading products:", err.message);
        }
    };

    useEffect(() => {
        GetAllProducts();
    }, []);

    const filteredProducts = useMemo(() => {
        if (!products || products.length === 0) return [];
        if (selectedCategory === "All") return products;
        if (selectedCategory === "Discount Deals") {
            return products.filter(p => Number(p.ProductSale) > 0);
        }
        return products.filter(p =>
            p.ProductCategory?.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            p.Tags?.some(t => t.toLowerCase().includes(selectedCategory.toLowerCase()))
        );
    }, [products, selectedCategory]);

    const productsGet = useMemo(() => {
        if (filteredProducts.length === 0) {
            return <div className="col-span-full text-center text-gray-400 py-8">No products found in this category.</div>
        }
        return filteredProducts.map((ite, index) => (
            <Main4Products key={ite._id || index} {...ite} />
        ))
    }, [filteredProducts])

    return (
        <div className='w-[95%] lg:w-[80%] flex flex-col items-center gap-8 pb-20 mt-20'>
            <div className="flex flex-col gap-5 items-center">
                <div className="text-[28px] sm:text-[36px] lg:text-[48px] volkhov text-[#484848] text-center">New Arrivals</div>
                <div className="text-[14px] sm:text-[16px] text-center max-w-[600px] text-[#8A8A8A]">
                    Discover the latest high-end fashion pieces designed with premium craft and contemporary elegance.
                </div>
                <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6">
                    {["All", "Men's Fashion", "Women's Fashion", "Women Accessories", "Men Accessories", "Discount Deals"].map((cat) => (
                        <div
                            key={cat}
                            onClick={() => setSelectedCategory(cat === selectedCategory ? "All" : cat)}
                            className={`px-6 py-2 rounded-full border transition-all cursor-pointer text-sm font-medium ${selectedCategory === cat
                                    ? "bg-black text-white border-black"
                                    : "text-[#8A8A8A] bg-[#FAFAFA] border-transparent hover:border-black hover:text-black"
                                }`}
                        >
                            {cat}
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10 justify-items-center">
                {productsGet}
            </div>

            <button
                onClick={() => navigate("/Shop")}
                className="bg-black text-white px-10 py-3 rounded-md hover:bg-gray-800 transition-colors font-medium cursor-pointer"
            >
                View More
            </button>
        </div>
    )
}

export default Main4
