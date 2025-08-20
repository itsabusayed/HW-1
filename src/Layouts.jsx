import { Outlet } from "react-router";
import Header from "./Component/Header";
import Footer from "./Component/footer";


const Layouts = () => {
    return (
        <>
         <Header/>
         <Outlet/>
         <Footer/>   
        </>
    );
};

export default Layouts;