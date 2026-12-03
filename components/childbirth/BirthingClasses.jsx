import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import Title from "../Title";
import {hover} from "../../styles/globalStyleVars";
import Button from "../Button";
import SubTitle from "../SubTitle";
import ReactHtmlParser from "react-html-parser";
import reactHtmlParser from "react-html-parser";
import {Img} from "../Img";


const MyComponent = ({bg, sub, title, data, description}) => {


    const getData = {data};

    return (
        <StyledAboutSection className={'about-section pt-160 pb-160'} bg={bg}>

            <Container>
                <Row className='about-section__title'>
                    <Col>
                        <SubTitle
                            small_text_color={'#18AEAE'}
                            margin={'0 0 40px 0'}
                            small_text={sub ? sub : 'How We Can Help'}
                        />
                    </Col>
                </Row>


                <Row className='about-section__content'>
                    <Col sm={5}>
                        <Title color={'#32355D'}
                               text={title ? title : 'Birthing Classes'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'}
                               lineHeight={'40px'}/>
                        <div className="content">

                            {
                                ReactHtmlParser(description)
                            }

                        </div>

                    </Col>

                    <Col sm={{span: 6, offset: 1}}>

                        <div className="row">

                            {getData?.data?.logos && getData?.data?.logos.length > 0 &&
                                getData?.data?.logos.map(element => (
                                    <Col md={6} className={`fade-up single-item-col`}>
                                        <div className="single-item">
                                            <img src={element?.logo} />
                                            <h6>{element?.title}</h6>
                                            <p>{element?.subtitle}</p>
                                        </div>
                                    </Col>
                                ))}

                        </div>


                    </Col>
                </Row>


            </Container>
        </StyledAboutSection>
    );
};

const StyledAboutSection = styled.section`
  position: relative;
  z-index: 4;
  background: ${props => props.bg ? props.bg : '#ffffff'};

  .fixd-bg-2 {
    position: absolute;
    bottom: 10%;
    left: 20%;
  }

  .fixd-bg-1 {
    position: absolute;
    left: 70px;
    top: 33%;
  }

  .single-item-col {
    &:last-child {
      .single-item {
        margin-bottom: 0;
      }
    }

    &:nth-last-child(2) {
      .single-item {
        margin-bottom: 0;
      }
    }
  }

  .single-item {
    margin-bottom: 40px;

    img {
      height: 100px;
      width: 100px;
      display: block;
      margin-bottom: 10px;
    }

    h6 {
      color: #18AEAE;
      font-size: 20px;
      font-weight: bold;
      font-family: 'Baloo Chettan 2';
      margin-bottom: 10px;
    }

    p {
      font-weight: 500;
      color: #32355D;
    }
  }

  .about-section__title {

    h2 {
      font-size: 32px;
      line-height: 36px;

      span {
        color: ${hover};
      }
    }
  }

  .about-section__content {

    .content {
      p {
        color: #32355D;
        font-size: 20px;
        font-weight: 600;
        line-height: 28px;
      }
    }

    p {
      font-size: 16px;
      line-height: 22px;
      margin-bottom: 16px;

      &:nth-last-of-type(1) {
        margin-bottom: 0;
      }
    }

    &__count-down {
      margin-top: 80px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;

      &__single {
        width: calc(50% - 50px);
        border-top: 1px solid #221F1F;
        margin-bottom: 60px;

        h2 {
          font-size: 60px;
          line-height: 60px;
          margin-bottom: 25px;
          margin-top: 32px;
          font-weight: 300;

          span {
            font-weight: 300;
          }
        }

        p {
          font-size: 16px;
          line-height: 22px;
        }
      }
    }
  }

  .about-section__bottom {
    margin-top: -50px;
    //padding-bottom: 50px;

    &__single {
      &__inner {
        position: relative;
        padding-top: calc(350 / 341 * 100%);
        overflow: hidden;
        border-right: 1px solid #FFF;

        &:after {
          content: '';
          background-color: rgba(0, 0, 0, 0.85);
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
          width: 100%;
          transition: .4s ease;
          //mix-blend-mode: multiply;
        }

        a {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0px;
          z-index: 5;
        }

        &__img {
          &:after {
            content: '';
            position: absolute;
            height: 100%;
            width: 100%;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: #006CB7;
            mix-blend-mode: multiply;
            opacity: 0;
            transition: .2s ease;
            transition-delay: .3s;
          }
        }

        p {
          position: absolute;
          left: 30px;
          right: 30px;
          top: 30px;
          color: #ffffff;
          font-size: 16px;
          line-height: 22px;
          transform: translateY(-100%);
          transition: all .5s ease;
          opacity: 0;
        }

        .img-top {
          position: absolute;
          top: 40px;
          left: 30px;
          z-index: 2;
          opacity: 1;
          transition: .3s ease;
          height: 60px;
        }

        .circle {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          height: 50px;
          width: 50px;
          border: 1px solid #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          opacity: 1;
          transition: .3s ease;

          svg {
            color: #ffffff;
            font-size: 25px;
            transition: .3s ease;
          }
        }

        h4 {
          position: absolute;
          bottom: 30px;
          left: 30px;
          right: 30px;
          font-size: 32px;
          line-height: 36px;
          color: #ffffff;
          z-index: 2;
        }

      }

      &:hover {
        .about-section__bottom__single__inner {
          &:after {
            height: 0;
          }

          p {
            transform: none;
            opacity: 1;
          }

          &__img:after {
            opacity: 1;
            transition-delay: 0s;
          }

          .img-top {
            transform: translateY(-20px);
            opacity: 0;
          }

          .circle {
            transform: scale(1.9);
            opacity: 0;

            svg {
              transform: rotate(50deg);
            }
          }

        }

      }
    }
  }


  @media (max-width: 992px) {
    .about-section__content {
      .col-sm-5 {
        margin-bottom: 40px;
      }
    }

    .single-item-col {
      max-width: 50%;

    }
  }
`;
export default MyComponent;
