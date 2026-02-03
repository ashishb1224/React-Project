import React from 'react'
import UserContext from './Usecontext'

const UsercontextProvider = ({children}) => {
    const [User, setUser] =React.useState(null)
    return(
        <UserContext.Provider value={{User, setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UsercontextProvider;