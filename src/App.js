import { BrowserRouter as Router,Route, Routes} from 'react-router-dom';
import Home from './pages/Home';
// import About from './pages/About';
import Navigation from './components/Navigation';
// import Product from './pages/Product';
import ProductsPage from './pages/ProductsPage';
import Cart from './pages/Cart';
import SingleProduct from './pages/SingleProduct';
import { CartContext } from './pages/CartContext';
import { useEffect, useState } from 'react';

// const App=()=>{  //you u can use arrow function or normal function
//     return (
//         <>
//             <h1>welocome </h1>
//             <p>This is</p>
//         </>
//     );  //this is jsx
// }

//inplace of Routes pehle switch use hota tha

const App=()=>{  //you u can use arrow function or normal function

    // const [cart,setCart]=useState({});
    //Fetch from local Storage
    //Component mount hone k baad kux call karna hai toh useEffect call karna hai

    const [cart,setCart]=useState({});

    useEffect(()=>{
        try {
            const savedCart = window.localStorage.getItem('cart');
            if (savedCart) {
                setCart(JSON.parse(savedCart));
            }
        } catch (error) {
            console.log('Invalid cart data, resetting');
            setCart({});
        }
    },[])

    useEffect(()=>{
        window.localStorage.setItem('cart', JSON.stringify(cart));
    },[cart]);

    return (
        <>
        <Router>
            {/* <Link to="/">Home</Link>  //navigation bar hai
            <Link to="/about">about</Link> */}
            <CartContext.Provider value={{cart,setCart}}>
            <Navigation/>

            {/* <a href='/'>Home</a>
            <a href='/about'>About</a> */}
            <Routes>
               <Route path="/" Component={Home} exact></Route> 
               {/* <Route path="/about" Component={About}></Route>  */}
               <Route path="/products" exact Component={ProductsPage}></Route>
               <Route path="/products/:_id" exact Component={SingleProduct}></Route>
                <Route path="/cart" Component={Cart}></Route>
            </Routes>
            </CartContext.Provider>
        </Router>
        </>
    ); 
}

export default App; //export karte hai taaki hum import kar sake 