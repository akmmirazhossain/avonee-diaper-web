import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "./Img";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import {Autoplay, Mousewheel, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react";
import SubTitle from "./SubTitle";
import Title from "./Title";
import ModalVideo from "react-modal-video";
import 'react-modal-video/css/modal-video.min.css'
import BoxImageWithText from "./BoxImageWithText";
import Button from "./Button";

const MyComponent = (parent) => {

    // navigation
    const prev = () => {
        document.querySelector('.related .swiper-button-prev').click();
    };

    const next = () => {
        document.querySelector('.related .swiper-button-next').click();
    };


    return (
        <StyledComponent className={'related pt-160'}>
            <Container>
                <Row>
                    <Col md={12}>
                        {/*<SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={'Testimonial'}/>*/}

                        <div className="related__head">

                            <div className="related__head__text">
                                <Title color={'#32355D'}
                                       text={'Related Articles'}
                                       margin={'0px 0 40px 0'}
                                       fontSize={'40px'} fontWeight={'bold'} lineHeight={'40px'}/>

                            </div>
                            <div className="related__head__navigation">

                                <ul>
                                    <li onClick={prev}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                             viewBox="0 0 50 50">
                                            <circle id="Ellipse_604" data-name="Ellipse 604" cx="25" cy="25" r="25"
                                                    fill="#18aeae"/>
                                            <circle id="Ellipse_605" data-name="Ellipse 604" cx="25" cy="25" r="0"
                                                    fill="#FF6F96"/>
                                            <g id="Group_16558" data-name="Group 16558" transform="translate(22.5 20)">
                                                <line id="Line_3874" data-name="Line 3874" x1="5" y2="5" fill="none"
                                                      stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                                                <line id="Line_3875" data-name="Line 3875" x1="5" y1="5"
                                                      transform="translate(0 5)" fill="none" stroke="#fff"
                                                      stroke-linecap="round" stroke-width="2"/>
                                            </g>
                                        </svg>


                                    </li>
                                    <li onClick={next}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                             viewBox="0 0 50 50">
                                            <g id="Banner_Nav_-_Right" data-name="Banner Nav - Right"
                                               transform="translate(-28 -349)">
                                                <circle id="Ellipse_606" data-name="Ellipse 604" cx="25" cy="25" r="25"
                                                        transform="translate(28 349)" fill="#18aeae"/>
                                                <circle id="Ellipse_607" data-name="Ellipse 604" cx="25" cy="25" r="0"
                                                        transform="translate(28 349)" fill="#FF6F96"/>

                                                <g id="Group_16558" data-name="Group 16558"
                                                   transform="translate(10 12.5)">
                                                    <line id="Line_3874" data-name="Line 3874" x2="5" y2="5"
                                                          transform="translate(40.5 356.5)" fill="none" stroke="#fff"
                                                          stroke-linecap="round" stroke-width="2"/>
                                                    <line id="Line_3875" data-name="Line 3875" y1="5" x2="5"
                                                          transform="translate(40.5 361.5)" fill="none" stroke="#fff"
                                                          stroke-linecap="round" stroke-width="2"/>
                                                </g>
                                            </g>
                                        </svg>


                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Col>
                    <Col md={12}>
                        <Swiper
                            loop={false}
                            slidesPerView={3}
                            spaceBetween={30}
                            speed='1500'
                            slidesPerGroup={1}
                            keyboardControl={true}
                            modules={[Autoplay, Pagination, Navigation]}
                            navigation
                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 30,

                                },
                                768: {
                                    slidesPerView: 2,
                                    spaceBetween: 30,

                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                            }}

                            className="mySwiper"

                        >

                            <Row>
                                <SwiperSlide>
                                    <div className="related__single">
                                            <BoxImageWithText image={'/images/home/stories.jpg'}
                                                              text={'One of the best days I spent with the apple of my eyes'}
                                                              titleColor={'#32355D'}
                                                              paddingTop={'calc(330 / 555 * 100% )'}
                                                              titleMargin={'0 0 50px 0'}
                                                              contentPadding={'0 28px 20px 28px'}
                                                              breadcome={'Parent\'s Story / 3rd November, 2022'}
                                                              sectionBorder={'10px'}
                                                              backGround={'#FFFFFF'}
                                                              singleBorder={'15px'}
                                                              marginTop={'0'}

                                                              multitext
                                            />
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className="related__single">
                                            <BoxImageWithText image={'/images/home/stories.jpg'}
                                                              text={'One of the best days I spent with the apple of my eyes'}
                                                              titleColor={'#32355D'}
                                                              paddingTop={'calc(330 / 555 * 100% )'}
                                                              titleMargin={'0 0 50px 0'}
                                                              contentPadding={'0 28px 20px 28px'}
                                                              breadcome={'Parent\'s Story / 3rd November, 2022'}
                                                              sectionBorder={'10px'}
                                                              backGround={'#FFFFFF'}
                                                              singleBorder={'15px'}
                                                              marginTop={'0'}

                                                              multitext
                                            />
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="related__single">
                                            <BoxImageWithText image={'/images/home/stories.jpg'}
                                                              text={'One of the best days I spent with the apple of my eyes'}
                                                              titleColor={'#32355D'}
                                                              paddingTop={'calc(330 / 555 * 100% )'}
                                                              titleMargin={'0 0 50px 0'}
                                                              contentPadding={'0 28px 20px 28px'}
                                                              breadcome={'Parent\'s Story / 3rd November, 2022'}
                                                              sectionBorder={'10px'}
                                                              backGround={'#FFFFFF'}
                                                              singleBorder={'15px'}
                                                              marginTop={'0'}
                                                              multitext
                                            />
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="related__single">
                                            <BoxImageWithText image={'/images/home/stories.jpg'}
                                                              text={'One of the best days I spent with the apple of my eyes'}
                                                              titleColor={'#32355D'}
                                                              paddingTop={'calc(330 / 555 * 100% )'}
                                                              titleMargin={'0 0 50px 0'}
                                                              contentPadding={'0 28px 20px 28px'}
                                                              breadcome={'Parent\'s Story / 3rd November, 2022'}
                                                              sectionBorder={'10px'}
                                                              backGround={'#FFFFFF'}
                                                              singleBorder={'15px'}
                                                              marginTop={'0'}
                                                              multitext
                                            />
                                    </div>
                                </SwiperSlide>
                            </Row>


                        </Swiper>
                    </Col>
                    <Col md={12}>
                            <Button width={'auto'} src={ '/pregnancy/list/'} margin={'40px 0 0'} text={'View ALL'}
                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'}/>
                    </Col>
                </Row>


            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  .swiper-button-prev, .swiper-button-next {
    display: none;
  }

  .related__head {
    display: flex;
    justify-content: space-between;

    &__text {

    }

    &__navigation {
      ul {
        display: inline-flex;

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
              #Ellipse_605, #Ellipse_607 {
                r: 25px;
                stroke: #FF6F96;
              }
            }
          }


        }
      }
    }
  }

  .related__single {
    //padding-top: 20px;
    padding: 20px 0 0 0;

    &__image {
      position: relative;
      padding-top: calc(375 / 500 * 100%);

      &__icon {
        position: absolute;
        top: -20px;
        right: -25px;
      }

      &__play {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);

        svg {
          #Ellipse_396, path {
            transition: 0.7s all ease;
          }
        }
      }

      &.video {
        cursor: pointer;

        &:hover {
          .testimonial__single__image__play {
            svg {
              path {
                fill: white;
              }

              #Ellipse_396 {
                rx: 31px;
                ry: 31.5px;
              }
            }
          }
        }
      }

      img {

      }
    }

    &__content {
      .text {
        color: #32355D;
        line-height: 36px;
        font-weight: 700;
      }

      .description {
        margin: 40px 0 40px 0;
        color: #32355D;
      }

      .name {
        color: #18AEAE;
        line-height: 24px;
        font-weight: 500;

      }

      .designation {
        font-size: 12px;
        line-height: 20px;
        font-weight: 500;
      }
    }
  }

  @media (max-width: 767px) {
    .related__head {
      flex-direction: column;
    }

    .related__single__image__icon {
      position: absolute;
      top: -20px;
      left: 0;
    }

    .related__single {
      padding: 40px 0 0;

      &__content {
        margin-top: 20px;

        .description {
          margin: 20px 0 20px 0;
        }
      }
    }

  }


  position: relative;
  background: #fbf9f3;

  .fixed-bg-1 {
    position: absolute;
    left: 0;
    bottom: 20%;
  }

`;

export default MyComponent;