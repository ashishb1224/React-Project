
import './App.css'

import Login from './component/Login'
import Profile from './component/Profile'
import UsercontextProvider from './Context/UsercontextProvider'

function App() {


  return (
    <>
      <UsercontextProvider>
        <h1 className='text-5xl'>Login</h1>
        <div>
          <Login/>
          <Profile/>
        </div>
      </UsercontextProvider>
    </>
  )
}

export default App
