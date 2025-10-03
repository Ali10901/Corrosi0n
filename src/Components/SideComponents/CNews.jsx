import Mainbtn from "./Mainbtn";

export default function CNews(props){
    return(
        <div className="w-auto h-auto flex flex-col sm:flex-row items-center justify-center gap-10">
            <img className="w-auto" src={props.img} alt="" />
            <div className="flex flex-col gap-5 items-center text-center sm:text-start sm:items-start justify-center">
                <h4 className="text-2xl">{props.heading}</h4>
                <p className="text-lg text-[#7a7a7a]">{props.para}</p>
                <Mainbtn btnText='Read More'/>
            </div>
        </div>
    )
}