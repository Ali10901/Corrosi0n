export default function MachinesItems(props){
    return(
        <div className="flex flex-col gap-3 justify-center items-center w-auto h-auto">
            <img src={props.img} alt="the Machines" />
            <p className="text-lg">{props.para}</p>
        </div>
    )
}