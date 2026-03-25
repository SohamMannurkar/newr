import React from "react";
import wallpaper from "./assets/wallpaper.jpg";

export default function App() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card text-center" style={{ width: "25rem" }}>
        <img src={wallpaper} className="card-img-top" alt="Meditating" />

        <div className="card-body">
          <h5 className="card-title">Card Title</h5>

          <p className="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the card’s content.
          </p>

          <a
            href="https://leetcode.com/u/24u0875/"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            Visit My Profile
          </a>
        </div>
      </div>
    </div>
  );
}