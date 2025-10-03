import Slider from "./MainComponents/Slider";
import AboutUs from "./MainComponents/AboutUs";
import WhatWeDo from "./MainComponents/WhatWeDo";
import News from "./MainComponents/New";
import HowWeDo from "./MainComponents/HowWeDo";
export default function Main(){
    return(
        <main className="w-full h-auto">
            <Slider/>
            <AboutUs/>
            <WhatWeDo/>
            <HowWeDo/>
            <News/>
        </main>
    )
}