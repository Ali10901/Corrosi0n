import Contact from "../SideComponents/contact"
import Mainbtn from "../SideComponents/Mainbtn"
import SliderImage from '../assets/slider image.png'
export default function Slider(){
    return(
        <div style={{backgroundImage:`url(${SliderImage})`}} className="mt-8 sm:mt-0 relative bg-no-repeat bg-cover bg-center w-full h-[895px] px-7 sm:px-20 md:px-44  flex gap-5 justify-center sm:justify-start items-center">
            <div className="w-auto lg:w-2/3 xl:w-1/2 h-auto flex flex-col gap-10 justify-center items-center sm:items-start">
                <div className="sm:text-start text-center">
                    <h1 className="text-[48px]">We make Filling & Packaging Machines for Food Industry</h1>
                    <p className="text-[18px] md:pr-36">With our flexible production capacity and high technology, we produce customized solutions for your needs.</p>
                </div>
                <div className="gap-3 justify-start flex flex-col sm:flex-row items-center">
                    <Mainbtn btnText="Our Products"/>
                    <Contact para='+0(850) 544 7514' img='./src/Components/assets/call.png' text="Sales Department"/>
                </div>
            </div>
            <img  className="hidden md:block absolute bottom-3 right-[50%] " src="./src/Components/assets/Slider Navigation.png" alt="Slider Navigation here" />
        </div>
    )
}