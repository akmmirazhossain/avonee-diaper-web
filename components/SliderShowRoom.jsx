import React, {useEffect, useRef, useState} from 'react';
import styled from 'styled-components';
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "./SubTitle";
import Title from "./Title";
import {Img} from "./Img";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import SwiperCore,{Autoplay, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react"
import {LightgalleryItem, LightgalleryProvider} from "react-lightgallery";
import "lightgallery.js/dist/css/lightgallery.css";
import {useRouter} from "next/router";
SwiperCore.use([Autoplay, Pagination, Navigation]);
const SliderShowRoom = ({padding, background, data}) => {

    const getData = data;

    let containerRef = useRef();
    const ref = useRef(null);
    const router = useRouter();

    // useEffect(() => {
    //     if (window.innerWidth > 768) {
    //         setTimeout(() => {
    //             let el = document.querySelector('.showroom .swiper-slide-active .testimonial__single__image')
    //             let elHeight = el?.clientHeight;
    //             let el1 = document.querySelector('.showroom .swiper-initialized')
    //
    //             el1.style.height =  elHeight + 50 + 'px';
    //         }, 1200)
    //
    //
    //     }
    // }, [router,getData])

    useEffect(() => {
        if (window.innerWidth > 768) {
            setTimeout(() => {
                let el = document.querySelector('.showroom .swiper-slide-active .testimonial__single__image');
                let el1 = document.querySelector('.showroom .swiper-initialized');

                if (el && el1) {
                    let elHeight = el.clientHeight;
                    el1.style.height = elHeight + 50 + 'px';
                }
            }, 1200);
        }
    }, [router, getData]);



    const [offset, setOffset] = useState(100)




    useEffect(() => {
        setOffset(document.querySelector('.container').offsetLeft)

        window.addEventListener('load',function () {
            setOffset(document.querySelector('.container').offsetLeft)

        })
        window.addEventListener('resize',function () {
            setOffset(document.querySelector('.container').offsetLeft)

        })
    }, [])



    return (

        <StyledBox data-scroll-container offset={offset} background={background}
                   className={`showroom slider_component ${padding ? padding : 'pt-160 pb-160'}`}>
            <LightgalleryProvider>
                <Container ref={containerRef} className={'version_one'}>
                    <Row>

                        <Col md={12}>
                            <SubTitle small_text_color={'#18AEAE'}
                                      margin={'0 0 40px 0'}
                                      small_text={getData?.big ? getData?.big : 'Testimonial'}
                            />

                            <div className="testimonial__head">

                                <div className="testimonial__head__text">
                                    <Title color={'#32355D'}
                                           text={getData?.small01 ? getData?.small01 : 'Our success stories, <br/>hear what they say'}
                                           margin={'0px 0 40px 0'}
                                           fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                                </div>
                                <div className="testimonial__head__navigation">

                                    <ul>
                                        <li id={'gallery-prev'}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                 viewBox="0 0 50 50">
                                                <circle id="Ellipse_604" data-name="Ellipse 604" cx="25" cy="25" r="25"
                                                        fill="#18aeae"/>
                                                <circle id="Ellipse_605" data-name="Ellipse 604" cx="25" cy="25" r="0"
                                                        fill="#FF6F96"/>
                                                <g id="Group_16558" data-name="Group 16558"
                                                   transform="translate(22.5 20)">
                                                    <line id="Line_3874" data-name="Line 3874" x1="5" y2="5" fill="none"
                                                          stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                                                    <line id="Line_3875" data-name="Line 3875" x1="5" y1="5"
                                                          transform="translate(0 5)" fill="none" stroke="#fff"
                                                          stroke-linecap="round" stroke-width="2"/>
                                                </g>
                                            </svg>


                                        </li>
                                        <li id={'gallery-next'}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                 viewBox="0 0 50 50">
                                                <g id="Banner_Nav_-_Right" data-name="Banner Nav - Right"
                                                   transform="translate(-28 -349)">
                                                    <circle id="Ellipse_606" data-name="Ellipse 604" cx="25" cy="25"
                                                            r="25" transform="translate(28 349)" fill="#18aeae"/>
                                                    <circle id="Ellipse_607" data-name="Ellipse 604" cx="25" cy="25"
                                                            r="0" transform="translate(28 349)" fill="#FF6F96"/>

                                                    <g id="Group_16558" data-name="Group 16558"
                                                       transform="translate(10 12.5)">
                                                        <line id="Line_3874" data-name="Line 3874" x2="5" y2="5"
                                                              transform="translate(40.5 356.5)" fill="none"
                                                              stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                                                        <line id="Line_3875" data-name="Line 3875" y1="5" x2="5"
                                                              transform="translate(40.5 361.5)" fill="none"
                                                              stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                                                    </g>
                                                </g>
                                            </svg>


                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
                <Container fluid ref={containerRef} className={'p-0'} md={12}>
                    {
                        getData?.small02 && getData?.small02.length > 0 &&

                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            speed='1000'
                            navigation={{
                                prevEl: '#gallery-prev',
                                nextEl: '#gallery-next',
                            }}
                            initialSlide={2}
                            autoplay={{
                                delay: 1500,
                                disableOnInteraction: false,
                            }}
                            loop
                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 30,

                                },
                                768: {
                                    slidesPerView: 1,
                                    spaceBetween: 30,

                                },
                                1024: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                },
                            }}
                            modules={[Autoplay, Pagination, Navigation]}

                            className="mySwiper"

                        >

                            {getData?.small02 && getData?.small02.length > 0 &&
                                getData?.small02.map(element => (
                                    <SwiperSlide>
                                        <div className="testimonial__single">
                                            <Row>
                                                <Col sm={5}>
                                                    <div className="testimonial__single__image video">
                                                        <Img radius={'21px'} src={element?.image}/>
                                                        <LightgalleryItem src={element?.image}>
                                                        </LightgalleryItem>
                                                    </div>
                                                </Col>


                                            </Row>
                                        </div>
                                    </SwiperSlide>
                                ))}
                        </Swiper>
                    }

                </Container>

            </LightgalleryProvider>

            </StyledBox>

        )

};


