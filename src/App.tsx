import {RouterProvider} from 'react-router';
import appRoutes from './Routes/appRoutes';
import {Provider} from 'react-redux';
import {store} from './store/store';


export default function App(){
  return(
    <>
    <Provider store={store}>
<RouterProvider router={appRoutes}>

</RouterProvider>
    </Provider>

    </>
  );
}