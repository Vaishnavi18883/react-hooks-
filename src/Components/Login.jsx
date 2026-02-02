import React, { useContext, useState } from 'react'
import AuthContext from '../Context/AuthContext'

const Login = () => {
    const { state, dispatch } = useContext(AuthContext)
    const[name,setName]= useState("")
    return (
        <div>

            {!state.isAuth ? (
                <div>
                    <h2>Login</h2>
                    <input 
                        type="text" 
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <button onClick={() => dispatch({ type: "isLogin", payload: name })}>Login</button>
                </div>

            ) : (

                <div>

                    Welcome {state.name}

                    <button onClick={() => dispatch({ type: "isLogout" })}>Logout</button>

                </div>
            )}


        </div>
    )
}

export default Login