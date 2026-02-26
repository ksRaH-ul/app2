import React from "react";
import "./App.css";

function App() {

  // Personal Information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Heading color variable
  const headingColor = "lightblue";

  // Favorite hobbies array
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Function to handle button click
  const showMessage = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  };

  // Using for loop to create list items
  let hobbiesForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbiesForLoop.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

  return (
    <div className="container mt-5">

      {/* Heading */}
      <h1 id="mainHeading" className="text-center p-2">
        My Personal Profile
      </h1>

      {/* Bootstrap Card */}
      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title">Personal Information</h5>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Age:</strong> {age}</p>
          <p><strong>Student:</strong> {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies using for loop */}
      <div className="mt-4">
        <h4>Hobbies (Using For Loop)</h4>
        <ul>
          {hobbiesForLoop}
        </ul>
      </div>

      {/* Hobbies using map() */}
      <div className="mt-4">
        <h4>Hobbies (Using map())</h4>
        <ul>
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>

      {/* Button */}
      <div className="mt-4 text-center">
        <button
          className="btn btn-primary"
          onClick={showMessage}
        >
          Show Enthusiasm
        </button>
      </div>

      {/* Message */}
      <p id="message" className="mt-3 text-center">
        Click the button to see my enthusiasm!
      </p>

    </div>
  );
}

export default App;