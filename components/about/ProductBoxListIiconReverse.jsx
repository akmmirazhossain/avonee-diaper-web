import React, {useEffect, useState} from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "../Img";
import {Col, Container, Row} from "react-bootstrap";
import Title from "../Title";
import SubTitle from "../SubTitle";
import ReactHtmlParser from "react-html-parser";
import Button from "../Button";


const ProductBoxListIicon = ({data,button_bg, link,title, sub, image , description , logo }) => {

    const [offset, setOffset] = useState(90)
    useEffect(() => {
        setOffset(document.querySelector(' .container').offsetLeft)

        window.addEventListener('load', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
        window.addEventListener('resize', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
    }, [])
    return (
        <StyledComponent offset={offset} className={`about pt-160 pb-160 `}>

            <Container>
                <Row>
                    <Col md={12} className={''}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={sub ? sub : 'About Us'}/>

                        <Title color={'#18AEAE'}
                               text={title ? title : 'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                        {/*LineHeight increased Font size decreased - Arif*/}

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>

                    <Col md={6} className={'about-right'}>
                        <div className="content">
                            {/*<img src={logo} alt=""/>*/}
                            {ReactHtmlParser(description)}
                            <Button  width={'auto'} src={`${link ? link : '/contact'}`} margin={'40px 0 0'} text={'যোগাযোগ'}
                                    hoverBackground={`${button_bg ? button_bg : '#004195'}`} borderColor={'#FF6F96'}
                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'}/>
                        </div>
                    </Col>
                    <Col md={6} className={'pr-0 about-left position-relative'}>

                        <div className="reveal">
                            <div className="image-wrapper">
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
  .reveal {
    height: 100%;
  }
 
  .image-wrapper {
    padding-top: calc(600 / 768 * 100%);
    position: relative;
    height: 100%;

    .global-image {
      border-top-right-radius: 0px;
      border-bottom-right-radius: 0px;
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }
  }
  
  .about-right{
    padding-left: ${props => props.offset ? props.offset+15+'px' : '65px' };
  }
  .about-left{
    padding-left: 50px;
    position: relative;
   
    
    .fixed-icon{
      position: absolute;
      right: 15px;
      bottom: -70px;
      z-index: 1;
    }
  }
  
  .content{
    img{
      height: 40px;
      display: inline-block;
      margin-bottom: 40px;
    }
    p{
      margin-bottom: 40px;
      font-size: 20px;
      font-weight: 600;
      line-height: 28px;
      color: #32355D;
      &:last-child{
        margin-bottom: 0;
      }
      span{
        font-weight: 500;
        font-size: 16px;
        line-height: 24px;
        color: #32355D;
      }
    }
  }
  
  @media(max-width: 992px){
    .pl-0{
      padding-left: 15px !important;
      padding-right: 15px !important;
    }
    .col-md-7 , .col-md-5{
      max-width: 100%;
      flex: 0 0 100%;
    }
    .list-icon{
     left: 0; 
      margin-top: 40px;
    }
  }
  @media(max-width: 767px){

    .image-wrapper {
      padding-top: calc(600 / 768 * 100%);
      position: relative;
      height: 100%;

      .global-image {
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
      }
    }
    .container-fluid{
      .row{
        flex-direction: column-reverse;
      }
    }
    .about-left, .about-right{
      padding-left: 15px !important;
      padding-right: 15px !important;
    }
    .fixed-icon{
      right: 5px !important;
      bottom: -20px !important;
      svg{
        height: 115px;
        width: 100px;
      }
    }
    .content{
      margin-top: 30px;
      p{
        margin-bottom: 20px;
        font-size: 16px;
        font-weight: 500;
        line-height: 20px;
        span{
          font-size: 14px;
          line-height: 18px;
        }
      }
    }
  }
`;

export default ProductBoxListIicon;
