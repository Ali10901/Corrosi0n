export default function Titles(props){
    return(
        <div className="font-Roboto flex flex-col gap-0 items-center md:items-start ">
            <p className="font-bold text-[#b7b7b7]">{props.gray}</p>
            <h1 className="text-center md:text-start font-normal text-[48px]">{props.heading}</h1>
        </div>
    )
}