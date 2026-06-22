"use client";

import {useState, createContext, useContext, ReactNode} from "react"; 

type Product ={
    id:number,
    title:string,
    price:number,
    description:string,
    image :string,
    quantity:number
}

type CartContextType={
    cart:Product[],
    addToCart:(product:Product)=>void,
    removeFromCart:(id:number)=>void,
    updateQuantity:(id:number, quantity:number)=>void,
    clearCart:()=>void,
    getTotal:()=>number,
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider =({children}:{children:ReactNode})=>{
    const [cart, setCart] = useState<Product[]>([]);

    const addToCart = (product:Product)=>{
        setCart((prev)=>{
            const existing = prev.find((item)=>item.id === product.id)

            if(existing){
                return prev.map((item)=> product.id === item.id ? {...item, quantity:(item.quantity || 1)+1}: item)
            }

            return [...prev, {...product, quantity:1}];
        });
    };

    const removeFromCart = (id:number)=>{
        setCart((prev) => prev.filter((item)=>item.id !==id));
    };

    const updateQuantity = (id:number, quantity:number)=>{
        if(quantity <= 0){
            removeFromCart(id);
        } else {
            setCart((prev) => prev.map((item)=> item.id === id ? {...item, quantity} : item));
        }
    };

    const clearCart =()=> setCart([]);

    const getTotal = ()=> cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal}}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart =()=>{
    const context = useContext(CartContext);
    if(!context){
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}