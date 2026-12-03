import React, { useEffect, useState } from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "./Img";
import Title from "./Title";
import Button from "./Button";

const MyComponent = () => {

    return (
        <StyledComponent className ={'shopnow pt-160 pb-160'} >
            <div className="shopnow__img">
                <Img src={'/images/about/shopnow.jpg'} />
            </div>

           <Container>
               <Row>
                  <Col sm={6}>
                      <div className="shopnow__content">
                          <Title text={'We believe that diapers should be both effective and affordable.'} color={'#ffffff'} />
                          <h6>That's why we offer unbeatable prices on our top-quality products. Click now to explore our selection and give your baby the best.</h6>
                          <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Shop Now'}
                                  hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                  color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                  fontWeight={'bold'} letterSpacing={'0'}/>
                      </div>

                  </Col>
               </Row>
           </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  
.shopnow__content{
  
  h6{
    color: #ffffff;
  }
} 
  
  @media(max-width: 767px){

    .shopnow__content{
      h2{
        font-size: 30px;
        line-height: 30px;
        font-weight: bold;
      }

      h6{
        margin: 40px 0 0 0 ;
      }
    }

    .col-sm-6{
      max-width: unset;
      flex: 0 0 100%;
    }  
  }
`;

export default MyComponent;