import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "../Img";
import ReactHtmlParser from "react-html-parser";

const MyComponent = ({
                         title,
                         date,
                         image,
                         description,
    margin
                     }) => {

    return (
        <StyledComponent margin={margin} className={'TextAndImage'}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <div className="TextAndImage__content">
                            <h2>{title}</h2>
                            <p>{date}</p>
                            {
                                image &&
                                <div className="reveal">
                                    <div className="TextAndImage__content__image">
                                        <Img src={image} radius={'16px'}/>
                                    </div>
                                </div>
                            }


                            <h6>
                                {ReactHtmlParser(description)}
                            </h6>
                        </div>

                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  margin: ${props => props.margin ? props.margin : '0px' };
  .TextAndImage__content {
    h2 {
      font-size: 40px;
      line-height: 40px;
      color: #32355D;
      font-weight: 700;

    }

    p {
      font-size: 12px;
      line-height: 20px;
      color: #18AEAE;
      margin: 40px 0 10px 0;

    }

    h6 {
      font-weight: 600;
      color: #32355D;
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