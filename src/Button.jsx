import React from "react";

// Basic Version (Static Alert)
// simple version

// const Button = () => {
//   const handleClick = () => {
//     alert("Hello React!");
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>Click Me</button>
//     </div>
//   );
// };

// export default Button;

// Next Level

// const Button = () => {
//   // variable တစ်ခုထဲမှာ message ကိုသိမ်းထားပြီး handleClick function ထဲမှာ alert ကိုခေါ်တဲ့အခါ message ကိုပြ
//   const message = "You clicked the button 🤎";

//   const handleClick = () => {
//     alert(message);
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>Click Me</button>
//     </div>
//   );
// };

// export default Button;

const Button = () => {
  return (
    <div>
      {/* arrow function inside JSX */}
      <button onClick={() => alert("You clicked Yes!")}>Yes</button>
      <button onClick={() => alert("You clicked No!")}>No</button>
    </div>
  );
};

export default Button;
