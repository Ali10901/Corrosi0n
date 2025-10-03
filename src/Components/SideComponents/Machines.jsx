export default function Machines(props){
    return(
        <div className={"h-auto mt-8 w-auto lg:w-1/6 py-10 flex justify-center items-center flex-col gap-4 "} style={{backgroundColor:`${props.bgC}`}}>
            <img src={props.img} alt="machines" />
            <p className="text-lg text-center">{props.para}</p>
        </div>
    )
}