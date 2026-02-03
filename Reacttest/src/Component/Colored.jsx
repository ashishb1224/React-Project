import React, { useState } from "react";

function Colored() {
  const [color, setcolor] = useState("blue")
  return (
    <div className="w-screen h-screen" style={{ backgroundColor: color}}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0
       px-3 py-2  shadow-lg gap-4 bg-transparent text-white rounded-4xl">
        <button onClick={() => {setcolor('red')}} className="bg-red-600 px-4 w-fit h-7 rounded-full">Red</button>
        <button onClick={() => {setcolor('green')}} className="bg-green-600 px-4 w-fit h-7 rounded-full">Green</button>
        <button onClick={() => {setcolor('blue')}} className="bg-blue-600 px-4 w-fit h-7 rounded-full">Blue</button>
        <button onClick={() => {setcolor('cyan')}} className="bg-cyan-600 px-4 w-fit h-7 rounded-full">olive</button>
        <button onClick={() => {setcolor('gray')}} className="bg-gray-600 px-4 w-fit h-7 rounded-full">Gray</button>
        <button onClick={() => {setcolor('yellow')}} className="bg-yellow-600 px-4 w-fit h-7 rounded-full">Yellow</button>
        <button onClick={() => {setcolor('pink')}} className="bg-pink-600 px-4 w-fit h-7 rounded-full">Pink</button>
        <button onClick={() => {setcolor('purple')}} className="bg-purple-600  px-4 w-fit h-7 rounded-full">Purple</button>
        <button onClick={() => {setcolor('fuchsia')}} className="bg-fuchsia-600 px-4 w-fit h-7 rounded-full">Lavender</button>
        <button onClick={() => {setcolor('white')}} className="bg-white text-black px-4 w-fit h-7 rounded-full">White</button>
        <button onClick={() => {setcolor('black')}} className="bg-black px-4 w-fit h-7 rounded-full">Black</button>
      </div>
    </div>
  );
}

export default Colored;
