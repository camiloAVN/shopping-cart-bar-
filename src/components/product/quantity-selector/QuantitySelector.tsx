"use client";

import { useState } from "react";
import { IoAddCircleOutline, IoRemoveCircle } from "react-icons/io5";

interface Props{
    quantity:number;
}


export const QuantitySelector = ({quantity}:Props) => {

    const [count, setCount] = useState(quantity);

    const onQuantityChanged =(value:number)=>{
        if(count + value < 1) return;

        setCount(count + value);

    }


  return (
    <div className="flex justify-center items-center">
        <button onClick={()=>onQuantityChanged(-1)}>
            <IoRemoveCircle size={60} className="text-blue-500"/>
        </button>
        <div className="w-20 h-12 mx-3 px-2 bg-gray-100 rounded flex items-center justify-center border-blue-500 shadow-[0_0_20px_#3b82f6] ">
            <span className="text-2xl">
                {count}
            </span>
        </div>

        <button onClick={()=>onQuantityChanged(+1)}>
            <IoAddCircleOutline size={60} className="text-blue-500"/>
        </button>

    </div>
  )
}
