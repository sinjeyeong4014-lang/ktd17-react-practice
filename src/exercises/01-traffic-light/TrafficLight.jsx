import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [signal, setSignal] = useState("red");

  function nextLight() {
    if (signal === "red") {
      setSignal("yellow");
    } else if (signal === "yellow") {
      setSignal("green");
    } else {
      setSignal("red");
    }
  }

  function resetButton() {
    setSignal("red");
  }

  function returnButton() {
    if (signal === "red") {
      setSignal("green");
    } else if (signal === "green") {
      setSignal("yellow");
    } else {
      setSignal("red");
    }
  }

  let message = "멈추세요!";
  if (signal === "yellow") {
    message = "주의하세요";
  } else if (signal === "green") {
    message = "출발하세요";
  }

  return (
    <main className={`traffic-app ${signal}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>
      <p className={`message ${signal}`}>{message}</p>

      <div className="actions">
        <button type="button" onClick={nextLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={returnButton}>
          이전 버튼
        </button>
        <button type="button" onClick={resetButton}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
