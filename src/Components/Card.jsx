
export default function Card(props){
return(
    <div className="Card-Component">
        <img src={props.image} alt="" width="200px"/>
        <h2 className="country">{props.country}</h2>
        <h2 className="hotel">{props.hotel}</h2>
        <h4 className="rating">{props.rating}</h4>
        <h4 className="price">{props.price}</h4>

    </div>
 );
}