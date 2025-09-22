
export default function Card(props){
const ratingClass = props.rating > 4.0 ? "green" : "red";


return(
    <div className="Card-Component">
        <img className="card-image" src={props.image} alt="" />
        <h2 className="country">{props.country}</h2>
        <h2 className="hotel">{props.hotel}</h2>
        <h4 className={`rating ${ratingClass}`}>
                {props.rating} ★
        </h4>
        <h4 className="price">{props.price}</h4>
    </div>
 );
}