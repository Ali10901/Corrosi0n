import CNews from "../SideComponents/CNews";
import TitlesFull from "../SideComponents/TitlesFull";
import NewsBg from '../assets/BackgroundN.png';

export default function News(){
    return(
        <div className="px-10 md:px-20 xl:px-44 py-20 flex flex-col items-start justify-center gap-y-10 bg-right bg-no-repeat bg-contain border-2" style={{backgroundImage:`url(${NewsBg})`}}>
            <TitlesFull heading='News from Crosson' para='Cake pudding lollipop pastry cupcake chocolate. Gummi bears halvah sesame snaps chocolate cake gummies sugar plum cotton candy cupcake sweet' gray='COMPANY NEWS'/>
            <div className="w-full h-auto flex flex-col lg:flex-row lg:justify-start justify-center lg:items-center items-start gap-14 sm:gap-10">
                <CNews img='./src/Components/assets/news1.png' heading='Crosson Holding’s 58th ordinary general assembly convened' para='Toffee sweet roll caramels oat cake lemon drops cupcake sweet roll halvah ice cream.'/>
                <CNews img='./src/Components/assets/news2.png' heading='Crosson Holding’s new Board of Directors has been determined.' para='Toffee sweet roll caramels oat cake lemon drops cupcake sweet roll halvah ice cream.'/>
            </div>
        </div>
    )
}