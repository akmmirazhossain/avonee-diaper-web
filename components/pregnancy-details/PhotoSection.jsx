import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "../Img";

const MyComponent = ({
                         bigone,
                         smallone,
                         smalltwo,
                         padding

                     }) => {

    return (
        <StyledComponent className={'gallery'} padding={padding}>
            <Container>
                <Row>
                    {
                        bigone &&
                        <Col md={12} className={'p-0'}>
                            <div className="gallery__big">
                                <Img src={bigone} radius={'10px'}/>
                            </div>
                        </Col>
                    }

                    {
                        smallone &&
                        <Col md={6} className={'pl-0'}>
                            <div className="gallery__small">
                                <Img src={smallone} radius={'10px'}/>
                            </div>
                        </Col>
                    }

                    {
                        smalltwo &&
                        <Col md={6} className={'pr-0'}>
                            <div className="gallery__small">
                                <Img src={smalltwo} radius={'10px'}/>
                            </div>
                        </Col>
                    }




                </Row>
            </Container>
        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  padding: ${props => props.padding || '0 0 80px 0'};
  margin: 0 0 40px 0;
  //border-bottom: 1px solid #32355D;

  .gallery__big {
    position: relative;
    padding-top: calc(480 / 870 * 100%);
    margin: 0 0 40px 0;
  }

  .gallery__small {
    position: relative;
    padding-top: calc(240 / 420 * 100%);
  }

  @media (max-width: 767px) {
    padding: 0 0 40px 0;
    margin: 0;
    .col-md-6 {
      max-width: 50%;
    }

    .gallery__big {
      margin: 0 0 15px 0;
    }

    .gallery__small {

    }

  }


`;

export default MyComponent;