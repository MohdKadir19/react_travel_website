import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Country from "./Pages/Country";
import Contact from "./Pages/Contact";
import AppLayout from "./components/Layout/AppLayout";
import ErrorPage from "./Pages/ErrorPage";
import Gallery from "./Pages/Gallery";
import OurServices from "./Pages/OurServices";
import CountryDetails from "./Pages/CountryDetails";
import WebDevlopmemt from "./Pages/WebDevlopmemt";


function App() {
  const router = createBrowserRouter([
    {
    path:"/",
    element:<AppLayout />,
    errorElement : <ErrorPage/>,
    children : [
      {
        path: "/",
        element: <Home/>,
      },
      {
        path:"about",
        element:<About/>
      },
      {
        path:"services",
        element:<OurServices/>
      },
      {
        path:"services/web-development",
        element:<WebDevlopmemt/>
      },
      {
        path:"Gallery",
        element:<Gallery />
      },
      {
        path:"country",
        element:<Country />
      },
      {
        path:"country/:id",
        element:<CountryDetails />
      },
      {
        path:"contact",
        element:<Contact />
      } 
           
    ]
  }
   
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
