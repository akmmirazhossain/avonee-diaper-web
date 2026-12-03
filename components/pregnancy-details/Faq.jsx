import React, {useEffect, useState} from 'react';
import styled from "styled-components";

import {Col, Container, Row} from "react-bootstrap";



const MyComponent = ({
    title, data

                     }) => {

    const getData = {data};
    return (
        <StyledComponent className={'faq'}>
            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <h2>{title}</h2>
                        {getData?.data?.faq && getData?.data?.faq.length > 0 &&
                            getData?.data?.faq.map(element => (
                                <div className="faq__single">
                                    <h6>{element?.title}</h6>
                                    <p>{element?.subtitle}</p>
                                </div>
                            ))}

                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  border-top: 1px solid #32355D;
  padding-top: 80px;
  h2{
    //margin: 40px 0 0 0;
    font-size: 36px;
    line-height: 44px;
    font-weight: 600;
    color: #32355D;
    font-family: "Noto Sans";
  }
  .faq__single{
    margin: 40px 0 0 0;
    
    h6{
      color:#18AEAE ;
      margin-bottom: 10px;
    }
    p{
      color: #32355D;
    }
  }
  
    `;
export default MyComponent;