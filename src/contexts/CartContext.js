// Create Box for Cart

import { createContext, useContext, useState} from "react";

const CartContext = createContext();

// Provider Function to store and share to other components

export function CartProvider({children}){
    //Global State 
    const[cart,setCart] = useState([]);

    //Function to add products in cart
    function addCart(product){
        setCart((prevCart) => {
            const alreadyIncart = prevCart.some((item) => item.id === product.id);

            if(alreadyIncart) return prevCart;

            return [...prevCart, product];
        }
    )}
    

    //Remove Function
    function removeFromCart(id){
        setCart((prevCart) => prevCart.filter((item) => item.id !==id));
    }

    return(
        <CartContext.Provider value={{cart,addCart,removeFromCart}}>   
            {children}
        </CartContext.Provider>
    )
};

export function useCart(){
    return useContext(CartContext)
}