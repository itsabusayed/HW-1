import { Helmet } from "react-helmet";
import Feauture from "../Component/AboutCompo/Feauture";
import Team from "../Component/AboutCompo/team";

const About = () => {
    return (
        <div>
            <Helmet>
                <title>About Page</title>
            </Helmet>
            <Feauture />
            <Team />
        </div>
    );
};

export default About;