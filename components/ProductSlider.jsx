import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { Col, Container, Row } from "react-bootstrap";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Img } from "./Img";
import Slick from "react-slick";
import ReactHtmlParser from "react-html-parser";
import SubTitle from "./SubTitle";
import Title from "./Title";
import Button from "./Button";

const ProductSlider = ({ data }) => {
  const [offset, setOffset] = useState(90);
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();
  const [total, settotal] = useState();
  const slider1 = useRef(null);
  const slider2 = useRef(null);
  const getData = data?.product_slider;

  // navigation
  useEffect(() => {
    setNav1(slider1.current);
    setNav2(slider2.current);
  }, [data]);

  // get container margin
  useEffect(() => {
    setOffset(document.querySelector(".container")?.offsetLeft ?? 0);
    settotal(slider2?.current?.props?.children?.length);

    window.addEventListener("resize", function () {
      setOffset(document.querySelector(".container")?.offsetLeft ?? 0);
    });
    window.addEventListener("load", function () {
      setOffset(document.querySelector(".container")?.offsetLeft ?? 0);
    });
  }, [data]);

  return (
    <StyledComponent offset={offset} className={`SliderCount pt-160 pb-160 `}>
      <Container fluid className={"pr-0"}>
        <Row className={""}>
          <Col md={5} className={"p-0 slider-wrapper__left"}>
            <div className="slider-head desktop">
              <SubTitle
                small_text_color={"#18AEAE"}
                margin={"0 0 40px 0"}
                small_text={"আমাদের পণ্য"}
              />

              <ul className="slider-nav">
                <li
                  onClick={(e) => {
                    slider2?.current?.slickPrev();
                    e.preventDefault();
                  }}
                  className={"slider-prev"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    viewBox="0 0 50 50"
                  >
                    <circle
                      id="Ellipse_604"
                      data-name="Ellipse 604"
                      cx="25"
                      cy="25"
                      r="25"
                      fill="#18aeae"
                    />
                    <circle
                      id="Ellipse_605"
                      data-name="Ellipse 604"
                      cx="25"
                      cy="25"
                      r="0"
                      fill="#FF6F96"
                    />
                    <g
                      id="Group_16558"
                      data-name="Group 16558"
                      transform="translate(22.5 20)"
                    >
                      <line
                        id="Line_3874"
                        data-name="Line 3874"
                        x1="5"
                        y2="5"
                        fill="none"
                        stroke="#fff"
                        stroke-linecap="round"
                        stroke-width="2"
                      />
                      <line
                        id="Line_3875"
                        data-name="Line 3875"
                        x1="5"
                        y1="5"
                        transform="translate(0 5)"
                        fill="none"
                        stroke="#fff"
                        stroke-linecap="round"
                        stroke-width="2"
                      />
                    </g>
                  </svg>
                </li>
                <li
                  onClick={(e) => {
                    slider2?.current?.slickNext();
                    e.preventDefault();
                  }}
                  className={"slider-next"}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="50"
                    height="50"
                    viewBox="0 0 50 50"
                  >
                    <g
                      id="Banner_Nav_-_Right"
                      data-name="Banner Nav - Right"
                      transform="translate(-28 -349)"
                    >
                      <circle
                        id="Ellipse_606"
                        data-name="Ellipse 604"
                        cx="25"
                        cy="25"
                        r="25"
                        transform="translate(28 349)"
                        fill="#18aeae"
                      />
                      <circle
                        id="Ellipse_607"
                        data-name="Ellipse 604"
                        cx="25"
                        cy="25"
                        r="0"
                        transform="translate(28 349)"
                        fill="#FF6F96"
                      />

                      <g
                        id="Group_16558"
                        data-name="Group 16558"
                        transform="translate(10 12.5)"
                      >
                        <line
                          id="Line_3874"
                          data-name="Line 3874"
                          x2="5"
                          y2="5"
                          transform="translate(40.5 356.5)"
                          fill="none"
                          stroke="#fff"
                          stroke-linecap="round"
                          stroke-width="2"
                        />
                        <line
                          id="Line_3875"
                          data-name="Line 3875"
                          y1="5"
                          x2="5"
                          transform="translate(40.5 361.5)"
                          fill="none"
                          stroke="#fff"
                          stroke-linecap="round"
                          stroke-width="2"
                        />
                      </g>
                    </g>
                  </svg>
                </li>
              </ul>
            </div>
            <div className="slider_wrapper__slider">
              <div className="slider_wrapper__slider__init">
                <Slick
                  asNavFor={nav1}
                  ref={slider2}
                  fade={true}
                  arrows={false}
                  dots={false}
                  speed={2000}
                  slidesToShow={1}
                  swipeToSlide={true}
                  focusOnSelect={true}
                  // spacing={40}
                  // gap={40}
                  // centerMode ={true}
                  // centerPadding = '15px'
                >
                  {getData &&
                    getData.length > 0 &&
                    getData.map((e, key) => {
                      return (
                        <div key={key} className="single-item_content">
                          <div className="wrapper">
                            <h2>
                              {e?.title
                                ? e?.title
                                : "Avonee Pants <br/> Pant Style Diapers"}
                            </h2>

                            {/*<Title color={'#32355D'}*/}
                            {/*       // text={`This is test title and this This is test title and this This is test title and this`}*/}
                            {/*       text={e?.title ? e?.title : 'Avonee Pants <br/> Pant Style Diapers'}*/}
                            {/*       margin={'0px 0 40px 0'}*/}
                            {/*       fontSize={'30px'} fontWeight={'bold'}*/}
                            {/*       lineHeight={'50px'}/>*/}

                            {/*<Title color={'#32355D'}*/}
                            {/*       text={'Avonee pant'}*/}
                            {/*       margin={'0px 0 40px 0'}*/}
                            {/*       fontSize={'40px'} fontWeight={'bold'}*/}
                            {/*       lineHeight={'40px'}/>*/}

                            {/*Line height incrase to 50px to 50px - arif*/}
                            <p className={"fade-up"}>
                              {ReactHtmlParser(
                                e?.short_desc ? e?.short_desc : "",
                              )}
                            </p>
                          </div>
                          <div className="size fade-up">
                            {ReactHtmlParser(e?.size)}
                          </div>
                          <Button
                            width={"auto"}
                            src={e?.link ? e?.link : "/products"}
                            margin={"40px 0 0"}
                            text={"ডায়াপার সাইজ"}
                            hoverBackground={"#004195"}
                            borderColor={"#FF6F96"}
                            color={"#FFFFFF"}
                            background={"#FF6F96"}
                            fontSize={"20"}
                            lineHeight={"20px"}
                            fontWeight={"bold"}
                            letterSpacing={"0"}
                          />
                        </div>
                      );
                    })}
                </Slick>
              </div>
            </div>
          </Col>
          <Col md={{ span: 7 }} className={"p-0 slider-wrapper__right"}>
            <div className="slider-wrapper__right">
              <div className="slider-head tab-mobile">
                <SubTitle
                  small_text_color={"#18AEAE"}
                  margin={"0 0 40px 0"}
                  small_text={"আমাদের পণ্য"}
                />

                <ul className="slider-nav">
                  <li
                    onClick={() => slider2?.current?.slickPrev()}
                    className={"slider-prev"}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="50"
                      height="50"
                      viewBox="0 0 50 50"
                    >
                      <circle
                        id="Ellipse_604"
                        data-name="Ellipse 604"
                        cx="25"
                        cy="25"
                        r="25"
                        fill="#18aeae"
                      />
                      <circle
                        id="Ellipse_605"
                        data-name="Ellipse 604"
                        cx="25"
                        cy="25"
                        r="0"
                        fill="#FF6F96"
                      />
                      <g
                        id="Group_16558"
                        data-name="Group 16558"
                        transform="translate(22.5 20)"
                      >
                        <line
                          id="Line_3874"
                          data-name="Line 3874"
                          x1="5"
                          y2="5"
                          fill="none"
                          stroke="#fff"
                          stroke-linecap="round"
                          stroke-width="2"
                        />
                        <line
                          id="Line_3875"
                          data-name="Line 3875"
                          x1="5"
                          y1="5"
                          transform="translate(0 5)"
                          fill="none"
                          stroke="#fff"
                          stroke-linecap="round"
                          stroke-width="2"
                        />
                      </g>
                    </svg>
                  </li>
                  <li
                    onClick={() => slider2?.current?.slickNext()}
                    className={"slider-next"}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="50"
                      height="50"
                      viewBox="0 0 50 50"
                    >
                      <g
                        id="Banner_Nav_-_Right"
                        data-name="Banner Nav - Right"
                        transform="translate(-28 -349)"
                      >
                        <circle
                          id="Ellipse_606"
                          data-name="Ellipse 604"
                          cx="25"
                          cy="25"
                          r="25"
                          transform="translate(28 349)"
                          fill="#18aeae"
                        />
                        <circle
                          id="Ellipse_607"
                          data-name="Ellipse 604"
                          cx="25"
                          cy="25"
                          r="0"
                          transform="translate(28 349)"
                          fill="#FF6F96"
                        />

                        <g
                          id="Group_16558"
                          data-name="Group 16558"
                          transform="translate(10 12.5)"
                        >
                          <line
                            id="Line_3874"
                            data-name="Line 3874"
                            x2="5"
                            y2="5"
                            transform="translate(40.5 356.5)"
                            fill="none"
                            stroke="#fff"
                            stroke-linecap="round"
                            stroke-width="2"
                          />
                          <line
                            id="Line_3875"
                            data-name="Line 3875"
                            y1="5"
                            x2="5"
                            transform="translate(40.5 361.5)"
                            fill="none"
                            stroke="#fff"
                            stroke-linecap="round"
                            stroke-width="2"
                          />
                        </g>
                      </g>
                    </svg>
                  </li>
                </ul>
              </div>
              <div className="slider-wrapper__right__init">
                <Slick
                  fade={true}
                  asNavFor={nav2}
                  speed={1200}
                  arrows={false}
                  ref={slider1}
                >
                  {getData &&
                    getData.length > 0 &&
                    getData.map((e, key) => {
                      return (
                        <div key={key} className="single-item">
                          <div className="margin-item">
                            <div className="image-wrapper">
                              <Img
                                src={
                                  e?.image ? e?.image : "/images/home/p1.png"
                                }
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </Slick>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </StyledComponent>
  );
};

const StyledComponent = styled.section`
  background: #fbf9f3;
  position: relative;
  overflow: hidden;

  .container,
  .container-fluid {
    position: relative;
    z-index: 2;
  }
  .slider-wrapper__left {
    padding-left: ${(props) =>
      props.offset ? props.offset + 15 + "px !important" : "0"};

    .slider-head {
      .slider-nav {
        display: inline-flex;
        margin-bottom: 40px;
        &:first-child {
          margin-right: 20px;
        }
        li {
          cursor: pointer;

          svg {
            #Ellipse_605 {
              transition: 0.7s all ease;
            }
            #Ellipse_607 {
              transition: 0.7s all ease;
            }
          }
          &:first-child {
            margin-right: 20px;
          }
          &:hover {
            svg {
              #Ellipse_605,
              #Ellipse_607 {
                r: 25px;
                fill: #ff6f96;
              }
            }
          }
        }
      }
    }
    .slider_wrapper__slider {
      .single-item_content {
        h2 {
          font-size: 30px;
          line-height: 50px;
          font-weight: bold;
          margin-bottom: 40px;
          margin-left: 2px;
        }

        .wrapper {
          position: relative;
          padding-bottom: 40px;
          margin-bottom: 20px;
          &:after {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            width: 100%;
            height: 2px;
            content: "";
            background: #32355d;
          }
          h2 {
            min-height: 80px;
          }
          p {
            font-size: 20px;
            font-weight: 500;
            line-height: 28px;
            color: #32355d;
          }
        }
        .size {
          position: relative;
          padding-bottom: 20px;
          &:after {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            width: 100%;
            height: 2px;
            content: "";
            background: #32355d;
          }
          p {
            font-weight: 600;
            font-size: 20px;
            line-height: 28px;
            color: #32355d;
            margin-bottom: 10px;
            margin-left: 2px;
          }
          ul {
            display: flex;
            flex-wrap: wrap;
            row-gap: 15px;

            li {
              margin-bottom: 0px;
              background: #32355d;
              border-radius: 21px;
              padding: 12px 16px;
              font-size: 12px;
              font-weight: 600;
              color: #ffffff;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              height: 41px;
              min-width: 41px;
              margin-right: 20px;
              margin-left: 2px;
              &:last-child {
                margin-right: 0;
              }
            }
          }
        }
      }
    }

    //.slick-slide{
    //margin-right: 15px;

    //:first-child{
    //  margin-right: 0px;
    //}

    //}
    //.slick-cloned{
    //  margin-right: 0px !important;
    //}
  }
  .slider-wrapper__right {
    div {
      height: 100%;
    }
    .slider-head {
      .slider-nav {
        display: inline-flex;
        margin-bottom: 40px;
        &:first-child {
          margin-right: 20px;
        }
        li {
          cursor: pointer;

          svg {
            #Ellipse_605 {
              transition: 0.7s all ease;
            }
            #Ellipse_607 {
              transition: 0.7s all ease;
            }
          }
          &:first-child {
            margin-right: 20px;
          }
          &:hover {
            svg {
              #Ellipse_605,
              #Ellipse_607 {
                r: 25px;
                stroke: #ff6f96;
              }
            }
          }
        }
      }
    }
    .margin-item {
      margin-left: 16.666667%;
      position: relative;
    }
    .single-item {
      .image-wrapper {
        padding-top: calc(760 / 668 * 100%);
      }
    }
  }

  //responsive
  @media (min-width: 1550px) {
    .slider-wrapper__left {
      display: flex;
      justify-content: center;
      flex-direction: column;
    }
  }
  @media (max-width: 992px) {
    .row {
      flex-direction: column-reverse;
    }
    .margin-item {
      margin-left: 0 !important;
      position: relative;
    }
    .slider-wrapper__left {
      max-width: 100%;
      padding: 0 15px !important;
    }

    .slider-wrapper__right {
      max-width: 100%;
      .slider-head {
        padding: 0 15px !important;
      }
    }
  }
  @media (max-width: 776px) {
    .size {
      ul {
        row-gap: 15px;
        li {
          margin-right: 15px !important;
          &:last-child {
            margin-right: 0;
          }
        }
      }
    }
    .slider-wrapper__left
      .slider_wrapper__slider
      .single-item_content
      .wrapper
      p {
      font-size: 14px;
      font-weight: 500;
      line-height: 18px;
    }
  }
`;

export default ProductSlider;
