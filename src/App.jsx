import { createBrowserRouter, RouterProvider } from "react-router";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import Home from "./Pages/Home/Home";
import Portfolio from "./Pages/Portfolio/Portfolio";


export default function App() {
  const routes=createBrowserRouter([
    {
      index:true,
      element:<Home/>
    },
    {
      path:"/home",
      element:<Home/>
    },
    {
      path:"/about",
      element:<About/>
    },
    {
      path:"/contact",
      element:<Contact/>
    },
    {
      path:"/portfolio",
      element:<Portfolio/>
    },
  ])
  return (
    <>
    <RouterProvider router={routes} ></RouterProvider>
    </>
  )
}
