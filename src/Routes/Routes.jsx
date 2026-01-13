import { createBrowserRouter } from "react-router";
import MainLayouts from "../Layouts/MainLayouts";
import Home from "../Pages/Home/Home";
import Book from "../components/Books/Book";
import BokkDetails from "../Pages/Home/book-Details/BokkDetails";



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayouts></MainLayouts>,
    children:[
        {
            path:'/',
            index: true,
            element:<Home></Home>

        },
     {
        path: '/book/:id',
        element : <BokkDetails></BokkDetails>
     }
    ]
  },
]);

export default router;