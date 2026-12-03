import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Img} from "./Img";
import {Col, Row} from "react-bootstrap";
import Link from "next/link";

const MyComponent = ({
                         link, image, text, breadCome, desc, radius
                     }) => {
    return (
        <StyledComponent className={'big-box'}>
            <div className="big-box__single">
                <Link legacyBehavior href={link ? link : 'parent-stories/a-moment-of-glee-dahlias-first-steps'}  ><a  className={'link'}></a></Link>
                <Row>
                    <Col sm={6}>
                        <div className="reveal">
                            <div className="big-box__single__image">
                                <Img src={image} radius={radius}/>
                            </div>
                        </div>
                    </Col>

                    <Col sm={6}>
                        <div className="big-box__single__content">

                            <div className="content-info">
                                <p className={'breadcome'}>{breadCome}</p>
                                <h6>{text}</h6>
                                <p className={'desciption'}>{desc}</p>
                            </div>
                            <Link legacyBehavior href={link}>
                                <a className={'read-btn'}>Read More</a>
                            </Link>
                        </div>
                    </Col>
                </Row>
            </div>


        </StyledComponent>
    );
};
const StyledComponent = styled.div`
  background: #FFFFFF;
  //background: red;
  padding: 20px 20px;
  border-radius: 15px;
  margin-top: 40px;
  position: relative;
  .reveal{
    border-radius: 16px;
    overflow: hidden;
  }
  .big-box__single{
    //background: red;
   height: 100%;
    
    .link   {
      position: absolute;
      height: 100%;
      width: 100%;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      z-index: 2;
      cursor: pointer;
    }
    &__image {
      position: relative;
      padding-top: calc(573 / 495 * 100%);
      height: 100%;
      overflow: hidden;
      border-radius: 15px;

      .global-image {
        transform: scale(1.01);
        transition: all 0.6s cubic-bezier(0.4, 0, 0, 1);
      }
      
    }
    .reveal {
      height: 100%;
    }
    &__content {
      height: 85%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      .breadcome {
        font-size: 12px;
        line-height: 20px;
        color: #18AEAE;
        font-weight: 500;
        margin-bottom: 20px;
      }

      h6 {
        margin-bottom: 20px;
      }

      .desciption {
        margin-bottom: 20px;
      }

      .read-btn {
        color: #FF6F96;
        cursor: pointer;
        z-index: 3;
      }
    }


    &:hover {
      .box-image__single__image{
        &:after{
          opacity: 1 !important;
        }
      }

      .global-image {
        transition: all 0.6s cubic-bezier(0.4, 0, 0, 1);
        transform: scale(1.06);
      }
    }
    
  }

  

  @media (max-width: 1550px) {
    .big-box__single__content{
      height: 100%;
    }

  }
  
  @media (max-width: 991px){
    .desciption{
      display: -webkit-box;
      -webkit-line-clamp: 9;
      -webkit-box-orient: vertical;
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }

  @media (max-width: 767px) {
    padding: 0;
    .big-box__single__content{
      padding: 0 20px 20px;
    }
    .big-box__content {
      margin-top: 20px;
    }
    .big-box__single__content{
      justify-content: unset;
      .desciption{
        display: none;
      }
      h6{
        font-size: 16px;
        font-weight: 500;
        line-height: 20px;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        line-clamp: 3;
        -webkit-box-orient: vertical;
        //min-height: 85px;
        margin-bottom: 30px;
      }
    }
    .big-box__single__image{
      padding-top: calc(330 / 555 * 100% ) !important;
      border-bottom-right-radius: 0 !important;
      border-bottom-left-radius: 0 !important;
      .global-image{
        border-bottom-right-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
      }
    }
    .big-box__single__content{
      margin-top: 20px;
   
    }

  }

`;

export default MyComponent;