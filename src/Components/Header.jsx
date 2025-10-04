import Contact from "./SideComponents/Contact"
export default function Header(){
    return(
        <header>
            <div className="flex justify-center sm:justify-between w-full h-auto items-center p-5 border border-[#fafafa]">
                <Contact para='+0(850) 544 7514' img='./src/Components/assets/call.png' text="Do you need help"/>
                <h1 className="font-bold text-[36px]">Crosson</h1>
                <div className="hidden sm:flex justify-center items-center gap-14">
                    <div className="flex justify-center items-center gap-7">
                        <a href=""><img src="./src/Components/assets/Vector.png" alt="linkedin icon" /></a>
                        <a href=""><img src="./src/Components/assets/insta.png" alt="insta" /></a>
                        <a href=""><img src="./src/Components/assets/twittericon.png" alt="" /></a>
                    </div>
                    <div className="flex justify-center items-center gap-0.5">
                        <img src="./src/Components/assets/us real icon.png" alt="" />
                        <div className="flex flex-col font-Inter font-normal  gap-y-0.5 justify-center items-start">
                            <p className="text-[12px] text-[#808080]">Language</p>
                            <p className="text-[13px] text-TextColor">English</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row h-auto w-full justify-center gap-10 items-center p-4 font-normal text-lg">
                <select className="bg-white sm:ml-0 ml-6" name="products" id="products1">
                    <option value="Products">Products</option>
                    <option value="value1">Some item</option>
                </select>
                <a href="#">Solutions</a>
                <a href="#">Softwares</a>
                <a href="#">Services</a>
                <a href="#">Corporate</a>
                <a href="#">News</a>
                <a href="#">Contact</a>
            </div>
        </header>
    )
}