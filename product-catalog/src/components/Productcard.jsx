import react from 'react' ; 
export default function Productcard({product}){
    return(
        <div>
            <h3>{product.name}</h3>
            <p>{product.price}$</p>
            <button>Voir details</button>
        </div>
    )

}