export default function FooterLinks(props){
    return(
        <div className="flex flex-col sm:text-start text-center  no-underline text-[16px] gap-y-8 justify-start">
            <h2 className="text-[32px]">{props.heading}</h2>
            <a className="no-underline" href="#">{props.link1}</a>
            <a href="#">{props.link2}</a>
            <a href="#">{props.link3}</a>
            <a href="#">{props.link4}</a>
            <a href="#">{props.link5}</a>
        </div>
    )
}