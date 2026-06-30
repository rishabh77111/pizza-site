import { useContext, useEffect,useState } from "react"
import { CartContext } from "./CartContext"


const Cart=()=> {
  let total=0;
  const {cart,setCart}=useContext(CartContext);
  //console.log(cart);
    const [products, setProducts] = useState([]);

    const [priceFetched, setPriceFetched] = useState(false);

  useEffect(() => {
    if (!cart.items) return;
    if (priceFetched) return;

    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => {
        const ids = Object.keys(cart.items);

        const filtered = data.filter((p) =>
          ids.includes(p._id.$oid)
        );

        setProducts(filtered);
        setPriceFetched(true);
      });
  }, [cart, priceFetched]);

  const getQty = (productId) => {
  return cart.items?.[productId] || 0;
  };

  const increment=(productId)=>{
      const oldQty=cart.items[productId];
      const _cart={...cart};
      _cart.items[productId]=oldQty+1;
      _cart.totalItems +=1;
      setCart(_cart);
  }

  const decrement=(productId)=>{
      const oldQty=cart.items[productId];
      if(oldQty===1){
        return;
      }
      const _cart={...cart};
      _cart.items[productId]=oldQty-1;
      _cart.totalItems -=1;
      setCart(_cart);
  }

  const getSum=(productId,price)=>{
          const  sum=price*getQty(productId);
          total+=sum;
          return sum;
  }

  const handleDelete=((productId)=>{
    const _cart={...cart};
    const qty=_cart.items[productId];
    delete _cart.items[productId];
    _cart.totalItems-=qty;
    setCart(_cart);
   
    const updatedProductsList = products.filter(
    (product) => product._id.$oid !== productId
    );
    setProducts(updatedProductsList);
  })


  const handleOrderNow=()=>{
    window.alert('Order placed successfully');
    setProducts([]);
    setCart({});
  }

  return (
      products.length ?

    <div className='container mx-auto lg:w-1/2 w-full pb-24'>
        <h1 className='my-12 font-bold'>Cart items</h1>

        <ul>
          {
            products.map((product)=>{
                  return (
                    <li key={product._id.$oid} className="mb-12">
              <div className='flex items-center justify-between'>

                <div className='flex items-center'>
                  <img className='h-16' src={product.image} alt=''></img>
                  <span className='font-bold ml-4 w-48'>{product.name}</span>
                </div>

                <div className='flex'>
                    <button onClick={()=>{decrement(product._id.$oid)}} className='bg-yellow-500 px-4 py-2 rounded-full leading-none'>-</button>
                    <b className="px-4">{getQty(product._id.$oid)}</b>
                    <button onClick={()=>{increment(product._id.$oid)}} className='bg-yellow-500 px-4 py-2 rounded-full leading-none'>+</button>
                </div>
                
                
                     <span>₹ {getSum(product._id.$oid,product.price)}</span>
                     <button onClick={()=>{handleDelete(product._id.$oid)}} className='bg-red-500 px-4 py-2 rounded-full leading-none text-white'>Delete</button>

              </div>
            </li>
                  )
            })

            
          }
            
        </ul>
        <hr className='py-6'></hr>
        <div className='text-right'>
              <b>Grand Total: ₹ {total}</b>
        </div>

        <div className='text-right mt-6' >
              <button onClick={handleOrderNow} className='bg-yellow-500 px-4 py-2 rounded-full leading-none'>Order Now</button>
        </div>
    </div>
    :
    <img className="mx-auto w-1/2 mt-12" src="/images/empty-cart.png" alt="img"></img>
  )
}

export default Cart