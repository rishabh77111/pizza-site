import {Link} from 'react-router-dom'
import { useContext,useState } from 'react';
import { CartContext } from '../pages/CartContext';
const Product = (props) => {

  const [isAdding,setIsAdding]=useState(false);
    //console.log(props.Product.image);
  const {cart,setCart}=useContext(CartContext);
    
  const {Product} =props;   ///{props.Product.name} if not write that (not do decentralize)
  //console.log(Product.image);

  const addToCart=(event)=>{
        // console.log(event);
        // console.log(Product);
        event.preventDefault();
        let _cart={...cart}//cloning cart
        if(!_cart.items){
            _cart.items={}
        }
        if(_cart.items[Product._id.$oid]){
            _cart.items[Product._id.$oid]=_cart.items[Product._id.$oid]+1;
        }
        else{
          _cart.items[Product._id.$oid]=1;
        }

        if(!_cart.totalItems){
          _cart.totalItems=0;
        }
        _cart.totalItems +=1;
        setCart(_cart);
        setIsAdding(true);
        setTimeout(()=>{
          setIsAdding(false);
        },1000)
  }
  return (
    <Link to={`/products/${Product._id.$oid}`}>
     <div>  {/* single Product */}
            <img src={Product.image} alt="pizza"></img>
                <div className="text-center">
                         <h2 className="text-lg font-bold py-2">{Product.name}</h2>
                        <span className="bg-gray-200 py-1 rounded-full text-sm px-4">{Product.size}</span>

                </div>

                <div className="container flex justify-between items-center mt-4">
                    <span>₹{Product.price}</span>
                    <button disabled={isAdding} onClick={(e)=>{addToCart(e,Product.price)}} className={`${isAdding ? 'bg-green-500' :'bg-yellow-500'} py-1 px-4 rounded-full font-bold`}>{isAdding ? 'ADDED' : 'ADD'}</button>
                </div>
     </div>
    </Link>
  )
}

export default Product;