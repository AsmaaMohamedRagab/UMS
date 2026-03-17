import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState, type ReactNode } from "react";
interface User{
    id:string,
    firstName:string,
    lastName:string
}
interface AuthContextType{
    userData:User | null,
    saveUserData:()=>void,
}
export const AuthContext=createContext<AuthContextType | null>(null)

interface AuthContextprovProps{
    children:ReactNode;
}

export default function AuthContextProvider({children}:AuthContextprovProps){

    const[userData,setUserData]=useState<User | null>(null)
    const saveUserData=()=>{
        const encodedToken=localStorage.getItem("userToken")
        if(encodedToken){
            const decodedToken=jwtDecode<User>(encodedToken)
            setUserData(decodedToken)
        }
    }

    useEffect(()=>{
    if(localStorage.getItem("userToken")){
        saveUserData()
    }
},[])

    return(
        <AuthContext.Provider value={{userData,saveUserData}}>{children}</AuthContext.Provider>
    )

}