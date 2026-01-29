import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="StudyBuddy E-Learning Platform"
              description="A comprehensive e-learning platform that connects students and professors, enabling seamless classroom management, PDF document analysis, and AI-powered learning assistance."
              ghLink="https://github.com/soumyajit4419/Chatify"
              demoLink="https://studdy-buddy-topaz.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Samserli Real Estate Platform"
              description="A modern, full-stack real estate platform that connects property buyers, sellers, and renters through an intuitive mobile and web interface. Built with Flutter and FastAPI, this application provides a seamless experience for property discovery, management, and communication."
              ghLink="https://github.com/MohamedChebbi123/samserli"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="University Manager Scholaria"
              description="A comprehensive university management system designed to streamline academic operations, communication, and administrative tasks. The platform provides role-based access control for four distinct user types: Administrators, Directors, Professors, and Students."
              ghLink="https://github.com/MohamedChebbi123/university-manager-scholaria-"            
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              isBlog={false}
              title="Deployment Registry Monitor"
              description="A registry system for monitoring deployment history and tracking application releases for enterprise environments"
              ghLink="https://github.com/MohamedChebbi123/projet-satge-fv"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
