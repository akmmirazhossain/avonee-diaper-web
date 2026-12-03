import React from 'react';
import styled from "styled-components";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Col, Container, Row} from "react-bootstrap";
import Title from "../Title";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import {Swiper, SwiperSlide} from "swiper/react"
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import {Autoplay, Navigation, Pagination, A11y} from "swiper";

const ParentingTools = ({data, padding}) => {
    const getPost = data;


    return (
        <StyledComponent  className={`parenting-tools ${padding ? padding : 'pt-160 pb-160'}  `}>
            <Container>
                <Row>
                    <Col md={12}>
                        <SubTitle small_text_color={'#FFFFFF'} margin={'0 0 40px 0'} small_text={getPost?.title ? getPost?.title :'Parenting Tools'}/>
                        <Title color={'#FFFFFF'}
                               text={getPost?.subtitle ? getPost?.subtitle : 'Give our parenting tools a try!'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                        {/*LineHeight increased and FontSize Decreased - Arif */}

                    </Col>
                    <ul className={'navigation'}>
                        <li id={'parenting-prev'}>

                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                 viewBox="0 0 50 50">
                                <circle id="Ellipse_604" data-name="Ellipse 604" cx="25" cy="25" r="25"
                                        fill="#FFFFFF"/>
                                <circle id="Ellipse_605" data-name="Ellipse 604" cx="25" cy="25" r="0"
                                        fill="#FF6F96"/>
                                <g id="Group_16558" data-name="Group 16558"
                                   transform="translate(22.5 20)">
                                    <line id="Line_3874" data-name="Line 3874" x1="5" y2="5" fill="none"
                                          stroke="#18AEAE" stroke-linecap="round" stroke-width="2"/>
                                    <line id="Line_3875" data-name="Line 3875" x1="5" y1="5"
                                          transform="translate(0 5)" fill="none" stroke="#18AEAE"
                                          stroke-linecap="round" stroke-width="2"/>
                                </g>
                            </svg>


                        </li>
                        <li id={'parenting-next'}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                 viewBox="0 0 50 50">
                                <g id="Banner_Nav_-_Right" data-name="Banner Nav - Right"
                                   transform="translate(-28 -349)">
                                    <circle id="Ellipse_606" data-name="Ellipse 604" cx="25" cy="25"
                                            r="25" transform="translate(28 349)" fill="#FFFFFF"/>
                                    <circle id="Ellipse_607" data-name="Ellipse 604" cx="25" cy="25"
                                            r="0" transform="translate(28 349)" fill="#FF6F96"/>

                                    <g id="Group_16558" data-name="Group 16558"
                                       transform="translate(10 12.5)">
                                        <line id="Line_3874" data-name="Line 3874" x2="5" y2="5"
                                              transform="translate(40.5 356.5)" fill="none"
                                              stroke="#18AEAE" stroke-linecap="round" stroke-width="2"/>
                                        <line id="Line_3875" data-name="Line 3875" y1="5" x2="5"
                                              transform="translate(40.5 361.5)" fill="none"
                                              stroke="#18AEAE" stroke-linecap="round" stroke-width="2"/>
                                    </g>
                                </g>
                            </svg>


                        </li>
                    </ul>
                    <Col>
                        <Swiper
                            modules={[Autoplay, Pagination, Navigation, A11y]}
                            slidesPerView={4}
                            spaceBetween={30}
                            loop={false}
                            speed='2000'
                            grabCursor={true}
                            navigation={{
                                prevEl: '#parenting-prev',
                                nextEl: '#parenting-next',
                            }}

                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                    spaceBetween: 30,
                                    slidesPerGroup:1

                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 30,
                                    slidesPerGroup:1

                                },
                                1024: {
                                    slidesPerView: 4,
                                    spaceBetween: 30,
                                    slidesPerGroup:2

                                },
                            }}
                        >



                            {getPost?.list && getPost?.list.length > 0 && getPost?.list.map((e) => {
                                return (

                                    <SwiperSlide>
                                        {/*<Col md={12}>*/}
                                        <BoxImageWithText
                                            adding
                                            no_modal
                                            link={e?.link ? e?.link : 'javascript:void(0)'}
                                            radius={'16px'}
                                            image={e?.image ? e?.image : '/images/home/parenting03.jpg'}
                                            text={e?.title ? e?.title : 'Baby Development Milestone'}
                                        />
                                        {/*</Col>*/}
                                    </SwiperSlide>

                                )
                            })}


                        </Swiper>
                    </Col>


                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  background: url("images/static/greenbg.svg");
  background-repeat: no-repeat;
  background-size: cover;
  
  .box-image__single{
   margin-top: 0 !important; 
  }
  
  .swiper-button-prev, .swiper-button-next {
    display: none;
  }
  .row{
    position: relative;
    
    .swiper-initialized{
      //margin: 0 15px 0 15px;
    }

    .navigation {
      display: inline-flex;

      li {
        cursor: pointer;
       &:first-child{
         position: absolute;
         left: -4%;
         top: calc(50% + 50px);
         z-index: 9;
         transform: translateY(-50%);

       }
        &:last-child{
          position: absolute;
          right: -4%;
          left: unset;
          top: calc(50% + 50px);
          z-index: 9;
          transform: translateY(-50%);

        }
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
            line{
              stroke: white;
            }
          }
        }


      }
    }
  }
  
  
  
  @media(max-width: 992px) and (min-width: 768px){
    .row {
      .navigation{
        padding: 0 15px;
        margin-bottom: 40px;
        li{
          &:first-child{
            position: relative;
            left: unset;
            transform: unset;
            top: 0;
          }
          &:last-child{
            position: relative;
            left: 0px;
            right: unset;
            transform: unset;
            top: 0;
          }
        }
      }
    }
  }
  @media(max-width: 767px){
    .row{
      .navigation{
        padding: 0 15px;
        margin-bottom: 40px;
        li{
          &:first-child{
            position: relative;
            left: unset;
            transform: unset;
            top: 0;
          }
          &:last-child{
            position: relative;
            left: 0px;
            right: unset;
            transform: unset;
            top: 0;
          }
        }
      }
    }
  }
`;

export default ParentingTools;
