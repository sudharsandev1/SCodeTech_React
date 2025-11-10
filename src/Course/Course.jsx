import styles from './Course.module.css'
import PropTypes from "prop-types";
import React, { useState } from 'react';


const img1 = "HTML"
function Course(props) {

   function BuyCourse(discount, e) {
      console.log(props.name, "purchased with ", discount, "% discount");
      console.log(e);
      setpurchased(true);
   }
   const [purchased, setpurchased] = useState(false)
   const [coupon, setCoupen] = useState("")
   const [finalprice, setFinalPrice] = useState(props.price);
   const [message, setMessage] = useState("");

   const applyDiscount = () => {
      if (coupon === "REACT50") {
         const discounted = props.price * 0.5; // 10% off
         setFinalPrice(discounted);
         setMessage("✅ 50% Discount Applied!");
      }
      else {
         setFinalPrice(props.price);
         setMessage("❌ Invalid Coupon Code");
      }
   };


   return (
      <>


         <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <h5>{props.content}</h5>
            <h4>PRICE : $ {props.price}</h4>
            <input type="text"
               placeholder='Enter the Coupen - REACT50'
               value={coupon}
               onChange={(e) => setCoupen(e.target.value)}
               style={{
                  padding: "8px",
                  borderRadius: "5px",
                  border: "1px solid #ccc",
                  width: "200px",
               }}
            />
            <br />
            <br />
            <button onClick={applyDiscount}
               style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "5px",
                  cursor: "pointer",
               }}>
               Apply
            </button>
            <h3 style={{ marginTop: "20px", color: "green" }}>{message}</h3>
            <h2>Final Price: ₹{finalprice.toFixed(2)}</h2>
            <button className="button-card" onClick={(event) =>
               BuyCourse(20, event)
            }>Buy now</button>
            <button className="button-card-delete" 
            onClick={() => { props.delete(props.id) } }>Delete</button>
            <p>{purchased ? "Already Purchased" : "Get it now"}</p>

         </div>

      </>
   );

}
Course.prototype = {
   show: PropTypes.bool.isRequried,
   image: PropTypes.string,
   name: PropTypes.string,
   content: PropTypes.string,
}

export default Course;