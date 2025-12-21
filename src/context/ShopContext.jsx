import { createContext, useEffect } from "react";
import { products } from '../assets/assets';
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  //const [token,setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):false)
     // const [doctors,setDoctors] = useState([])
   //  const [userData,setUserData] = useState(false)
   const [search, setSearch]=useState('')
   const [showSearch,setShowSearch]=useState(true)
   const [cartItems, setCartItems] = useState({});
   const navigate = useNavigate()
  const currency = 'PKR';
  const delivery_fee =0;



const addToCart = async (itemId,size)=>{

 if (!size) {
      toast.error("Please enter size");
      return;
    }
    toast.success("Added to cart");

  let cartData = structuredClone(cartItems);

  if(cartData[itemId]){
    if(cartData[itemId][size]){
      cartData[itemId][size] +=1
    }
    else{
      cartData[itemId][size] = 1;
    }
  }
  else{
    cartData[itemId]={}
    cartData[itemId][size]=1;
  }
  setCartItems(cartData);
}

const getCartCount = () =>{
  let totalCount = 0;
  for(const items in cartItems){
    for(const item in cartItems[items]){
      try {
        if(cartItems[items][item] > 0 ){
          totalCount += cartItems[items][item];
        }
      } catch (error) {
        
      }
    }
  }
  return totalCount;
}
const updateQuantity = async (itemId , size,quantity)=>{
  let cartData = structuredClone(cartItems);
  cartData[itemId][size]=quantity;
  setCartItems(cartData);
}
const getCartAmount = ()=>{
  let totalAmount = 0;
  for(const items in cartItems){
    let itemInfo = products.find((product)=> product._id === items);
    for(const item in cartItems[items]){
      try{
        if(cartItems[items][item] > 0){
          totalAmount += itemInfo.price * cartItems[items][item];
        }
      }
      catch(error){

      }
    }
  }
  return totalAmount;
}

  const value = {
    products,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    currency,
    delivery_fee,
    navigate,
    search,setSearch,
    showSearch,setShowSearch,
   // token,
   // setToken,
   //  userData,
   // setUserData,
  };



  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
