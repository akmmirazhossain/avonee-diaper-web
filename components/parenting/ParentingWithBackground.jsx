import React, {useEffect, useState} from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Col, Container, Row} from "react-bootstrap";

import ReactHtmlParser from "react-html-parser";
import {Img} from "../Img";
import SubTitle from "../SubTitle";
import Title from "../Title";
import Button from "../Button";


const MyComponent = ({data, title, sub, image, description, link,prent ,buttonbg}) => {
    // offset get
    const [offset, setOffset] = useState(90)
    const [windowWidth, setWindowWidth] = useState(0)
    useEffect(() => {
        setOffset(document.querySelector(' .container').offsetLeft)

        window.addEventListener('load', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
        window.addEventListener('resize', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })

    }, [windowWidth])

    return (
        <StyledComponent offset={offset} className={`about pt-160 pb-160 `}>

            <Container>
                <Row>
                    <Col md={12} className={''}>
                        <SubTitle small_text_color={'#FFFFFF'} margin={'0 0 40px 0'}
                                  small_text={sub ? sub : 'About Us'}/>

                        <Title color={'#FFFFFF'}
                               text={title ? title : 'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col md={6} className={'pl-0 about-left position-relative'}>
                        <div className="fixed-icon box">

                            {
                                prent ?
                                    <svg xmlns="http://www.w3.org/2000/svg" width="181.414" height="159.777" viewBox="0 0 181.414 159.777">
                                        <g id="Group_16830" data-name="Group 16830" transform="translate(-738.668 -1123.355) rotate(-11)">
                                            <path id="Path_7711" data-name="Path 7711" d="M235.376,424.395q1.056-2.3,2.115-4.6a11.736,11.736,0,0,0,1.5-5.462c-.112-1.9-1.5-3.882-3.4-3.957-1.418-.055-2.653.9-3.739,1.813a280.915,280.915,0,0,0-58.021,67.049c-4.881,7.881-9.53,17.112-7.071,26.049,2.314,8.413,10.639,14.124,19.219,15.708s17.406-.238,25.827-2.52c29.707-8.052,57.523-21.823,84.634-36.393a29.083,29.083,0,0,0,7.71-5.453,11.174,11.174,0,0,0,2.381-3.728,4.641,4.641,0,0,0,.487-2.083c-.239-.743-1.7-.808-2.5-1.083-1.209-.413-2.3-1.08-3.613-.992a18.773,18.773,0,0,0-4.974,1.542c-3.349,1.256-6.614,2.724-9.848,4.247-5.747,2.707-11.41,5.619-17.345,7.9a63.633,63.633,0,0,1-8.99,2.785,45.69,45.69,0,0,1-4.514.78c-.7.084-4.143.784-4.615.291-1.645-3.01,1.311-6.423,4.081-8.446,11.028-8.057,23.859-13.819,33.375-23.615,1.933-1.99,3.787-5.048,2.2-7.322-1.656-2.373-5.333-1.5-7.938-.237-14.067,6.815-26.447,17.793-41.79,20.777a4.394,4.394,0,0,1-2.868-.125,3.3,3.3,0,0,1-1.5-2.081c-1.175-4.108,2.342-7.938,5.539-10.772,2.56-2.269,5.106-4.554,7.679-6.807,1.529-1.339,3.423-2.081,4.929-3.4,2.214-1.934,3.808-4.907,5.524-7.275q2.942-4.055,5.881-8.11a8.339,8.339,0,0,0,1.634-3.094,2.847,2.847,0,0,0-1.168-3.078,3.966,3.966,0,0,0-3.134.126c-11.647,4.007-19.987,14.087-30.2,20.969a8.311,8.311,0,0,1-4.157,1.738c-1.521.059-3.188-.941-3.334-2.457-.243-2.529,2.017-5.5,3.828-7.2a11.246,11.246,0,0,0,2.593-3.733q1.806-3.878,3.587-7.766" transform="translate(360.948 863.849)" fill="#c9bef2"/>
                                            <path id="Path_7712" data-name="Path 7712" d="M166.2,478.215c-.093.035-.185.071-.274.109a12.788,12.788,0,0,0-5.454,4.467c-.663.954-1.085,2.03-1.709,3-1.757,2.736-1.286,6.726-1.254,9.832q.056,5.2.11,10.395c.025,2.332.023,4.778-1.08,6.833-1.2,2.23-3.479,3.62-5.618,4.975A117.5,117.5,0,0,0,133.5,531.31c-1.9,1.778-3.812,4.76-2.066,6.686s4.891.316,6.94-1.294a163.127,163.127,0,0,1,18.3-12.467c2.3-1.348,4.889-2.685,7.5-2.176,2.116.412,3.8,1.951,5.5,3.279q.584.456,1.186.886a35.144,35.144,0,0,0,13.484,5.823c2.212.441,4.181-.1,6.382-.53a15.475,15.475,0,0,0,6.625-2.688c2.881-2.231,4.342-6.727,2.106-9.6-2.929-3.768-10.222-2.894-11.725-7.424-1.1-3.332,1.842-7.892-.912-10.07-1.955-1.547-5.418-.281-6.931-2.262-2.019-2.645,2.514-6.3,1.406-9.437-1.45-4.111-9.779-1.512-10.867-5.734-.467-1.813.926-3.962-.148-5.5-.852-1.217-2.656-1.117-4.079-.588" transform="translate(360.948 863.849)" fill="#6f5db1"/>
                                        </g>
                                    </svg>

                                    :

                                    <svg xmlns="http://www.w3.org/2000/svg" width="202.263" height="215.244"
                                         viewBox="0 0 202.263 215.244">
                                        <g id="Group_16440" data-name="Group 16440" transform="translate(-5798.684 -1923.75)">
                                            <path id="Path_7758" data-name="Path 7758"
                                                  d="M332.135,255.423C340.722,266,355,274.813,367.48,269.34c10.548-4.628,14.75-17.113,17.688-28.249,7.393-28.011,14.028-56.27,18.132-84.95,2.856-19.963,3.792-42.921-14.381-56.035-11.6-8.371-25.318-10.344-37.478-2-14.123,9.691-23.345,27.067-29.267,42.637a147.725,147.725,0,0,0-9.98,56.435c.534,18.57,5.306,37.233,15.833,52.718q1.939,2.848,4.109,5.525"
                                                  transform="translate(5596.058 1831)" fill="#ff6f96"/>
                                            <path id="Path_7759" data-name="Path 7759"
                                                  d="M284.738,205.214c9.905,11.657,22.981,20.164,36.351,27.6,15.2,8.445,33.325,15.856,49.514,9.516,4.349-1.7,8.425-4.465,10.875-8.44a23.3,23.3,0,0,0,3-11.835c.271-14.525-7.277-27.926-14.879-40.305-8.386-13.654-17.229-27.25-28.669-38.585-8.616-8.536-19.749-17.572-32.18-19.359-8.923-1.279-16.986,2.4-23.188,8.688-8.27,8.378-14.951,20.283-15.771,32.128-.911,13.184,4.135,26.185,11.856,36.686q1.478,2.008,3.093,3.911"
                                                  transform="translate(5529 1879.646)" fill="#18aeae"/>
                                            <path id="Path_7760" data-name="Path 7760"
                                                  d="M287.841,175.128a338.765,338.765,0,0,0,67.741,71.613c7.272,5.724,14.745,11.2,22.452,16.321,1.682,1.12,3.707-.384,3.8-2.177q2.712-53.625,9.116-106.984,1.8-14.893,3.887-29.747a2.625,2.625,0,0,0-1.772-3.124c-1.189-.325-2.93.408-3.124,1.775q-7.557,53.5-11.353,107.451-1.056,15.307-1.8,30.629l3.8-2.18a376.057,376.057,0,0,1-73.3-63.348q-9.186-10.323-17.634-21.286c-.8-1.04-2.6-.067-1.811,1.058"
                                                  transform="translate(5557.37 1875.548)" fill="#32355d"/>
                                        </g>
                                    </svg>
                            }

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

                            <div className={buttonbg ? 'changebg' : ''}>
                                <Button width={'auto'} src={link} margin={'40px 0 0'} text={'Contact Us'}
                                        hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                        fontWeight={'bold'} letterSpacing={'0'} />
                            </div>

                        </div>
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  background: url("images/static/greenbg.svg");

  .reveal {
    height: 100%;
  }

  .changebg{
    .dc-btn a:before{
      background-color: #004195 !important;
    }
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

  .about-left {
    padding-right: 30px;
    position: relative;

    .fixed-icon {
      position: absolute;
      right: 15px;
      bottom: -70px;
      z-index: 1;
    }
  }

  .about-right{
    padding-right: ${props => props.offset ? props.offset+'px' : '90px'};
  }
  
  .content {
    p {
      color: #FFFFFF;
      margin-bottom: 40px;
    }

    h6 {
      color: #FFFFFF;
      margin-bottom: 40px;
    }

    .list {
      li {
        color: white;

        &:after {
          background: #FF6F96;
        }

      }
    }

    //ul{
    //  li{
    //    color: #ffffff;
    //  }
    //}
  }

  @media (max-width: 992px) {
    .pl-0 {
      padding-left: 15px !important;
      padding-right: 15px !important;
    }

    .col-md-7, .col-md-5 {
      max-width: 100%;
      flex: 0 0 100%;
    }

    .list-icon {
      left: 0;
      margin-top: 40px;
    }
  }
  @media (max-width: 767px) {
    .about-right{
     padding-right: 15px !important; 
    }
    .fixed-icon {
      right: 5px !important;
      bottom: -20px !important;

      svg {
        height: 115px;
        width: 100px;
      }
    }

    .content {
      margin-top: 30px;

      p {
        margin-bottom: 20px;
      }
    }
  }
`;

export default MyComponent;
