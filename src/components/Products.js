// import Product from '../components/Product'
// import { useState,useEffect } from 'react'

// const Products = () => {

//  const[products,setProducts] =useState([]); //Destructuring assignment
//  useEffect(()=>{   //agar koe data change hone k baad iske andar function run hoga 
//     fetch('/api/products')
//     .then(response => response.json())
//     .then(products =>{
//         console.log(products);
//     })
//  },[])


//   return (
//     <div className="container mx-auto pb-24">
//         <h1 className="text-lg font-bold my-8">Products</h1>
//         <div className="grid grid-cols-5 my-8 gap-24">   {/* parent */}
           
//            <Product/> 

//         </div>
//     </div>
//   )
// }

// export default Products


import Product from '../components/Product'
import { useState, useEffect } from 'react'


const Products = () => {
  //const {name}=useContext(CartContext);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/products.json') // ← public folder se direct fetch
      .then(response => response.json())
      .then(products => {
        //console.log(products)
        setProducts(products) // ← state mein save karo
      })
  }, [])

  return (
    <div className="container mx-auto pb-24">
      <h1 className="text-lg font-bold my-8">Products</h1>
      <div className="grid grid-cols-5 my-8 gap-24">
        {products.map((product) => {
        console.log(product);
        return (
            <Product key={product._id.$oid}
              Product={product}
            />
        );
        })}
      </div>
    </div>
  )
}

export default Products