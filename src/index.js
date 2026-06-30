// import React from "react";
// import ReactDOM from "react-dom/client";

// ReactDOM.createRoot.render(
//     //two parameter dena hai 1--> kya render karna hai 2--> kaha pey isko render karna hai

//     <h1>welcome guyz</h1>,
//     document.getElementById('root')
// );

//import React from "react";
import ReactDOM from "react-dom/client";
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>); // this is root component