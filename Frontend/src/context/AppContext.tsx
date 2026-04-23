
import { createContext, useContext, useEffect, useState } from "react";
import { initialState, type Credentials, type FoodEntry } from "../types";
import { useNavigate } from "react-router-dom";
import mockApi from "../assets/mockApi";


const AppContext = createContext(initialState)

export const AppProvider = ({children}:{children: React.ReactNode})=>{
  
     const navigate = useNavigate()
     const [user , setUser] = useState<User>(null)
     const [isUserFetched, setIsUserFetched] = useState(false)
     const [onBoardingCompleted, setOnBoardingCompleted] = useState(false)
     const [allFoodLogs, setAllFoodLogs] = useState<FoodEntry[]>([])
     const [allActivityLogs, setAllActivityLogs] = useState<ActivityEntry[]>([])
    
     
      const signup = async(Credentials :Credentials)=>{
        const {data} = await mockApi.auth.register(Credentials)
        setUser(data.user)
        if(data?.user?.age && data?.user?.weight && data?.user?.goal){
            setOnBoardingCompleted(true)
      }
     localStorage.setItem("token",data.jwt)
    }
const login = async(Credentials :Credentials)=>{
    const {data} = await mockApi.auth.login(Credentials)
    setUser({...data.user,token:data.jwt})
    if(data?.user?.age && data?.user?.weight && data?.user?.goal){
        setOnBoardingCompleted(true)
  }
   localStorage.setItem("token",data.jwt)
}
const fetchUser = async(token:string)=>{
    const {data} = await mockApi.user.me()      
    setUser({...data,token})
    if(data?.age && data?.weight && data?.goal){
        setOnBoardingCompleted(true)
    }
    setIsUserFetched(true)
}
  const fetchFoodLogs = async()=>{
    const {data} = await mockApi.foodLogs.list()
    setAllFoodLogs(data)
  }
  const fetchActivity = async()=>{
    const {data} = await mockApi.activityLogs.list()
    setAllActivityLogs(data)
  }

    const logout = ()=>{
        localStorage.removeItem("token")
        setUser(null)
        setAllFoodLogs([])
        setAllActivityLogs([])
        setOnBoardingCompleted(false)
        navigate("/")
    }


  useEffect(()=>{
    const token = localStorage.getItem("token")
    if(token){
        (async()=>{
        await fetchUser(token)
        await fetchFoodLogs()
        await fetchActivity()
        })()
    }else{
        setIsUserFetched(true)
    }   
  },[])

     const value ={user ,setUser,isUserFetched,fetchUser , signup , login , logout ,setOnBoardingCompleted, onBoardingCompleted , allFoodLogs , setAllFoodLogs, allActivityLogs, setAllActivityLogs}

    return <AppContext.Provider value={value}>
{children}
    </AppContext.Provider>
}

export const useAppContext  = ()=>useContext(AppContext)