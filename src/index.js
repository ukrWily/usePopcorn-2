import React from "react";
import ReactDOM from "react-dom/client";
import StarRating from "./StarRating";
import { useState } from "react";
import "./index.css";
import App from "./App";

function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <div>
      <StarRating fill="blue" maxRating={10} onSetRating={setMovieRating} />
      <p>This movie was rated {movieRating} stars</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating />
    <StarRating maxRating={10} fill="#459" stroke="red" size="2rem" />
    <StarRating
      maxRating={12}
      fill="#450"
      stroke="gray"
      size="5rem"
      messages={[
        "Terrible",
        "Bad",
        "Okay",
        "Good",
        "Great",
        "Awesome",
        "Excellent",
        "Perfect",
        "Masterpiece",
        "Legendary",
        "Mythical",
        "Godlike",
      ]}
      defaultRating={7}
    />
    <Test /> */}
  </React.StrictMode>
);
