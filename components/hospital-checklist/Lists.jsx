import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import ReactHtmlParser from "react-html-parser";

const MyComponent = ({
    id,
                         title,
                         description,
                         margin
                     }) => {

    return (
        <StyledComponent id={id} margin={margin}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <h2>{title}</h2>
                        {ReactHtmlParser(description)}
                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  margin: ${props => props.margin || '0 0 40px 0'};

  h2 {
    margin: 0 0 40px 0;
    font-size: 36px;
    line-height: 44px;
    font-weight: 600;
    color: #32355D;
  }

  p {
    margin: 0 0 40px 0;
    color: #32355D;
  }

  
  @media (max-width: 767px) {
    p {
      margin: 0 0 20px 0;
    }

  }

`;

export default MyComponent;