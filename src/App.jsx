import './style.css'
import { useState } from "react";
function App() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: bgColor,
        minHeight: "100vh",
        transition: "background-color 0.3s ease",
      }}
    >
      <div className="position">
        <div className="navbar">
          <div className="button1" onClick={() => setBgColor("red")}>
            Red
          </div>
          <div className="button2" onClick={() => setBgColor("blue")}>
            Blue
          </div>
          <div className="button3" onClick={() => setBgColor("green")}>
            Green
          </div>
          <div className="button4" onClick={() => setBgColor("brown")}>
            Brown
          </div>
          <div className="button5" onClick={() => setBgColor("olive")}>
            Olive
          </div>
          <div className="button6" onClick={() => setBgColor("yellow")}>
            Yellow
          </div>
          <div className="button7" onClick={() => setBgColor("pink")}>
            Pink
          </div>
          <div className="button8" onClick={() => setBgColor("purple")}>
            Purple
          </div>
          <div className="button9" onClick={() => setBgColor("lavender")}>
            Lavender
          </div>
          <div
            className="button10"
            style={{ color: "black" }}
            onClick={() => setBgColor("white")}
          >
            White
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;