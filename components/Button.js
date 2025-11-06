

const Button=({imageurl,clickHandler,children}) =>{
  return (
    <button onClick={clickHandler} title={children}>
        <img src={imageurl} alt={children}/>
        <p>{children}</p>
    </button>
  )
}

export default Button