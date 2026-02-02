import { createContext, useReducer } from "react";


export const AuthContext= createContext();
const initialState= {
    isAuth : false,
    name : null
}


const reducer =((state,action)=>{
    switch(action.type){
        case "isLogin":
            return{
                ...state,
                isAuth :true,
                name:action.payload
            };
        case "isLogout":
            return{
                isAuth: false,
                name: null
            };
        default:
            return state;
    }

})



export const AuthProvider = ({children})=>{
    const [state,dispatch]= useReducer(reducer,initialState);
    return(
        <AuthContext.Provider value={{state,dispatch}}>
            {children}
        </AuthContext.Provider>
    )

}


export default AuthContext;