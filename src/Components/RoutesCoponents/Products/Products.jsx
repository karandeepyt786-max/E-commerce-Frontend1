import React, { useEffect, useState } from 'react'
import Left from "./Left"
import Right from "./Right"
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const Products = () => {
  const { id } = useParams()
  const [SingleIs, setSingleIs] = useState(null)
  const [loading, setLoading] = useState(true)

  const GetProduct = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        `https://e-commerce-backend1-4xl3.onrender.com/Admin/GetOneProduct/${id}`,
        { withCredentials: true }
      )
      setSingleIs(response.data)
    } catch (err) {
      console.log("Error while getting one product ", err)
      setSingleIs(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (id) {
      GetProduct()
    }
  }, [id])

  if (loading) {
    return (
      <div className='w-full min-h-[60vh] flex items-center justify-center text-gray-500 font-medium'>
        Loading product details...
      </div>
    )
  }

  if (!SingleIs || !SingleIs.ProductName) {
    return (
      <div className='w-full min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center p-6'>
        <h2 className='text-2xl font-bold text-gray-700 volkhov'>Product Not Found</h2>
        <p className='text-gray-400 text-sm'>The product you are looking for does not exist or has been removed.</p>
        <Link to="/Shop" className='bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors'>
          Browse Shop
        </Link>
      </div>
    )
  }

  return (
    <div className='w-full min-h-screen bg-white'>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <Left imgSrc={SingleIs.ProductImage} />
          <Right
            Productid={id}
            AllData={SingleIs}
            ProductName={SingleIs.ProductName}
            ProductPrice={SingleIs.ProductPrice}
            ProductRating={SingleIs.ProductRating}
            ProductReviews={SingleIs.ProductReviews}
            ProductStock={SingleIs.ProductStock}
            ProductCategory={SingleIs.ProductCategory}
            ProductBrand={SingleIs.ProductBrand}
            ProductSale={SingleIs.ProductSale}
            SizeAvailable={SingleIs.SizeAvailable}
            Tags={SingleIs.Tags}
            ColorAvailable={SingleIs.ColorAvailable}
            ProductImage={SingleIs.ProductImage}
          />
        </div>
      </div>
    </div>
  )
}

export default Products
