import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { hover } from "../../styles/globalStyleVars";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Autoplay, Navigation, Pagination } from "swiper";
import { Img } from "../Img";
import { Col, Container, Row } from "react-bootstrap";
import Button from "../Button";
import ReactHtmlParser from "react-html-parser";
import Title from "../Title";

const Banner = (data) => {
  const sliderData = data?.data;
  const interleaveOffset = 0.5;
  const [offset, setOffset] = useState(100);

  // set container padding
  useEffect(() => {
    setOffset(document.querySelector(".container")?.offsetLeft ?? 0);

    window.addEventListener("load", function () {
      setOffset(document.querySelector(".container")?.offsetLeft ?? 0);
    });
    window.addEventListener("resize", function () {
      setOffset(document.querySelector(".container")?.offsetLeft ?? 0);
    });
  }, []);

  // handle slider progress
  const handleProgress = (swiper) => {
    for (let i = 0; i < swiper.slides.length; i++) {
      const slideProgress = swiper.slides[i].progress;
      const innerOffset = swiper.width * interleaveOffset;
      const innerTranslate = slideProgress * innerOffset;
      swiper.slides[i].querySelector(
        ".slide-inner",
      ).style.transform = `translate3d(${innerTranslate}px, 0, 0)`;
    }
  };

  // hand touch move not required this slider
  const handleTouchStart = (swiper) => {
    for (let i = 0; i < swiper.slides.length; i++) {
      swiper.slides[i].style.transition = "";
    }
  };

  // handle image transition on change
  const handleSetTransition = (swiper, speed) => {
    for (let i = 0; i < swiper.slides.length; i++) {
      swiper.slides[i].style.transition = `${speed}ms`;
      swiper.slides[i].querySelector(
        ".slide-inner",
      ).style.transition = `${speed}ms`;
    }
  };

  // remove extra height from mobile
  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  return (
    <StyledBanner offset={offset} className={"home-banner"}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        loop={true}
        autoplay={true}
        speed="2000"
        onProgress={handleProgress}
        onSetTransition={handleSetTransition}
        grabCursor={false}
        watchSlidesProgress={true}
        mousewheelControl={true}
        keyboardControl={true}
        navigation={{
          prevEl: "#main-prev",
          nextEl: "#main-next",
        }}
        className="mySwiper"
      >
        {sliderData &&
          sliderData?.length > 0 &&
          sliderData?.map((e) => {
            return (
              <SwiperSlide>
                <div className="slide-inner">
                  <div className="desktop">
                    <Img
                      src={
                        e?.home_slider_image
                          ? e?.home_slider_image
                          : "images/home/banner.jpg"
                      }
                    />
                  </div>
                  <div className="mobile">
                    <Img
                      src={
                        e?.home_slider_image_mobile
                          ? e?.home_slider_image_mobile
                          : "images/home/banner.jpg"
                      }
                    />
                  </div>
                  <Container>
                    <Row>
                      <Col>
                        <div className="slide-inner__info">
                          {/*  <Title
                            noanim
                            color={"#18AEAE"}
                            text={
                              e?.home_slider_title
                                ? e?.home_slider_title
                                : "Nurturing little ones </br> with love and care."
                            }
                            margin={"0px 0 15px 0"}
                            fontSize={"50px"}
                            fontWeight={"bold"}
                            lineHeight={"75px"}
                          />

                     

                          {e?.home_slider_subtitle ? (
                            <p>
                              {ReactHtmlParser(
                                e?.home_slider_subtitle
                                  ? e?.home_slider_subtitle
                                  : "",
                              )}
                            </p>
                          ) : (
                            ""
                          )} 
                          <Button
                            src={
                              e?.home_slider_link
                                ? e?.home_slider_link
                                : "/javascript:void(0)"
                            }
                            width={"auto"}
                            margin={"40px 0 0"}
                            text={"আরোও জানুন"}
                            hoverBackground={"#004195"}
                            borderColor={"#FF6F96"}
                            color={"#FFFFFF"}
                            background={"#FF6F96"}
                            fontSize={"20"}
                            lineHeight={"20px"}
                            fontWeight={"bold"}
                            letterSpacing={"0"}
                          />
                           */}
                        </div>
                      </Col>
                    </Row>
                  </Container>
                </div>
              </SwiperSlide>
            );
          })}
      </Swiper>

      {/*next prev navigation*/}
      <div className="navigation">
        <ul>
          <li id={"main-prev"}>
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
                fill="#fff"
              />
              <circle
                id="Ellipse_605"
                data-name="Ellipse 604"
                cx="25"
                cy="25"
                r="0"
                fill="#FF6F96"
              />
              <line
                id="Line_3874"
                data-name="Line 3874"
                x1="5"
                y2="5"
                transform="translate(22.5 20)"
                fill="none"
                stroke="#18aeae"
                stroke-linecap="round"
                stroke-width="2"
              />
              <line
                id="Line_3875"
                data-name="Line 3875"
                x1="5"
                y1="5"
                transform="translate(22.5 25)"
                fill="none"
                stroke="#18aeae"
                stroke-linecap="round"
                stroke-width="2"
              />
            </svg>
          </li>
          <li id={"main-next"}>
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
                fill="#fff"
              />
              <circle
                id="Ellipse_605"
                data-name="Ellipse 604"
                cx="25"
                cy="25"
                r="0"
                fill="#FF6F96"
              />
              <line
                id="Line_3874"
                data-name="Line 3874"
                x2="5"
                y2="5"
                transform="translate(22.5 20)"
                fill="none"
                stroke="#18aeae"
                stroke-linecap="round"
                stroke-width="2"
              />
              <line
                id="Line_3875"
                data-name="Line 3875"
                y1="5"
                x2="5"
                transform="translate(22.5 25)"
                fill="none"
                stroke="#18aeae"
                stroke-linecap="round"
                stroke-width="2"
              />
            </svg>
          </li>
        </ul>
      </div>
    </StyledBanner>
  );
};

