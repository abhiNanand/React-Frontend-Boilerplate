import Login from "../Auth/Login";
import Signup from "../Auth/Signup";
import {Navigate,Outlet} from 'react-router';
import { useSelector } from "react-redux";
import { type RootState } from "../store/store";

const PublicRoute = () =>{
  const token = useSelector((state:RootState)=>state.auth.token);
  const isLoggedIn = Boolean(token);
  return isLoggedIn? <Navigate to="/"/>:<Outlet/>
}
export const publicRoutes = [
  {
    element:<PublicRoute/>,
    children:[
      {
        path:'/login',
        element:<Login/>,
        title:'Login',
      },
      {
        path:'/singup',
        element:<Signup/>,
        title:'signup',
      },
    ]
  }
]