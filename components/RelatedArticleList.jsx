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

const MyComponent = ({sub, title, shorttext, list, parent }) => {

    // navigation
    const prev = () => {
        document.querySelector('.related .swiper-button-prev').click();
    };
    const next = () => {
        document.querySelector('.related .swiper-button-next').click();
    };


    return (
        <StyledComponent className={'related pt-160 pb-160'}>
            <div className="fixed-bg-1 box">
                <svg xmlns="http://www.w3.org/2000/svg" width="139.099" height="126.446" viewBox="0 0 139.099 126.446">
                    <g id="Group_16441" data-name="Group 16441" transform="translate(-558.901 -4743.51)">
                        <g id="Group_16411" data-name="Group 16411" transform="translate(558.901 4743.511)">
                            <path id="Path_7839" data-name="Path 7839" d="M389.639,14.73q6.175,2,12.109,4.6c1.821.8,3.619,1.654,5.435,2.468,1.894.849,3.923,1.619,5.044,3.494,2.71,4.532-2.812,8.222-5.892,10.533a70.9,70.9,0,0,1-10.442,6.426,3.152,3.152,0,0,1-4.559-1.854,207.028,207.028,0,0,1-6.213-22.845,3.15,3.15,0,0,1,2.147-3.781,3.116,3.116,0,0,1,3.781,2.147c2.013,7.628,3.991,15.275,6.269,22.828q-2.281-.926-4.559-1.854a60.546,60.546,0,0,0,8.8-5.206q1.934-1.369,3.738-2.9c.291-.246.583-.49.858-.754.124-.117.648-.729.543-.594-.169.219.262.61-.011.005.064.2.129.408.193.614q.221.279-.158-.118c.173.04-.419-.257-.488-.3-.361-.224-.727-.443-1.091-.659-.729-.437-1.457-.876-2.2-1.282-1.614-.88-3.27-1.694-4.925-2.494-3.135-1.512-6.31-2.958-9.53-4.275a2.245,2.245,0,0,1-1.521-2.678,2.2,2.2,0,0,1,2.678-1.521" transform="translate(-372.188 -13.668)" fill="#ff6f96"/>
                            <path id="Path_7840" data-name="Path 7840" d="M396.381,37.638c4.248,1.463,8.417,3.126,12.606,4.745,1.769.683,3.546,1.344,5.3,2.056,2.078.842,4.051,2.138,4.687,4.424a6.982,6.982,0,0,1-1.525,6.073,51.669,51.669,0,0,1-3.836,4.572,52.035,52.035,0,0,1-9.315,7.26,3.1,3.1,0,0,1-4.524-1.84,107.444,107.444,0,0,0-6.5-22.331c-.6-1.443.528-3.224,1.84-3.752s3.344-.173,3.973,1.3a92.885,92.885,0,0,1,6.626,23.145q-2.262-.921-4.524-1.84a39.1,39.1,0,0,0,6.781-5.854,43.064,43.064,0,0,0,3.248-3.665c.2-.255.712-.936.976-1.375a4.353,4.353,0,0,0,.271-.485.343.343,0,0,0-.113.235.711.711,0,0,0,0,.381q.2.44.018.118c-.1-.044-.428-.612-.115-.244,0,.005-.743-.639-.393-.379a12.136,12.136,0,0,0-2.044-1.117l-4.989-2.413c-3.4-1.643-6.8-3.268-10.133-5.036-2.149-1.14-.678-4.792,1.678-3.98" transform="translate(-393.114 5.927)" fill="#ff6f96"/>
                            <path id="Path_7841" data-name="Path 7841" d="M359.7,33.077c4.987,1.985,9.845,4.158,14.612,6.63,4.73,2.453,9.3,5.182,13.967,7.745,2.3,1.262,1.865,4.228,0,5.581-6.974,5.06-14.756,8.843-22.664,12.178a3.2,3.2,0,0,1-3.916-2.222c-.865-4.481-1.765-8.958-2.6-13.446-.4-2.155-.78-4.315-1.169-6.473a34.052,34.052,0,0,1-1-7.3c.113-2.539,4.029-4.158,5.249-1.423a31.642,31.642,0,0,1,1.791,6.772c.446,2.237.905,4.472,1.341,6.71.871,4.483,1.683,8.978,2.523,13.466l-3.914-2.224a134.444,134.444,0,0,0,21.1-11.621v5.581c-8.361-6.206-17.776-11.218-26.914-16.171-2.013-1.091-.621-4.668,1.6-3.785" transform="translate(-297.839 2.153)" fill="#ff6f96"/>
                            <path id="Path_7842" data-name="Path 7842" d="M369.746,62.287c7.166,3.448,13.869,7.88,20.85,11.685,2.492,1.357,2.075,4.657,0,6.106-3.33,2.324-6.911,4.348-10.355,6.5-1.73,1.08-3.494,2.091-5.268,3.1s-3.63,1.874-5.388,2.892a3.219,3.219,0,0,1-4.789-2.749c-.268-4.228-.539-8.49-.468-12.728s.282-8.49.5-12.734c.188-3.681,5.845-3.732,5.763,0-.189,8.464.126,17.011.568,25.462l-4.789-2.747c1.708-1.111,3.326-2.377,5.029-3.506s3.4-2.242,5.151-3.3c3.475-2.1,6.9-4.375,10.475-6.293v6.106c-6.612-4.81-13.661-9.1-20.023-14.237a2.241,2.241,0,0,1-.177-2.971,2.3,2.3,0,0,1,2.918-.583" transform="translate(-313.792 25.686)" fill="#ff6f96"/>
                            <path id="Path_7843" data-name="Path 7843" d="M334.925,62.121c9.887,6.41,18.918,14.043,28.162,21.324,2.024,1.594.954,4.546-.743,5.763a72.257,72.257,0,0,1-14.227,7.772,71.72,71.72,0,0,1-7.162,2.561c-2.45.725-5.645,1.931-7.9.158-2.479-1.951-1.668-5.792-1.6-8.546q.1-4.227.229-8.45c.186-5.851.375-11.7.6-17.55.151-3.911,6.1-3.947,6.106,0q0,7.8-.055,15.6c-.016,2.6-.024,5.2-.064,7.8q-.027,1.79-.055,3.576-.014.975-.029,1.951c-.005.324-.009.648-.015.974q.057,1.175-.1.246l-1.224-1.224.333.175q-.861-.235-1.723-.466a8.251,8.251,0,0,0,2.466-.827c1.007-.384,2.018-.76,3.024-1.151,1.973-.772,3.909-1.641,5.841-2.51a114.781,114.781,0,0,0,11.85-6.424l-.743,5.763c-8.175-8.084-17.264-15.136-26.049-22.524-2.2-1.854.67-5.55,3.078-3.989" transform="translate(-225.09 25.827)" fill="#ff6f96"/>
                        </g>
                    </g>
                </svg>

            </div>
            <div className={'fixed-bg-2 box '}>
                <svg xmlns="http://www.w3.org/2000/svg" width="202.263" height="215.244" viewBox="0 0 202.263 215.244">
                    <g id="Group_16440" data-name="Group 16440" transform="translate(-5798.684 -1923.75)">
                        <path id="Path_7758" data-name="Path 7758" d="M332.135,255.423C340.722,266,355,274.813,367.48,269.34c10.548-4.628,14.75-17.113,17.688-28.249,7.393-28.011,14.028-56.27,18.132-84.95,2.856-19.963,3.792-42.921-14.381-56.035-11.6-8.371-25.318-10.344-37.478-2-14.123,9.691-23.345,27.067-29.267,42.637a147.725,147.725,0,0,0-9.98,56.435c.534,18.57,5.306,37.233,15.833,52.718q1.939,2.848,4.109,5.525" transform="translate(5596.058 1831)" fill="#5ed3ff"/>
                        <path id="Path_7759" data-name="Path 7759" d="M284.738,205.214c9.905,11.657,22.981,20.164,36.351,27.6,15.2,8.445,33.325,15.856,49.514,9.516,4.349-1.7,8.425-4.465,10.875-8.44a23.3,23.3,0,0,0,3-11.835c.271-14.525-7.277-27.926-14.879-40.305-8.386-13.654-17.229-27.25-28.669-38.585-8.616-8.536-19.749-17.572-32.18-19.359-8.923-1.279-16.986,2.4-23.188,8.688-8.27,8.378-14.951,20.283-15.771,32.128-.911,13.184,4.135,26.185,11.856,36.686q1.478,2.008,3.093,3.911" transform="translate(5529 1879.646)" fill="#ffe358"/>
                        <path id="Path_7760" data-name="Path 7760" d="M287.841,175.128a338.765,338.765,0,0,0,67.741,71.613c7.272,5.724,14.745,11.2,22.452,16.321,1.682,1.12,3.707-.384,3.8-2.177q2.712-53.625,9.116-106.984,1.8-14.893,3.887-29.747a2.625,2.625,0,0,0-1.772-3.124c-1.189-.325-2.93.408-3.124,1.775q-7.557,53.5-11.353,107.451-1.056,15.307-1.8,30.629l3.8-2.18a376.057,376.057,0,0,1-73.3-63.348q-9.186-10.323-17.634-21.286c-.8-1.04-2.6-.067-1.811,1.058" transform="translate(5557.37 1875.548)" fill="#32355d"/>
                    </g>
                </svg>


            </div>
            <Container>
                <Row>
                    <Col md={12}>
                        <SubTitle
                            small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                            small_text={sub ? sub : 'Parenting Articles'}

                        />

                        <div className="related__head">

                            <div className="related__head__text">
                                <Title color={'#32355D'}
                                       text={title ? title : 'Journey to Motherhood'}
                                       margin={'0px 0 0px 0'}
                                       fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                            <p>{shorttext ? shorttext : 'Read our expert articles on parenting'}</p>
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
                            loop={true}
                            slidesPerView={3}
                            spaceBetween={30}
                            speed='1500'
                            // slidesPerGroup={1}
                            // keyboardControl={true}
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
                                {
                                    list && list?.length > 0 &&
                                    list?.map((e) => {
                                        return(
                                            <SwiperSlide>
                                                <div className="related__single">
                                                    <BoxImageWithText image={e?.image ? e?.image : '/images/home/stories.jpg'}
                                                                      text={e?.title ? e?.title : 'One of the best days I spent with the apple of my eyes'}
                                                                      titleColor={'#32355D'}
                                                                      paddingTop={'calc(330 / 555 * 100% )'}
                                                                      titleMargin={'0 0 50px 0'}
                                                                      contentPadding={'0 28px 20px 28px'}
                                                                      breadcome={e?.date ? e?.date :'Parent\'s Story / 3rd November, 2022'}
                                                                      sectionBorder={'10px'}
                                                                      backGround={'#FFFFFF'}
                                                                      singleBorder={'15px'}
                                                                      marginTop={'0'}
no_modal link={parent ?  parent+'/'+e?.link : 'javascript:void(0)'}
                                                                      multitext
                                                    />
                                                </div>
                                            </SwiperSlide>
                                        )
                                    })
                                }


                            </Row>


                        </Swiper>
                    </Col>
                    <Col md={12}>
                        <Button width={'auto'} src={parent ? parent : ''} margin={'40px 0 0'} text={'View ALL'}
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
  p{
    margin-bottom: 40px;
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
    color: #32355D;
  }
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
                fill: #FF6F96;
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

  .fixed-bg-1{
    position: absolute;
    left: 24%;
    top: 12%;
  }
  .fixed-bg-2{
    position: absolute;
    right: 5%;
    bottom: 5%;
    z-index: 2;
  }

  @media(max-width: 767px){
    overflow: hidden;
    .fixed-bg-2{
      right: -20px;
      bottom: 3%;

      svg{
        height: 128px;
      }
    }
  }

`;

export default MyComponent;