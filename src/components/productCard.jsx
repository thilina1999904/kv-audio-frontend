import "./productCard.css"
export default function ProductCard(props){
    return(
        <div>
            <img src={props.img} alt="" />
            <p>{props.description}
            </p>
            <span>{props.name}</span>
            <span>LKR. {props.price}</span>
        </div>
    )
}
