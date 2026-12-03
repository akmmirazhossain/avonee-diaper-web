import React, { useEffect, useState } from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import ReactHtmlParser from "react-html-parser";

const MyComponent = ({
    table
                     }) => {

    return (
        <StyledComponent className={'table'}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        {ReactHtmlParser(table)}
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  table {
    margin: 40px 0 40px 0 ;
    width: 100%;
    border-collapse: collapse;
    thead{
      th{
        padding-left: 0px;
        border-bottom: 1px solid #32355D;
      }
    }
  }
  td {
    padding: 15px 0px;
    border-bottom: 1px solid #32355D;
  }
`;

export default MyComponent;
