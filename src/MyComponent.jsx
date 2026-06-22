import React from "react";

function MyComponent() {
  // event handler function
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div>
      <h1>Hello React ✌</h1>
      <p>This is my first app</p>

      <button onClick={handleClick}>Click Me</button>

      <h2>Welcome to my app 🌸</h2>
    </div>
  );
}

export default MyComponent;
