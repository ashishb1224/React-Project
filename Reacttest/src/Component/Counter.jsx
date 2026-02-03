import { useState } from "react";

function Counter() {
  const [count, setcount] = useState(0);

  const Increment = () => {
    setcount(count + 1);
  };

  const Decrement = () => {
    if (count > 0) {
      setcount(count - 1);
    }
  };

  const Reset = () => {
    setcount(0);
  };

  return (
    <div className="w-full h-screen flex justify-center bg-indigo-400">
      <div className="flex flex-col justify-center gap-4">
        <h1 className="text-6xl text-center">Counter Value : {count}</h1>

        <div className="flex gap-2">
          <button
            onClick={Increment}
            className="text-3xl bg-gray-500 rounded-4xl p-2 text-white"
          >
            Increment
          </button>

          <button
            onClick={Reset}
            className="text-3xl bg-gray-500 rounded-4xl p-2 text-white"
          >
            Reset
          </button>

          <button
            onClick={Decrement}
            className="text-3xl bg-gray-500 rounded-4xl p-2 text-white"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
