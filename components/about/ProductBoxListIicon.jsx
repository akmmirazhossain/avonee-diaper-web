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


const ProductBoxListIicon = ({data,title, sub, description, image  }) => {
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

                        <Title color={'#32355D'}
                               text={title ? title : 'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                        {/*LineHeight increased, Font size Decreased - Arif*/}

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col md={6} className={'pl-0 about-left position-relative'}>
                        <div className="fixed-icon box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="202.263" height="215.244" viewBox="0 0 202.263 215.244">
                                <g id="Group_16440" data-name="Group 16440" transform="translate(-5798.684 -1923.75)">
                                    <path id="Path_7758" data-name="Path 7758" d="M332.135,255.423C340.722,266,355,274.813,367.48,269.34c10.548-4.628,14.75-17.113,17.688-28.249,7.393-28.011,14.028-56.27,18.132-84.95,2.856-19.963,3.792-42.921-14.381-56.035-11.6-8.371-25.318-10.344-37.478-2-14.123,9.691-23.345,27.067-29.267,42.637a147.725,147.725,0,0,0-9.98,56.435c.534,18.57,5.306,37.233,15.833,52.718q1.939,2.848,4.109,5.525" transform="translate(5596.058 1831)" fill="#ff6f96"/>
                                    <path id="Path_7759" data-name="Path 7759" d="M284.738,205.214c9.905,11.657,22.981,20.164,36.351,27.6,15.2,8.445,33.325,15.856,49.514,9.516,4.349-1.7,8.425-4.465,10.875-8.44a23.3,23.3,0,0,0,3-11.835c.271-14.525-7.277-27.926-14.879-40.305-8.386-13.654-17.229-27.25-28.669-38.585-8.616-8.536-19.749-17.572-32.18-19.359-8.923-1.279-16.986,2.4-23.188,8.688-8.27,8.378-14.951,20.283-15.771,32.128-.911,13.184,4.135,26.185,11.856,36.686q1.478,2.008,3.093,3.911" transform="translate(5529 1879.646)" fill="#18aeae"/>
                                    <path id="Path_7760" data-name="Path 7760" d="M287.841,175.128a338.765,338.765,0,0,0,67.741,71.613c7.272,5.724,14.745,11.2,22.452,16.321,1.682,1.12,3.707-.384,3.8-2.177q2.712-53.625,9.116-106.984,1.8-14.893,3.887-29.747a2.625,2.625,0,0,0-1.772-3.124c-1.189-.325-2.93.408-3.124,1.775q-7.557,53.5-11.353,107.451-1.056,15.307-1.8,30.629l3.8-2.18a376.057,376.057,0,0,1-73.3-63.348q-9.186-10.323-17.634-21.286c-.8-1.04-2.6-.067-1.811,1.058" transform="translate(5557.37 1875.548)" fill="#32355d"/>
                                </g>
                            </svg>

                        </div>
                        <div className="reveal">
                            <div className="image-wrapper">
                                <Img src={image}/>
                            </div>
                        </div>

                    </Col>
                    <Col md={6} className={'about-right'}>
                        <div className="content">

                            {ReactHtmlParser(description)}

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
  .about-right{
    padding-right:  ${props => props.offset ? props.offset+15+'px' : '65px' };
  }
  .image-wrapper {
    padding-top: calc(600 / 768 * 100%);
    position: relative;
    height: 100%;

    .global-image {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }

  .about-left{
    padding-right: 55px;
    
    position: relative;
    .fixed-icon{
      position: absolute;
      right: 15px;
      bottom: -70px;
      z-index: 1;
    }
  }
  
  .content{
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
        line-height:24px;
        color: #32355D;
      }
    }
  }
  
  @media(max-width: 992px){
 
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
    .pl-0{
      padding-left: 15px !important;
      padding-right: 15px !important;
    }
    .about-right{
      padding-right:  15px !important;
    }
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
