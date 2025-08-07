import React, { useState } from "react";
import './colorpicker.css'; // Assuming you have a CSS file for styling
function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
  const [focusedIndex, setFocusedIndex] = useState(null);

  const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Green", hex: "#00FF00" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Cyan", hex: "#00FFFF" },
    { name: "Magenta", hex: "#FF00FF" },
  ];
 function handleClick(color) {
    if (selectedColor.name ) {
        setSelectedColor({ hex: color.hex, name: null });
        }
    else {
    setSelectedColor({hex:color.hex, name: color.name});
    }
    




 }
 function handleBlur(){
    setFocusedIndex(null);
    setSelectedColor({ hex: null, name: null });
 }
 function handleMouseLeave(){
setFocusedIndex(null);
    setSelectedColor({ hex: null, name: null });
 }
 function handleMouseEnter(index){
    setFocusedIndex(index);
    setSelectedColor(colors[index]);
    
 }
 function handleFocus(index){
    setFocusedIndex(index);
    setSelectedColor(colors[index]);
 }
 function handleKeyDown(e,index){
    if (e.key === "Enter") {
      handleClick(colors[index]);
    } 

    
 }
  return (
    <div className="color-picker">
      <h1>Color Picker</h1>
      <div className="color-list">
        {colors.map((color, index) => (
          <div
            key={index}
            className={`color-item ${focusedIndex === index ? "focused" : ""}`}
            style={{ backgroundColor: color.hex }}
            onClick={() => handleClick(color)}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
          >
            {selectedColor.hex === color.hex && (
              <span className="color-code">
                {selectedColor.name || color.hex}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorPicker;
