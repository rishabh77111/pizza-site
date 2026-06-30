import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

const SingleProduct = () => {
  const params = useParams();
  const history = useNavigate();

  const { cart, setCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find(
          (p) => p._id.$oid === params._id
        );

        setProduct(found || null);
      });
  }, [params._id]);

  if (!product) return <div>Product not found</div>;

  const handleAddToCart = () => {
    let _cart = { ...cart };

    if (!_cart.items) {
      _cart.items = {};
      _cart.totalItems = 0;
    }

    if (_cart.items[product._id.$oid]) {
      _cart.items[product._id.$oid]++;
    } else {
      _cart.items[product._id.$oid] = 1;
    }

    _cart.totalItems++;

    setCart(_cart);
  };

  return (
    <div className="container mx-auto mt-12">
      <button
        className="mb-12 font-bold"
        onClick={() => history(-1)}
      >
        Back
      </button>

      <div className="flex">
        <img src={product.image} alt={product.name} />

        <div className="ml-16">
          <h1 className="text-xl font-bold">
            {product.name}
          </h1>

          <div className="text-md">₹ {product.price}</div>

          <button
            onClick={handleAddToCart}
            className="bg-yellow-500 py-2 px-8 rounded-full mt-4 font-bold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;