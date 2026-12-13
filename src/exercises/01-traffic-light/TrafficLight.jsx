import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [signal, setSignal] = useState(0);

  const messages = ["멈추세요!", "주의하세요!", "출발하세요!"];

  function changeSignal() {
    setSignal((prev) => (prev + 1) % 3);
  }

  function resetSignal() {
    setSignal(0);
  }

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === 0 ? "active" : ""}`}></div>
        <div className={`light yellow ${signal === 1 ? "active" : ""}`}></div>
        <div className={`light green ${signal === 2 ? "active" : ""}`}></div>
      </div>

      <p className="message">{messages[signal]}</p>

      <div className="actions">
        <button type="button" onClick={changeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetSignal}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
