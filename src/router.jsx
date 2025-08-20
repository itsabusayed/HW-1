import { createBrowserRouter } from "react-router";
import Layouts from "./Layouts";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blog";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layouts/>,
    children: [
        {
            path:"/",
            element: <Home/>
        },
        {
            path:"/about",
            element: <About/>
          },
        {
            path:"/contact",
            element: <Contact/>
          },
        {
            path:"/blog",
            element: <Blog/>
          },
    ]
  },
]);

export default router;