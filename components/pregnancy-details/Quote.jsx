import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import ReactHtmlParser from "react-html-parser";

const MyComponent = ({
                         title,
                         uppertext,
                         quotetext,
                         lowertext
                     }) => {

    return (
        <StyledComponent className={'quote'}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <div className="quote__content">
                            <h2>{title} </h2>
                            <p className={'upper-text'}>
                                {uppertext}
                            </p>
                            <div className="quote__content__wrap">
                                {ReactHtmlParser(quotetext)}
                            </div>
                            <p className={'lower-text'}>
                                {lowertext}</p>
                        </div>


                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  .quote__content {
    h2 {
      font-size: 36px;
      line-height: 44px;
      font-weight: 600;
      color: #32355D;
      font-family: "Noto Sans";
    }

    .upper-text {
      color: #32355D;
      margin: 40px 0 40px 0;
    }

    .lower-text {
      margin-top: 40px;
      color: #32355D;
    }

    &__wrap {
      padding: 0 0 0 40px;
      border-left: 3px solid #18AEAE;

      .quote-text {
        color: #32355D;
        font-weight: 600;
      }

      .mother-name {
        color: #32355D;
        margin: 20px 0 0 0;
      }
    }

  }
`;

export default MyComponent;