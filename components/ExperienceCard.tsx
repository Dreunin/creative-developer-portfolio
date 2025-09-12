import React, { useState } from "react";
import { Card, CardBody, CardTitle, CardSubtitle, CardText, Col, Collapse, Button } from "reactstrap";
import { ExperienceType } from "../types/sections";

const ExperienceCard = ({ companyLogo, company, role, date, desc, descBullets }: ExperienceType) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <Col lg="6" className="d-flex">
      <Card className="shadow-lg--hover my-4 shadow border-0 text-center rounded h-auto flex-grow-1">
        <CardBody>
          <img
            src={companyLogo}
            style={{
              objectFit: "contain",
              left: 0,
              right: 0,
              top: "7rem",
              marginLeft: "auto",
              marginRight: "auto",
              width: "8rem",
              height: "8rem",
              borderRadius: "50%",
            }}
            className="shadow mb-3"
            alt={company}
          />
          <CardTitle tag="h4" className="mb-2">
            {company}
          </CardTitle>
          <CardSubtitle tag="h5" className="mb-2">
            {role}
          </CardSubtitle>
          <CardSubtitle>{date}</CardSubtitle>
          <CardText tag="div" className="description my-3 text-left">
            {desc}
            <br />
            {descBullets && descBullets.length > 0 && (
              <div style={{ textAlign: "center" }}>
                <Button color="link" className="p-0 mt-2" onClick={toggle}>
                  {isOpen ? "Details ▲" : "Details ▼"}
                </Button>
                <Collapse isOpen={isOpen}>
                  <ul className="mt-2">
                    {descBullets.map((desc, i) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ul>
                </Collapse>
              </div>
            )}
          </CardText>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ExperienceCard;
