import {createBrowserRouter} from 'react-router';
import { privateRoute } from './Private';
import { publicRoutes } from './Public';


const appRoutes = createBrowserRouter([
...privateRoute,
...publicRoutes,
]);

 

 export default appRoutes;