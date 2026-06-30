import { useEffect, useState} from "react";  //useParams --> url se id lene k liye
import {useParams,useNavigate} from 'react-router-dom'

const SingleProduct=()=> {
    // const [product,setProduct]=useState({});   //local state k liye product
     const params=useParams(); //url se id lene k liye
     //console.log(params);

    const [product, setProduct] = useState(null);
    //const [loading, setLoading] = useState(true);

    const history=useNavigate();

    useEffect(() => {
    fetch("/products.json")
    .then((res) => res.json())
    .then((data) => {
      const found = data.find(
        (p) => p._id.$oid === params._id
      );

      setProduct(found || null);
     // setLoading(false);
    });
    }, [params._id]);

//if (loading) return <div>Loading...</div>;
if (!product) return <div>Product not found</div>;

  return (
    <div className="container mx-auto mt-12">
        <button className="mb-12 font-bold" onClick={()=>{history(-1)}}>Back</button>
        <div className="flex ">
            <img src={product.image} alt={product.name} />
            <div className="ml-16">
                <h1 className="text-xl font-bold">{product.name}</h1>
                <div className="text-md">small</div>
                <div className="font-bold mt-2"></div>
                <button className="bg-yellow-500 py-1 px-8 rounded-full mt-4 font-bold">Add to cart</button>
            </div>
        </div>
    </div>
  )
}

export default SingleProduct;