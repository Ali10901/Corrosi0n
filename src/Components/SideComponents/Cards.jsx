export default function Cards(props){
    return(
        <div className="flex flex-col sm:flex-row md:flex-col w-auto md:w-1/3 gap-6 h-auto">
            <img className="w-auto sm:w-[300px] md:w-[456px]" src={props.img} alt="howWeDoCards" />
            <div className="flex flex-col gap-0">
                <h4 className="text-[24px]">{props.heading}</h4>
                <p className="text-[#7a7a7a] text-lg pr-2 lg:pr-10">{props.para}</p>
                <a className="text-lg flex pt-5 gap-5 items-center" href="#">{props.link}
                    <img src="./src/Components/assets/right.png" alt="right" />
                </a>
            </div>
        </div>
    )
}