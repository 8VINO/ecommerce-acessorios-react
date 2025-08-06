import './Card.css'

export default function Individual(props) {
    return (//as props vão permitir passar diferentes valores para o componente, deixa mais dinamico
        <div className="card">
            <img src={props.item.image} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{props.item.title}</h5>
                <p className="card-text">Categoria: {props.item.category}</p>
                <p className="card-text">R$: {props.item.price}</p>
                <button type="button" className="btn btn-dark">Comprar</button>
                
            </div>
        </div>
    )
}