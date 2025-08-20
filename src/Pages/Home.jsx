import { Helmet } from "react-helmet";
import Hero from "../Component/HomeCompnent/Hero";
import Statics from "../Component/HomeCompnent/Statics";

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Home Page</title>
            </Helmet>
            <Hero/>
            <Statics/>
        </div>
    );
};

export default Home;