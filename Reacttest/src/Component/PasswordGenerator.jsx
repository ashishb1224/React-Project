import React, { useCallback, useEffect, useRef, useState } from "react";

function PasswordGenator() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setpassword] = useState("");

  const PasswordRef = useRef(null);

  const passwordgenerator = useCallback(() => {
    let pass = "";
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    if (numberAllowed) str += "1234567890";
    if (charAllowed) str += "!@#$%^&*()_-+={}[]/`~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordtoclipboard = useCallback(() => {
    PasswordRef.current?.select();
    PasswordRef.current?.setSelectionRange(0,100);
    window.navigator.clipboard.writeText(password);
    // alert("Password Copied!")
  }, [password]);

  useEffect(() => {
    // passwordgenerator();
  }, [length, numberAllowed, charAllowed, passwordgenerator]);
  return (
    <div className="w-screen flex justify-center py-10 text-orange-500">
      <div className="bg-gray-700 w-120 flex flex-col items-center gap-4 rounded-2xl px-10 py-10">
        <h1 className="text-white text-2xl">Password Generator</h1>
        <div className="overflow-auto rounded-lg">
          <input
            type="text"
            value={password}
            placeholder="Password"
            readOnly
            ref={PasswordRef}
            className="bg-white outline-0 w-70 h-10 px-2"
          />
          <button
            onClick={copyPasswordtoclipboard}
            className="bg-blue-900 text-white px-2 h-10"
          >
            Copy
          </button>
        </div>
        <div className="text-sm flex gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(Number(e.target.value));
              }}
            />
            <label>length:{length} </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberinput"
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}
            />
            <label>Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label>Charactor</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PasswordGenator;
