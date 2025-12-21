import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate } from "react-router-dom";

const RelatedProducts = ({ catagory, productId }) => {
  const { products } = useContext(ShopContext);
  const navigate = useNavigate();
  const [relProd, setRelProd] = useState([]);

  useEffect(() => {
    if (!products?.length || !catagory) return;

    const filteredProducts = products.filter(
      (item) => item.catagory === catagory && item._id !== productId
    );

    setRelProd(filteredProducts);
  }, [products, catagory, productId]);

  if (relProd.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h2 className="text-3xl font-medium">Related Products</h2>
      <p className="sm:w-1/3 text-center text-sm">
        Browse similar products you may like.
      </p>

      <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {relProd.slice(0, 5).map((item) => (
          <div
            key={item._id}
            onClick={() => {
              navigate(`/product/${item._id}`);
              window.scrollTo(0, 0);
            }}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-full h-48 bg-blue-50">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4">
              <p className="text-lg font-medium">{item.name}</p>
              <p className="text-sm text-gray-600">
                <strong>Stock:</strong> {item.stock}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          navigate("/shop");
          window.scrollTo(0, 0);
        }}
        className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 hover:bg-blue-100"
      >
        More
      </button>
    </div>
  );
};

export default RelatedProducts;
