function Card ({title, description, bgColor, children}){
    return(
        <div style={{backgroundColor: bgColor, flex: 1, padding: '16px'}}>
            <h2>{title}</h2>
            <p>{description}</p>
            {children}
        </div>
    )
}

export default Card