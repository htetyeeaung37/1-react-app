import React, { useState } from "react";

// const ChangeText = () => {
//   const [text, setText] = useState("Hello React");

//   const changeText = () => {
//     setText("Hi, Min Ga Lar Par");
//   };

//   return (
//     <div>
//       <h1>{text}</h1>
//       <button onClick={changeText}>Click Me</button>
//     </div>
//   );
// };

// export default ChangeText;

// const ChangeText = () => {
//   const [text, setText] = useState("Hello React");

//   return (
//     <div>
//       <h1>{text}</h1>
//       <button onClick={() => setText("Hi React")}>Change</button>
//       <button onClick={() => setText("Hello React")}>Reset</button>
//     </div>
//   );
// };

// export default ChangeText;

// Next Level (Toggle)

// const ChangeText = () => {
//   const [text, setText] = useState("Hello React");

//   const changeText = () => {
//     if (text === "Hello React") {
//       setText("Hi React");
//     } else {
//       setText("Hello React");
//     }
//   };

//   return (
//     <div>
//       <h1>{text}</h1>
//       <button onClick={changeText}>Toggle</button>
//     </div>
//   );
// };

// export default ChangeText;

const ChangeText = () => {
  const [isChanged, setIsChanged] = useState(true);

  const handleClick = () => {
    setIsChanged(!isChanged);
  };

  return (
    <div>
      <h1>{isChanged ? "May Htet Lu ❤️" : "Htet Yee Aung 🤍"}</h1>
      <button onClick={handleClick}>Toggle</button>
    </div>
  );
};

export default ChangeText;
