import React from "react";
import { SkillBars } from "../portfolio";
import { Container, Row, Col } from "reactstrap";
import { Fade } from "react-awesome-reveal";
import DisplayLottie from "../components/DisplayLottie";

const Proficiency = () => {
  return (
    SkillBars && (
      <Container className="section section-lg">
        <Fade direction="up" duration={1200} triggerOnce>
          <Row>
            <Col lg="6">
              <h1 className="h1">Proficiencies</h1>
              <ul className="proficiency-list mb-0" aria-label="Proficiencies list">
                {SkillBars.map(skill => {
                  return (
                    <li className="proficiency-item" key={skill.Stack}>
                      <span className="proficiency-stack">{skill.Stack}</span>
                    </li>
                  );
                })}
              </ul>
            </Col>
            <Col lg="6" className="d-flex justify-content-center align-items-center">
              <DisplayLottie animationPath={"/lottie/skills/Proficiency.json"} />
            </Col>
          </Row>
        </Fade>
      </Container>
    )
  );
};

export default Proficiency;
