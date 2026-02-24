import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const Shop = () => {
  const navigate = useNavigate()
  const { catagory } = useParams()
  const { products, search, showSearch } = useContext(ShopContext)

  const [filterProd, setFilterProd] = useState([])
  const [showFilter, setShowFilter] = useState(false)

  // ✅ Dynamic categories
  const categories = useMemo(() => {
    return [...new Set(products.map(item => item.catagory))]
  }, [products])

  // ✅ Category + Search Filter
  useEffect(() => {
    let filtered = [...products]

    // Category filter
    if (catagory) {
      filtered = filtered.filter(
        item => item.catagory === catagory
      )
    }

    // Search filter
    if (showSearch && search.trim() !== '') {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    setFilterProd(filtered)
  }, [products, catagory, search, showSearch])

  return (
    <div>
      <p className="text-gray-600">Browse through the top products.</p>

      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        {/* Mobile Filter Button */}
        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
            showFilter ? 'bg-black text-white' : ''
          }`}
          onClick={() => setShowFilter(prev => !prev)}
        >
          Filters
        </button>

        {/* Filters */}
        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {categories.map((item, index) => (
            <p
              key={index}
              onClick={() =>
                catagory === item
                  ? navigate('/shop')
                  : navigate(`/shop/${item}`)
              }
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer
                ${catagory === item ? 'bg-indigo-100 text-black' : ''}
              `}
            >
              {item}
            </p>
          ))}
        </div>

        {/* Products Grid */}
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6">
          {filterProd.length > 0 ? (
            filterProd.map(item => (
              <div
                key={item._id}
                onClick={() => navigate(`/product/${item._id}`)}
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500"
              >
                <div className="w-full h-48 sm:h-56 bg-blue-50 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={item.image}
                    alt={item.name}
                  />
                </div>

                <div className="p-4">
                  <p className="text-gray-900 text-lg font-medium">
                    {item.name}
                  </p>
                  <p>
                    <strong>Stock:</strong> {item.stock}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No products found
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Shop
