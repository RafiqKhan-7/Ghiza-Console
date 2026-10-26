
import { useState } from "react";
import "../App.css"

function SwitchButton() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button type="button" role="switch" aria-checked={isOn} onClick={() => setIsOn(!isOn)} className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${ isOn ? "bg-(--ok)" : "bg-(--border-color)" }`}>
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${ isOn ? "translate-x-5" : "translate-x-0"}`}/>
    </button>
  );
}

export default SwitchButton;
