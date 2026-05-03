import axios from "axios";
import { createContext, use, useEffect, useState } from "react";
import { toast } from "react-toastify";



export const AppContent = createContext()

export const AppContextProvider = (props) =>{

    axios.defaults.withCredentials=true

    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [isLoggedIn, setisLoggedIn]= useState(false)
    const [userData, setuserData]= useState(false)

    const getAuthState=async ()=>{
        try{
            const {data}=await axios.get(backendUrl+'/api/auth/is-auth')
            if (data.success){
                setisLoggedIn(true)
                getuserData()
            }
        }catch(error){
            toast.error(error.message)
        }
    }

    const getuserData= async ()=>{
        try{
            const {data}= await axios.get(backendUrl+'/api/user/data')
            data.success ? setuserData(data.userData) : toast.error(data.message)
        }catch(error){
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getAuthState();
    },[])

    const value={
        backendUrl,
        isLoggedIn,
        setisLoggedIn,
        userData,
        setuserData,
        getuserData
    }

    return (
        <AppContent.Provider value={value}>
            {props.children}
        </AppContent.Provider>
    )
}
