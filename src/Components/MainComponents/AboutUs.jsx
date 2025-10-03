import AboutUsGoals from "../SideComponents/AboutUsGoals";
import Mainbtn from "../SideComponents/Mainbtn";
import Titles from '../SideComponents/Titles';
export default function AboutUs(){
    return(
        <div className="h-auto w-full px-5 sm:px-10 md:px-16 lg:px-20 xl:px-44 pt-28 flex flex-col md:flex-row gap-14 pb-14">
            <div className="flex w-auto md:w-2/3 lg:w-1/2 flex-col gap-9 items-center md:items-start">
                <Titles heading="Crosson is an international group 
                dedicated to the food industry" gray="WHO WE ARE"/>
                <p className="text-[#4d4d4d] text-center md:text-start xl:pr-48">Crosson has twenty years’ experience in food, quality, automation and software which has been established in the food sector for Research, Efficiency and Solution Production.
                </p>
                <p className="text-[#4d4d4d] text-center md:text-start xl:pr-56" >It was not long to discover that supported to knowledge by scientific perspectives, would be the solution to the real needs of the sector. </p>
                <div className="flex flex-row gap-5 items-center">
                    <Mainbtn btnText="About Us"/>
                    <a className="underline" href="#">Quality Certificate</a>
                </div>
            </div>
            <div className="flex flex-col gap-[90px] items-start justify-center">
                <AboutUsGoals title="Exported to 24 Countries" para="168 companies in 24 countries use our machines" img="./src/Components/assets/exported real.png"/>
                <AboutUsGoals title="8 Billion Products Per Day" para="8 billion products are produced daily from our machines." img="./src/Components/assets/8 billion.png"/>
                <AboutUsGoals title="We touch 850 million people a day" para="850 million people use products made by their machines every day" img="./src/Components/assets/we touch.png"/>
            </div>
        </div>
    )
}