const StyledBanner = styled.section`
  position: relative;
  overflow: hidden;
  height: calc(100vh - 155px);
  height: calc(var(--vh, 1vh) * 100 - 155px);
  .swiper-button-prev,
  .swiper-button-next {
    display: none;
  }

  .swiper-intialized {
    height: auto !important;
  }
  .swiper-slide {
    overflow: hidden;
  }

  .slide-inner {
    position: relative;
    height: calc(100vh - 155px);
    height: calc(var(--vh, 1vh) * 100 - 155px);

    .mobile {
      display: none;
    }
    @media (max-width: 767px) {
      .mobile {
        display: block !important;
      }
      .desktop {
        display: none !important;
      }
    }

    .container {
      position: absolute;
      left: 0;
      right: 0;
      top: 60%;
      transform: translateY(-50%);
      z-index: 2;
    }

    .global-image {
      &:after {
        //content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        top: 0;
        z-index: 1;
        background: linear-gradient(
          to right,
          rgba(0, 0, 0, 0.4),
          rgba(0, 0, 0, 0)
        );
      }
    }

    &__info {
      position: relative;
      overflow: hidden;
      padding-bottom: 20px;

      h2 {
        position: relative;
        transform: translateY(400px);
        transition: 3s all cubic-bezier(0.4, 0, 0, 1);
      }

      p {
        position: relative;
        transform: translateY(400px);
        transition: 3s all cubic-bezier(0.4, 0, 0, 1);
        font-weight: 500;
        line-height: 28px;
        font-size: 20px;
        color: #32355d;
        transition-delay: 0.5ms;
      }

      .dc-btn {
        transform: translateY(400px);
        transition: 3s all cubic-bezier(0.4, 0, 0, 1);
      }
    }
  }

  .swiper-slide-active {
    .slide-inner {
      &__info {
        h2 {
          transform: translateY(0px);
        }

        p {
          transform: translateY(0px);
        }

        .dc-btn {
          transform: translateY(0px);
        }
      }
    }
  }

  //navigation
  .navigation {
    ul {
      li {
        cursor: pointer;
        border-radius: 50%;
        overflow: hidden;
        &:first-child {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 99;
          left: 20px;
        }
        &:last-child {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 99;
          right: 20px;
        }

        svg {
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          overflow: hidden;
          #Ellipse_605,
          line {
            transition: all 0.5s cubic-bezier(0.4, 0, 0, 1);
          }
        }

        &:hover {
          svg {
            line {
              stroke: white;
            }
            #Ellipse_605 {
              r: 25px;
            }
          }
        }
      }
    }
  }

  //responsive
  @media (min-width: 1550px) {
    .slide-inner {
      height: calc(100vh - 165px);
      height: calc(var(--vh, 1vh) * 100 - 165px);

      &__info {
        position: relative;
        overflow: hidden;

        h2 {
          font-size: 70px;
          line-height: 120px;
        }

        .dc-btn {
          a {
            font-size: 22px;
            line-height: 33px;
          }
        }
      }
    }
  }
  @media (max-width: 767px) {
    height: calc(calc(100vh - 155px) - env(safe-area-inset-top));

    .slide-inner {
      height: calc(calc(100vh - 155px) - env(safe-area-inset-top));
      .container {
        top: unset;
        transform: unset;
        bottom: 70px;
      }

      &__info {
        position: relative;
        overflow: hidden;

        h2 {
          font-size: 40px;
          line-height: 60px;
        }
        p {
          font-size: 16px;
          line-height: 20px;
        }

        .dc-btn {
          margin-top: 30px;
        }
      }
    }

    .navigation {
      svg {
        width: 30px;
        height: 30px;
      }
      position: absolute;
      left: 15px;
      bottom: 20px;
      ul {
        display: flex;
        li {
          &:first-child {
            margin-right: 15px;
          }
          position: relative !important;
          top: unset !important;
          right: unset !important;
          left: unset !important;
          transform: unset !important;
        }
      }
    }
  }
  @media (max-width: 376px) {
    .slide-inner {
      .container {
        top: unset;
        transform: unset;
        bottom: 70px;
      }

      &__info {
        position: relative;
        overflow: hidden;

        h2 {
          font-size: 30px;
          line-height: 50px;
        }

        .dc-btn {
          margin-top: 30px;
        }
      }
    }
  }
  @media (max-width: 320px) {
    .slide-inner {
      &__info {
        position: relative;
        overflow: hidden;

        h2 {
          font-size: 30px;
          line-height: 50px;
        }
        p {
          display: none;
        }

        .dc-btn {
          margin-top: 0px;
        }
      }
    }
  }
`;

export default Banner;
