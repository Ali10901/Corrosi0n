import React from "react"
export default function Contact(props){
    return(
        <div className="hidden sm:flex flex-row gap-2 items-center justify-center w-auto h-auto ">
                    <img src={props.img} alt="call icon here" />
                    <div className="flex flex-col gap-1 font-normal items-start justify-center">
                        <p className="font-Inter text-[12px]">{props.text}</p>
                        <p className="text-[16px]">{props.para}</p>
                    </div>
                </div>
    )
}