import Home from "../Components/Home";
import {Navigate,Outlet} from 'react-router';
import { useSelector } from "react-redux";
import { type RootState } from "../store/store";

const PrivateRoute = () => {
 const token = useSelector((state:RootState)=>state.auth.token);
  const isLoggedIn = Boolean(token);

 return isLoggedIn? <Outlet/>:<Navigate to="/login"/>
}

export const privateRoute = [
  {
    element:<PrivateRoute/>,
    children:[
      {
        path:'/',
        element:<Home/>
      }
    ]
  }
]