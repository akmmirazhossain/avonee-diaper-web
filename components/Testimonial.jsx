import React, {useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "./Img";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
// import required modules
import {Autoplay, EffectCreative, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react";
import SubTitle from "./SubTitle";
import Title from "./Title";
import ModalVideo from "react-modal-video";
import 'react-modal-video/css/modal-video.min.css'
import "swiper/css/effect-creative";


const MyComponent = ({sub, title, data}) => {

    const getData = {data};
    let [open, setOpen] = useState(false);
    let [videoId, setVideo] = useState('');
    let handelOpen = (open, id) => {
        setOpen(open);
        setVideo(id);
    };



    return (
        <StyledComponent id={'test'} className={'testimonial pt-160 pb-160'}>
            <ModalVideo channel='youtube' isOpen={open} videoId={videoId} onClose={() => handelOpen(false, '')}/>
            <img src="images/static/fixed-bg-testimonial.png" className={'fixed-bg-1 box'} alt=""/>
            <Container>
                <Row>
                    <Col md={12}>
                        <SubTitle small_text_color={'#18AEAE'}
                                  margin={'0 0 40px 0'}
                                  small_text={getData?.data?.home_testimonial_title ? getData?.data?.home_testimonial_title : getData?.data?.product_testimonial_subtitle }
                                 />

                        <div className="testimonial__head">

                            <div className="testimonial__head__text">
                                <Title color={'#32355D'}
                                       text={getData?.data?.home_testimonial_subtitle ?  getData?.data?.home_testimonial_subtitle : getData?.data?.product_testimonial_title }
                                       margin={'0px 0 40px 0'}
                                       fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                                {/*Fontsize decreased 40px to 30px - Arif*/}


                            </div>
                            <div className="testimonial__head__navigation">

                                <ul>
                                    <li id={'testimonial-prev'}>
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
                                    <li id={'testimonial-next'}>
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
                            grabCursor={true}
                            effect={"creative"}
                            creativeEffect={{
                                prev: {
                                    shadow: true,
                                    translate: [0, 0, -400],
                                },
                                next: {
                                    translate: ["100%", 0, 0],
                                },
                            }}


                            spaceBetween={30}
                            speed='2000'
                            loop={true}
                            watchSlidesProgress={true}
                            mousewheelControl={true}
                            keyboardControl={true}
                            navigation={{
                                prevEl: '#testimonial-prev',
                                nextEl: '#testimonial-next',
                            }}
                            modules={[Autoplay, EffectCreative, Pagination, Navigation]}
                            className="mySwiper"

                        >

                            {getData?.data?.list && getData?.data?.list.length > 0 &&
                                getData?.data?.list.map(element => (
                                    <SwiperSlide>
                                        <div className="testimonial__single">
                                            <Row>
                                                <Col sm={5}>
                                                    <div className="testimonial__single__image video" onClick={() => handelOpen(true, `dPZvXVhPVSc`) }>
                                                        <Img src={element?.thumb} radius={'20px'}/>
                                                        <div className="testimonial__single__image__icon">
                                                            <svg id="Group_16908" data-name="Group 16908" xmlns="http://www.w3.org/2000/svg" width="58.021" height="40" viewBox="0 0 58.021 40">
                                                                <path id="Path_3988" data-name="Path 3988" d="M260.576-78.029a41.984,41.984,0,0,1,4.169-12.429,1.134,1.134,0,0,0-1.546-1.537c-11.6,6.758-16.679,16.614-17.309,24.517-.545,6.817,4.1,13.838,11.153,15.117A12.97,12.97,0,0,0,272.121-62.81,12.954,12.954,0,0,0,260.576-78.029Z" transform="translate(-214.31 92.151)" fill="#ff6f96"/>
                                                                <path id="Path_3989" data-name="Path 3989" d="M275.675-78.029a42.045,42.045,0,0,1,4.169-12.429,1.134,1.134,0,0,0-1.545-1.537c-11.593,6.758-16.677,16.614-17.309,24.517-.545,6.817,4.106,13.838,11.155,15.117A12.973,12.973,0,0,0,287.223-62.81,12.957,12.957,0,0,0,275.675-78.029Z" transform="translate(-260.946 92.151)" fill="#ff6f96"/>
                                                            </svg>

                                                        </div>
                                                        <div className="testimonial__single__image__play">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="62" height="63" viewBox="0 0 62 63">
                                                                <ellipse id="Ellipse_395" data-name="Ellipse 395" cx="31" cy="31.5" rx="31" ry="31.5" fill="#fff"/>
                                                                <ellipse id="Ellipse_396" data-name="Ellipse 395" cx="31" cy="31.5" rx="0" ry="0" fill="#18AEAE"/>
                                                                <path id="Polygon_1" data-name="Polygon 1" d="M7.711,2.5a2,2,0,0,1,3.328,0l5.638,8.457a2,2,0,0,1-1.664,3.109H3.737a2,2,0,0,1-1.664-3.109Z" transform="translate(40.063 22.75) rotate(90)" fill="#ff6f96"/>
                                                            </svg>

                                                        </div>
                                                    </div>
                                                </Col>

                                                <Col md={{span: 6, offset: 1}}>
                                                    <div className="testimonial__single__content">
                                                        <h3 className={'text'}>{element?.title}</h3>
                                                        <p className={'description'}>{element?.short_desc}</p>
                                                        <p className={'name'}>{element?.name}</p>
                                                        <p className={'designation'} >{element?.designation}</p>
                                                    </div>
                                                </Col>

                                            </Row>
                                        </div>
                                    </SwiperSlide>
                                ))}
                        </Swiper>
                    </Col>
                </Row>





            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  position: relative;
  background: #fbf9f3;
  //fixed background
  .fixed-bg-1{
    position: absolute;
    left: 0;
    bottom: 20%;
  }
  
  //swipper  
  .swiper-button-prev, .swiper-button-next {
    display: none;
  }

  .swiper-slide {
    opacity: 0 !important;

    &.swiper-slide-active {
      opacity: 1 !important;

    }
  }
  
  .swiper-3d .swiper-slide-shadow {
    background: transparent;
  }
  
  
  //main css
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
        font-family: "Baloo Chettan 2";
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


  //responsive
  @media (max-width: 992px) {
    .col-sm-5, .col-md-6 {
      flex: 0 0 100%;
      max-width: 100%;
      margin: 0 !important;
    }

    .testimonial__single {
      .offset-md-1 {
        margin: 0;
      }
    }
  }
  @media(max-width: 767px){
    .testimonial__head{
      flex-direction: column;
    }
    .testimonial__single__image__icon{
      position: absolute;
      top: -20px;
      left: 0;
    }
   .testimonial__single{
     padding: 40px 0 0 ;
     &__content{
       margin-top: 20px;
       .description{
         margin: 20px 0 20px 0;
       }
     }
   }

  }
  
`;

export default MyComponent;