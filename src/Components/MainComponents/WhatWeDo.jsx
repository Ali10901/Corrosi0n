import Background from "../assets/Background.png"
import AboutUsGoals from "../SideComponents/AboutUsGoals"
import Contact from "../SideComponents/Contact"
import Machines from "../SideComponents/Machines"
import MachinesItems from "../SideComponents/MachinesItem"
import Titles from "../SideComponents/Titles"

export default function WhatWeDo(){
    return(
        <div className="WhatWeDo w-full h-auto border-2">
            <div className="w-full h-auto flex flex-col pt-32 justify-between items-start gap-14 bg-no-repeat bg-cover bg-center border-2 px-10 md:px-20 xl:px-44" style={{backgroundImage:`url(${Background})`}}>
                <div className="flex lg:flex-row flex-col lg:gap-0 gap-14 justify-center items-center">
                    <Titles heading='With our flexible production capacity and high technology, we produce customized solutions for your needs.' gray='WHAT WE DO'/>
                    <AboutUsGoals img='./src/Components/assets/watch.png' title='Watch Our Machines' para='2.34Min, 14.7MB'/>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-10">
                    <Machines bgC='transparent' img='./src/Components/assets/filling.png' para='Filling and Packaging Machines'/>
                    <Machines img='./src/Components/assets/end od line.png' para='End  of Line Solutions'/>
                    <Machines img='./src/Components/assets/food industry.png' para='Food Industry Machines Software'/>
                    <Machines img='./src/Components/assets/technical support.png' para='7/24 Technical Support'/>
                    <Machines img='./src/Components/assets/special solutions.png' para='Special Solutions Your Needs'/>
                </div>
            </div>
            <div className="px-5 sm:pl-10 md:pl-20 xl:pl-44 md:gap-0 gap-14 py-20 bg-white flex w-full items-start flex-col md:flex-row md:justify-between">
                <div className="flex flex-col sm:text-start text-center w-auto md:w-1/2 items-center sm:items-start justify-between gap-7">
                    <h1 className="text-[30px] ">Filling and Packaging Machines</h1>
                    <p className="text-lg text-[#9b9b9b]">Liquorice lemon drops powder chocolate liquorice candy dessert gummi bears. Caramels marzipan donut jujubes sweet roll. Powder croissant toffee shortbread chocolate sweet pie. <span className="font-semibold text-[#035397]"> Read More</span> </p>
                    <div className="flex sm:flex-row sm:items-normal items-center flex-col gap-6">
                        <MachinesItems img='./src/Components/assets/linear machines.png' para='Linear Machines'/>
                        <MachinesItems img='./src/Components/assets/rotarty machines.png' para='Rotary Machines'/>
                        <MachinesItems img='./src/Components/assets/bottle filling machine.png' para='Bottle Filling Machines'/>
                    </div>
                </div>
                <div className="hidden sm:flex flex-col w-auto md:w-2/5 justify-between gap-7">
                    <div className= "border-1 border-b-[5px] border-b-primaryYellow *: bg-[#fafafa] flex flex-row p-8 justify-start gap-14 pr-10 md:pr-20 items-center xl:pr-52">
                        <div className="flex flex-col gap-1">
                            <h5 className="text-[20px]">Let's Plan an 
                            Online Meeting</h5>
                            <div className="flex flex-row items-center gap-1">
                                <p className="text-sm text-[#939393]">We are Available Now </p>
                                <img className="w-2  h-2" src="./src/Components/assets/dana.png" alt="" />
                            </div> 
                        </div>
                        <img src="./src/Components/assets/plan.png" alt="" />
                    </div>
                    <div className="flex flex-col gap-5 items-start justify-center">
                        <h1 className="text-[24px]">Are you interested? Contact our
                        sales department now</h1>
                        <Contact para='+0(850) 544 7514' img='./src/Components/assets/call.png' text='Erkan giris / Sales Manager'/>
                        <Contact para='sales@crosson.com' img='./src/Components/assets/email.png' text='Sales Department'/>
                    </div>
                </div>
            </div>
        </div>
    )
}