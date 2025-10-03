export default function AboutUsGoals(props){
    return(
        <div className="w-auto lg:w-4/5 h-auto flex flex-row justify-center gap-4 items-center">
            <img src={props.img} alt="exported png" />
            <div className="flex flex-col items-start justify-start gap-0.5">
                <h4 className="text-[24px]">{props.title}</h4>
                <p className="text-lg text-[#636363]">{props.para}</p>
            </div>
        </div>
    )
}