import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "../Img";
import ReactHtmlParser from "react-html-parser";

const MyComponent = ({
                         title,
                         image,
                     }) => {

    return (
        <StyledComponent className={'TextAndImage'}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <div className="TextAndImage__content">
                            <p>{title}</p>
                            <div className="TextAndImage__content__image">
                                <Img src={image}/>
                            </div>

                        </div>

                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`

  .TextAndImage__content {

    p {
      font-size: 12px;
      line-height: 20px;
      color: #18AEAE;
      margin: 0 0 20px 0;

    }

    &__image {
      position: relative;
      padding-top: calc(410 / 870 * 100%);
      margin: 0 0 40px 0;
    }
  }

  @media (max-width: 767px) {
    .TextAndImage__content {
      &__image {
        margin: 0 0 20px 0;
      }
    }

  }


`;

export default MyComponent;