const StyledBox = styled.section`
  background-color: ${props => props.background ? props.background : '#FFFFFF'};
  position: relative;
  min-height: 120vh;
  .swiper-button-prev, .swiper-button-next {
    display: none;
  }
  .swiper-slide {
    transition: 0.7s all ease;
  }

  .swiper-initialized{
    //padding-left: 100px;
    padding-left: ${props => props.offset ? props.offset+15+'px' : '100px'} ;
  }
  
  .swiper-slide-active {
    height: auto;
    width: 50% !important;

    .testimonial__single__image {
      //padding-top: calc(480 / 570 * 100%);
      width: 100%;
      height: 100%;

    }
  }
  
  .testimonial__head {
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
                fill: #FF6F96;
              }
            }
          }


        }
      }
    }
  }

  .testimonial__single {
    //padding-top: 20px;
    padding: 20px 0 0 0;

    &__image {
      position: relative;
      padding-top: calc(312 / 370 * 100%);
    .react_lightgallery_item{
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      z-index: 9;
    }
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

  .col-sm-5, .col-md-6 {
    flex: 0 0 100%;
    max-width: 100%;
  }
  @media(min-width: 768px){
   min-height: unset;
  }
  @media(max-width: 992px) and (min-width: 768px){
    .swiper-slide-active {
      height: auto  !important;
      width: inherit !important;


      .testimonial__single__image {
        //padding-top: calc(480 / 570 * 100%);
        width: 100%  !important; 
        height: 100%  !important;

      }
    }

  }
  @media (max-width: 768px) {
    .testimonial__head {
      flex-direction: column;
    }

    .testimonial__single__image__icon {
      position: absolute;
      top: -20px;
      left: 0;
    }

    .testimonial__single {
      padding: 40px 0 0;

      &__content {
        margin-top: 20px;

        .description {
          margin: 20px 0 20px 0;
        }
      }
    }

    .swiper-initialized{
      padding-left: 60px;
      padding-right: 60px;
      height: auto !important;
    }


    .swiper-slide-active {
      height: auto;
      width: inherit !important;

      .testimonial__single__image {
        //padding-top: calc(480 / 570 * 100%);
        width: 100%;
        height: 100%;

      }
    }

    min-height: auto;
  }

  
 
`;


export default SliderShowRoom;