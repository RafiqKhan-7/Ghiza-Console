
// import { useState } from "react";
// import "../App.css"

// function SwitchButton({ checked, onChange }) {
//   const [isOn, setIsOn] = useState(true);

//   return (
//     <button type="button" role="switch" aria-checked={isOn} onClick={() => setIsOn(!isOn)} className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${ isOn ? "bg-(--ok)" : "bg-(--border-color)" }`}>
//       <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${ isOn ? "translate-x-5" : "translate-x-0"}`}/>
//     </button>
//   );
// }

// export default SwitchButton;

import React from "react";

function SwitchButton({ checked, onChange }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />

      <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-teal-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
    </label>
  );
}

export default SwitchButton;