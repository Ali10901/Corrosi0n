export default function TitlesFull(props){
    return(
        <div className="font-Roboto w-auto xl:w-2/3 flex flex-col gap-0 items-center md:items-start ">
            <p className="font-bold text-[#b7b7b7]">{props.gray}</p>
            <h1 className="text-center md:text-start font-normal text-[48px]">{props.heading}</h1>
            <p className="pt-5 text-[24px] md:text-start text-center">{props.para}</p>
        </div>
    )
}