export default function Mainbtn(props){
    return(
    <button className="flex justify-between w-auto gap-16 items-center px-10 py-3 rounded-sm bg-primaryYellow">{props.btnText}<img className="w-[4px] h-[9px] font-bold" src="./src/Components/assets/right.png" alt="" />
    </button>
    )
}