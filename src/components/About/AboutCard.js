import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I'm <span className="purple">Mohamed Chebbi</span>{" "}
            from <span className="purple">Tozeur, Tunisia</span>.
            <br />
            I’m in final year of university{" "}
            <span className="purple">final year of university</span> at{" "}
            <span className="purple">iset Tozeur</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> tryharding at the gym ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> reading books 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "To keep your balance, you must keep moving"{" "}
          </p>
          <footer className="blockquote-footer">Einstein</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
