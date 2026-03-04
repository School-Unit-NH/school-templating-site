import DemoPageWrapper from "../components/DemoPageWrapper";
import { useContext } from "react";
import { SwitchContext } from "../contexts/SwitchContext";
import HomePage1 from "./home/HomePage1";
import HomePage2 from "./home/HomePage2";
import HomePage3 from "./home/HomePage3";
import HomePage4 from "./home/HomePage4";
import SEO from "../components/SEO";

export default function HomePage() {
    const { switchContext } = useContext(SwitchContext);
    const [homePage] = switchContext.homePage;
    return (
        <>
            <SEO
                title={`Fintech Landing Page ${homePage}`}
                description="Explore our collection of premium, high-performance fintech landing pages designed for conversion and user engagement."
            />
            <DemoPageWrapper demoNumber={homePage - 1}>
                <HomePage1 />
                <HomePage2 />
                <HomePage3 />
                <HomePage4 />
            </DemoPageWrapper>
        </>
    );
}