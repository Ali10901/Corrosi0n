import Contact from "./SideComponents/Contact";
import FooterLinks from "./SideComponents/FooterLinks";
import Mainbtn from "./SideComponents/Mainbtn";
import FooterBG from './assets/FooterBG.png'
export default function Footer(){
    return(
        <>
            <div style={{backgroundImage:`url(${FooterBG})`}} className="px-10 py-20 md:px-20 xl:px-44 w-full h-auto bg-cover bg-center bg-no-repeat flex flex-col items-start justify-center gap-y-28">
                <div className="flex flex-col lg:flex-row items-center sm:items-start md:items-center justify-between gap-10 w-full">
                    <h2 className="text-[30px] sm:text-start text-center">Have a any questions?
                    Contact Us</h2>
                    <div className="flex flex-col md:flex-row justify-center items-start md:items-center gap-8">
                        <Contact img='./src/Components/assets/call.png' text='Phone Number' para='+0(850) 544 7514'/>
                        <Contact img='./src/Components/assets/email.png' text='E-Mail Address' para='hello@crosson.com'/>
                        <Contact img='./src/Components/assets/location.png' text='Headquarters' para='One Apple Park Way; Cupertino CA 95014, U.S.A.'/>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row items-start md:items-center justify-between gap-20 w-full">
                    <div className="flex gap-y-16 flex-wrap md:flex-row justify-center sm:justify-start items-start w-auto lg:w-2/3 gap-x-28">
                        <FooterLinks heading='Products' link1='Filling Machines' link2='Bottle Filling Series' link3='Package Machines' link4='Linear Machines' link5='Rotary Machines'/>
                        <FooterLinks heading='Solutions' link1='End  of Line Solutions' link2='Food Industry Machines Software' link3='Research Solutions' link4='Conveyor Solutions' link5='Special Solutions Your Needs'/>
                        <FooterLinks heading='Corporate' link1='About Us' link2='Our Values' link3='Human Resorces' link4='News' link5='Contact'/>
                    </div>
                    <div className="flex flex-col sm:gap-y-0 gap-y-10 sm:flex-row sm:items-start items-center justify-center w-auto lg:w-2/5 gap-x-8">
                        <img src="./src/Components/assets/carrer ladder.png" alt="carrer ladder" />
                        <div className="flex flex-col gap-y-10 sm:text-start text-center items-center sm:items-start justify-center">
                            <h2 className="text-[32px]">Career Opportunities</h2>
                            <p className="text-[16px]">Cake pudding lollipop pastry cupcake chocolate. Gummi bears halvah sesame snaps.</p>
                            <Mainbtn btnText='Opening Positions'/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col md:gap-y-0 gap-y-2  text-center md:text-normal md:flex-row text-sm md:justify-between items-center px-10 pt-10 pb-14 md:px-20 xl:px-44 w-full h-auto">
                <p>Copyright by Erkan Giris  |  All rights reserverd</p>
                <p>Our Privacy and Personal Data Protection Policy  |   Terms and Conditions of Use</p>
            </div>
        </>
    )
}
