import React from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "./Img";
import {Col, Container, Row} from "react-bootstrap";


const ParalaxBox = ({data, img, title, des, padding}) => {




    return (
        <StyledComponent className={`paralaxBox pt-160 pb-160 ${padding ? padding : 'pt-160 pb-160'}`}>

            <div className="fixed-icon-right box">
                <svg xmlns="http://www.w3.org/2000/svg" width="165.685" height="200.761" viewBox="0 0 165.685 200.761">
                    <g id="Group_16733" data-name="Group 16733" transform="translate(-767.315 -2569.074)">
                        <path id="Path_8107" data-name="Path 8107"
                              d="M351.575,69.815,333.232,82.844l-7.862,5.583-1.8,1.281c1.3,1.7,2.582,3.41,3.83,5.148q3.7,5.156,7.087,10.531a214.965,214.965,0,0,1,13.319,24.848c5.99,13.06-6.282,26.462-19.7,19.7a194.774,194.774,0,0,1-39.037-26.075,294.2,294.2,0,0,1-34.8,39.95c-8.995,8.6-24.509,2.463-24.6-10.19a162.617,162.617,0,0,1,9.727-56.356c-11.586-7.007-22.058-15.056-30.411-26.291-7.732-10.4,5.1-24.485,16.288-21.186q15.243,4.494,30.4,9.252c.006-.461.013-.92.021-1.38a117.388,117.388,0,0,1-.424-33.855c.941-7.24,1.44-15.916,7.791-20.685a16.032,16.032,0,0,1,20.751,1.511c5.778,5.576,8.226,14.13,11.089,21.431,3.02,7.708,5.928,15.462,8.972,23.16l.006,0c2.366-1.695,9.26-1.443,12.2-1.9l24.4-3.8c16.2-2.526,24.761,16.588,11.087,26.3"
                              transform="translate(560.688 2569.073)" fill="#5ed3ff"/>
                        <g id="Group_16732" data-name="Group 16732">
                            <path id="Path_8108" data-name="Path 8108"
                                  d="M288.771,103.5c-2.783-3.242-8.647-.646-8.458,3.5.33,7.308,2.115,14.547-5.481,19.157-6.35,3.855-14.829,1.113-20.608-2.629a2.229,2.229,0,0,0-3.244,2.492c4.032,11.734,18.843,15.62,29.4,9.628,10.172-5.773,16.736-22.43,8.392-32.151"
                                  transform="translate(587.714 2631.396)" fill="#0e87ff"/>
                            <path id="Path_8109" data-name="Path 8109"
                                  d="M297.695,97.95c-6.959-10-20.888-14.316-31.684-7.527-9.273,5.829-14.08,20.685-6.308,29.585,1.519,1.738,4.953.409,4.737-1.962-.638-6.97-.565-14.2,5.818-18.759,5.908-4.22,14.732-2,18.732,3.75,3.679,5.288,12.421.256,8.7-5.087"
                                  transform="translate(590.732 2622.291)" fill="#0e87ff"/>
                            <path id="Path_8110" data-name="Path 8110"
                                  d="M291.033,74.655c-8.159,10.021-19.419,10.2-27.108-.738a3.13,3.13,0,0,0-5.692,2.4c4.093,19.344,32.2,21.589,40.938,4.616,2.535-4.926-4.227-11.082-8.138-6.279"
                                  transform="translate(592.156 2613.335)" fill="#0e87ff"/>
                            <path id="Path_8111" data-name="Path 8111"
                                  d="M311.362,76.2c-8.215-2.911-17.968,1.374-22.146,8.879-4.552,8.179-2.542,18.764,3.743,25.4,2.092,2.21,6.085-.064,5.158-3-1.564-4.953-3.2-10.9-.507-15.816a9.17,9.17,0,0,1,10.8-4.753c6.946,1.986,9.61-8.344,2.951-10.7"
                                  transform="translate(609.62 2615.049)" fill="#0e87ff"/>
                            <path id="Path_8112" data-name="Path 8112"
                                  d="M316.713,87.8c-4.869-4-13.232,1.092-9.339,7.207,3.665,5.75,5.454,11.124,1.6,17.5-2.278,3.771-12.508,13.244-17.477,8.819-2.274-2.025-5.266,0-4.827,2.811,2.055,13.157,22.4,3.94,27.963-.942,9.55-8.382,12.914-26.489,2.079-35.395"
                                  transform="translate(609.55 2621.827)" fill="#0e87ff"/>
                            <path id="Path_8113" data-name="Path 8113"
                                  d="M258.736,91.506c4.629-3.9-.494-10.191-5.4-9.275-19.252,3.594-21.125,34.433-3.969,41.973a3.614,3.614,0,0,0,4.357-5.647c-3.576-4.52-6.292-9.658-4.869-15.616,1.358-5.7,5.767-7.973,9.88-11.435"
                                  transform="translate(579.612 2619.242)" fill="#0e87ff"/>
                            <path id="Path_8114" data-name="Path 8114"
                                  d="M281.927,62.754c-11.457-5.473-26.243-8.821-37.656-1.348-8.4,5.5-13.049,15.6-8.925,25.08,1.266,2.912,5.771,1.3,5.75-1.558a16.578,16.578,0,0,1,12.061-16.491c8.366-2.5,16.986,1.047,24.669,4.046,5.583,2.179,9.533-7.134,4.1-9.729"
                                  transform="translate(577.297 2603.93)" fill="#0e87ff"/>
                            <path id="Path_8115" data-name="Path 8115"
                                  d="M316.686,71.631c-3.3-25.632-44.013-28.124-47.587-1.38-.47,3.52,4.51,4.048,6.121,1.657,3.88-5.76,9.4-10.789,16.939-10.127,7.7.677,10.737,6.681,13.711,12.78,2.421,4.964,11.554,2.8,10.816-2.93"
                                  transform="translate(598.825 2600.389)" fill="#0e87ff"/>
                            <path id="Path_8116" data-name="Path 8116"
                                  d="M285.975,39.388c-2.545,5.8-4.3,11.61-11.093,13.722s-13.257-1.277-17.855-6.1c-1.944-2.036-5.965.05-4.922,2.866a22.461,22.461,0,0,0,24.025,14.3c10.217-1.45,20.938-11.011,20.347-21.95-.272-5.027-8.075-8.371-10.5-2.843"
                                  transform="translate(588.36 2591.385)" fill="#0e87ff"/>
                        </g>
                    </g>
                </svg>

            </div>
            <Container>
                <Row>
                    <Col md={6} className={'paralaxBox-left'}>
                        <div className="paralaxBox-left__box boxTwo">
                            <div className="paralaxBox-left__box__main ">
                                <h4>{title} </h4>
                                <p>{des}</p>
                                <div className="fixed-icon boxThree">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="167.747" height="153.161"
                                         viewBox="0 0 167.747 153.161">
                                        <path id="Path_8117" data-name="Path 8117"
                                              d="M167.147,70.5c-3.228-6.441-10.484-9.162-16.52-12.38-4.778-2.547-9.6-4.963-14.511-7.182a87.239,87.239,0,0,0-10.4-5.15c-12.118-5-29.087-9.454-41.975-5.071-11.433,3.887-17.093,16.61-9.866,26.924,3.888,5.546,10.2,8.951,15.814,12.461q1.037.65,2.078,1.3c-8.734-1.244-17.416-3.283-26.051-4.715-12.251-2.03-31.014-6.111-39.469,6.015-7.564,10.85.915,21,11.338,24.817,8.666,3.172,17.67,5.713,26.723,8.1a202.772,202.772,0,0,0-32.273,12.675c-13.1,6.661-34.622,18.495-31.784,36.263,3.521,22.032,27.831,12.918,39.928,4.6a246.348,246.348,0,0,0,31.975-26.468c-1.429,9.373-2.468,18.8-3.054,28.275-.379,6.1-1.617,13.659,3.3,18.364,4.492,4.3,10.9,3.212,15.212-.667,9.956-8.949,14.345-26.529,17.706-38.966,1.116-4.138,2.152-8.3,3.189-12.451a38.071,38.071,0,0,0,2.922,5.341c5.794,8.771,17.116,16.882,28.051,13.025,11.842-4.175,13.7-18.324,16.141-28.91l11.05-47.973-.032,0a18.114,18.114,0,0,0,.29-1.914,6.906,6.906,0,0,0,0-1.153,5.07,5.07,0,0,0,.214-5.15"
                                              transform="translate(0 -38.933)" fill="#ff6f00"/>
                                    </svg>

                                </div>
                            </div>
                        </div>

                    </Col>
                    <Col md={{span: 7, offset: 5}} className={'paralaxBox-right'}>
                        <div className="paralaxBox-right__image">
                            <Img radius={'16px'} src={img}/>

                        </div>
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  position: relative;

  .fixed-icon-right {
    position: absolute;
    right: 2%;
    top: 20%;
    z-index: 1;
  }

  .paralaxBox-left {
    position: absolute;
    z-index: 1;
    top: 50%;
    transform: translateY(-50%);

    &__box {
      height: 100%;
      position: relative;

      &__main {
        background: #32355d;
        padding: 70px;
        border-radius: 16px;


        h4 {
          font-size: 20px;
          font-weight: 600;
          color: #FFFFFF;
          margin-bottom: 40px;
          line-height: 28px;
        }

        p {
          color: #FFFFFF;
          font-size: 16px;
          line-height: 24px;
          font-weight: 500;
        }

        .fixed-icon {
          position: absolute;
          bottom: -100px;
          right: 100px;
        }
      }
    }
  }

  .paralaxBox-right {
    &__image {
      padding-top: calc(920 / 670 * 100%);
      position: relative;
    }
  }
  @media(max-width: 992px) and (min-width: 768px){
    .paralaxBox-left__box__main{
      padding: 30px;
    }
    .paralaxBox-left__box__main .fixed-icon {
      position: absolute;
      bottom: -129px;
      right: 0;
    }
  }
  @media(max-width: 767px){
    background: #32355D;
    .paralaxBox-left__box__main h4{
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
      margin-bottom: 20px;
    }

    .paralaxBox-left__box__main p{
      font-size: 14px;
      font-weight: 500;
      line-height: 18px;
    }
    
    
    .row{
      flex-direction: column-reverse;
    }
    .fixed-icon-right{
      position: absolute !important;
      right: 0px !important;
      top: 80px !important;
      svg{
        height: 115px;
      }
      
    }
    
    .paralaxBox-left{
      position: relative;
      z-index: 1;
      top: 0;
      transform: translateY(0) !important;
      margin-top: 40px;
      &__box{
        &__main{
          padding: 0;
          .fixed-icon{
            position: absolute;
            bottom: -100px;
            left: -40px;
            right: unset;
            svg{
              height: 80px;
            }
          }
        }
      }
    }
  }
`;

export default ParalaxBox;
