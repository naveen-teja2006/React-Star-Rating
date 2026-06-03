import ReactDOM from 'react-dom/client';    
import react from "react";
import StarRating from "./StarRating.jsx";
const root = ReactDOM.createRoot(document.getElementById('root'));
function App(){
    return(
        <div>
            <StarRating noOfStars={5} />
        </div>
    )
}
root.render(<App />);
