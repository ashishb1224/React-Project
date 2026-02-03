import { useState, useEffect } from "react";
import "./App.css";
import { ThemeProvider } from "./Contexts/Theme";
import ThemeBtn from "./Component/ThemeBtn";
import Card from "./Component/Card";

function App() {
  const [ThemeMode, setThemeMode] = useState("light")

  const darkmode = () =>{
    setThemeMode("dark")
  }
  const Lightmode = () =>{
    setThemeMode("light")
  }

  useEffect(() => {
    document.querySelector('html').classList.remove("light","dark")
    document.querySelector('html').classList.add(ThemeMode)
  }, [ThemeMode])

  return (
    <>
    <ThemeProvider value={{ThemeMode, darkmode, Lightmode}}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeBtn/>
          </div>

          <div className="w-full max-w-sm mx-auto"><Card/></div>
        </div>
      </div>
    </ThemeProvider>
    </>
  );
}

export default App;
