import React from 'react'
import {FaStar} from "react-icons/fa";
import "./StarRating.css";
const StarRating = ({ noOfStars }) => {
  let [rating, setRating] = React.useState(0);
  let [message, setMessage] = React.useState("");
  React.useEffect(() =>{
    if(rating === 1){
      setMessage("😞");
    }
    else if(rating === 2){
      setMessage("😑");
    }
    else if(rating === 3){
      setMessage("😐");
    }
    else if(rating === 4){
      setMessage("😊");
    }
    else if(rating === 5){
      setMessage("😍");
    }
    else{
      setMessage("Select The Rating");
    }
  }, [rating]);
  function handleSend(e){
    e.preventDefault();
    if(rating === 0){
      setMessage("Please Select The Rating");
    }
    else{
      setMessage("Thank You For Your Feedback!");
    }
  }
  return (
    <div className="no-of-stars">
        {
        [...Array(noOfStars)].map((_,index) =>{
            let starValue = index + 1 ;
            return <FaStar key={index} value = {starValue} color={rating >= starValue ? "gold" : "gray"} size={50} onClick ={() => {setRating(starValue)}} />
        })
        } 
        <p>{message}</p>
        <button onClick={handleSend}>Submit The Response</button>
    </div>
  )
}

export default StarRating;
