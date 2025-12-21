import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products,addToCart } = useContext(ShopContext);

  const [productInfo, setProductInfo] = useState(null);
  const [size, setSize] = useState("0");

  useEffect(() => {
    const product = products.find(item => item._id === productId);
    if (product) {
      setProductInfo(product);
    }
  }, [productId, products]);

 

  if (!productInfo) return null;

  return (
    <div className="border-t pt-10">
      <div className="flex flex-col sm:flex-row gap-10">

        {/* LEFT - Image */}
        <div className="flex-1">
          <div className="w-full h-50 bg-gray-100 rounded-xl overflow-hidden">
            <img
              src={productInfo.image}
              alt={productInfo.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT - Details */}
        <div className="flex-1 space-y-5">

          {/* Product Name */}
          <h1 className="text-3xl font-semibold text-gray-800">
            {productInfo.name}
          </h1>

          {/* Stock */}
          <p className="text-gray-600">
            <strong>Stock:</strong> {productInfo.stock}
          </p>

          {/* Size Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Size
            </label>
            <input
              type="text"
              placeholder="Enter size"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-40 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={()=>addToCart(productInfo._id,size)}
            className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add to Cart
          </button>

        </div>
      </div>
      <RelatedProducts
  catagory={productInfo.catagory}
  productId={productId}
/>
    </div>
  );
};

export default Product;
