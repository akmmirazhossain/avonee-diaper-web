import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import {Autoplay, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react";
import SubTitle from "./SubTitle";
import Title from "./Title";
import 'react-modal-video/css/modal-video.min.css'
import reactHtmlParser from "react-html-parser";
import Link from "next/link";
import {Img} from "./Img";
import Button from "./Button";
import {useRouter} from "next/router";
import {useDispatch} from "react-redux";
import {ApiServices} from "../pages/api/network/ApiServices";
import {ApiParamKey} from "../pages/api/network/ApiParamKey";
import {fetchData} from "../pages/api/redux/shop";
import {Loader} from "./Loader";
import {fetchProducts} from "../pages/api/redux/products";

const MyComponent = (data) => {

    const getData = data?.data;
    const mydata = getData?.all_size;

    // Use the map function to convert 'description' to a numeric value
    const sortedData = mydata?.map(item => ({
        ...item,
        numericDescription: parseInt(item.description),
    }));

    // Sort the sortedData array based on the numericDescription property
    sortedData?.sort((a, b) => a.numericDescription - b.numericDescription);


    let [open, setOpen] = useState(false);
    let [videoId, setVideo] = useState('');
    const [fakeLoader, setFakeLoader] = useState(false);
    const [selectCat, setSelectCat] = useState('');
    const router = useRouter();
    const dispatch = useDispatch()
    let handelOpen = (open, id) => {
        setOpen(open);
        setVideo(id);
    };


    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const [item, setItem] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const handleShow = (item) => {
        setShow(true);
        setItem(item);
    }

    // api call
    useEffect(() => {

        let api_services = ApiServices.PRODUCTS
        let param = {
            [ApiParamKey.size]: router?.query?.size,

        }
        dispatch(fetchData([api_services, param]))
    }, [router, getData])



    // handle size filter
    const handleSize = (e) => {

        // setFakeLoader(true)
        setSelectCat(e.target.getAttribute('getCat'))
        // document.querySelector('.click-trick a').click()


        const parentElement = e.target.parentElement;

        // Remove the active class from adjacent neighbors of the clicked li
        const siblings = Array.from(parentElement.children);
        siblings.forEach(sibling => {
            if (sibling !== e.target) {
                sibling.classList.remove('active');
            }
        });

        e.target.classList.add('active');


        // Make the API call and update the data
        let api_services = ApiServices.PRODUCTS;
        let param = {
            [ApiParamKey.size]: e.target.getAttribute('getCat'),
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string

        dispatch(fetchProducts([api_services, param]));

        // Swiper.init();
    }


    // fake load
    // useEffect(() => {
    //     setTimeout(() => {
    //         setFakeLoader(false)
    //     }, 900)
    // }, [getData])


    return (
        <StyledComponent id={'style-slider'} className={'testimonial pt-160 pb-160'}>
            {/*{fakeLoader && <Loader/>}*/}

            <Container>
                <Row>
                    <Col md={12}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={getData?.our_product_subtitle ? getData?.our_product_subtitle : 'Our Products'}/>

                        <div className="testimonial__head">

                            <div className="testimonial__head__text">
                                <Title color={'#32355D'}
                                       text={getData?.our_product_title ? getData?.our_product_title : 'Avonee Pants Pant Style Diapers'}
                                       margin={'0px 0 10px 0'}
                                       fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                                <p>{reactHtmlParser(getData?.our_product_short_desc ? getData?.our_product_short_desc : '')}</p>
                                <div className="size ">

                                    <ul>
                                        {/*<li size={'all'}  className={'active'}><span>All</span></li>*/}
                                        <Link legacyBehavior href={'javascript:void(0)'}>
                                            <a onClick={e => handleSize(e)} getCat={''}
                                               className={`${selectCat === 'all' || !selectCat ? 'active' : ''}`}>
                                                <span>ALL</span></a>
                                        </Link>
                                        {
                                            sortedData && sortedData.length > 0 &&
                                            sortedData?.map((e) => {
                                                return (
                                                    // <li onClick={e => handleSize(e)} getCat={e?.slug} size={e?.slug}><span>{e?.name}</span></li>
                                                    <Link legacyBehavior href={`javascript:void(0)`}>
                                                        <a onClick={e => handleSize(e)} getCat={e?.slug}
                                                           className={`${selectCat === e?.slug ? 'active' : ''}`}><span>{e?.name}</span></a>
                                                    </Link>
                                                )
                                            })
                                        }

                                    </ul>
                                </div>
                            </div>
                            {
                                getData?.list.length > 4 ?
                                    <div className="testimonial__head__navigation">

                                        <ul>
                                            <li id={'style-slider-prev'}>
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
                                            <li id={'style-slider-next'}>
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
                                    : ''
                            }

                        </div>
                    </Col>

                </Row>

                <Row className={'min-height'}>
                    {
                        getData?.list.length > 4 ?
                            <Col md={12}>
                                <Swiper
                                    modules={[Autoplay, Pagination, Navigation]}
                                    slidesPerView={4}
                                    spaceBetween={30}
                                    loop={true}
                                    speed='2000'
                                    grabCursor={true}
                                    watchSlidesProgress={true}
                                    mousewheelControl={true}
                                    keyboardControl={true}
                                    navigation={{
                                        prevEl: '#style-slider-prev',
                                        nextEl: '#style-slider-next',
                                    }}
                                    breakpoints={{
                                        320: {
                                            slidesPerView: 1,
                                            spaceBetween: 30,

                                        },
                                        768: {
                                            slidesPerView: 3,
                                            spaceBetween: 30,

                                        },
                                        1024: {
                                            slidesPerView: 4,
                                            spaceBetween: 30,
                                        },
                                    }}
                                    className="mySwiper"

                                >
                                    {
                                        getData?.list && getData?.list.length > 0 &&
                                        getData?.list?.map((e) => {
                                            return (
                                                <SwiperSlide>
                                                    <div className="product-box ">
                                                        <Link legacyBehavior href="javascript:void(0)"><a></a></Link>
                                                        <div className="image-wrapper">
                                                            <Img
                                                                src={e?.image ? e?.image : 'images/products/product1.jpg'}/>
                                                        </div>
                                                        <div className="footer">
                                                            <div className={'fixed-bg'}>
                                                                <img src="images/static/svgexport-10.svg" alt=""/>
                                                            </div>

                                                            <Button src={'javascript:void(0)'} innerWidth={'100px'}
                                                                    margin={'0px 0 0'} padding={'0px 10px'}
                                                                    text={e?.size?.[0]?.name ? e?.size?.[0]?.name : 'L'}
                                                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                                    color={'#FFFFFF'} background={'#FF6F96'}
                                                                    fontSize={'12'} lineHeight={'16'}
                                                                    fontWeight={'bold'} letterSpacing={'0.5px'}/>
                                                            <ul>
                                                                <li>{reactHtmlParser(e?.pieces ? e?.pieces : '')}</li>
                                                                <li>{reactHtmlParser(e?.wieght ? e?.wieght : '')}</li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            )
                                        })

                                    }


                                </Swiper>
                            </Col>

                            :

                            getData?.list && getData?.list.length > 0 &&
                            getData?.list?.map((e) => {
                                return (
                                    <div className="forTab col-md-3">
                                        <div className="product-box">
                                            <Link legacyBehavior href="javascript:void(0)"><a></a></Link>
                                            <div className="image-wrapper">
                                                <Img src={e?.image ? e?.image : 'images/products/product1.jpg'}/>
                                            </div>
                                            <div className="footer">
                                                <div className={'fixed-bg'}>
                                                    <img src="images/static/svgexport-10.svg" alt=""/>
                                                </div>

                                                <Button src={'javascript:void(0)'} width={'auto'} margin={'0px 0 0'}
                                                        text={e?.size?.[0]?.name ? e?.size?.[0]?.name : 'L'}
                                                        hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'14'}
                                                        lineHeight={'14'}
                                                        fontWeight={'bold'} letterSpacing={'0.5px'}/>
                                                <ul>
                                                    <li>{reactHtmlParser(e?.pieces ? e?.pieces : '')}</li>
                                                    <li>{reactHtmlParser(e?.wieght ? e?.wieght : '')}</li>
                                                </ul>
                                            </div>
                                        </div>

                                    </div>

                                )
                            })

                    }

                </Row>
            </Container>
            {/*{selectedItem && (*/}
            {/*    <PopupSizeCalculator  item={selectedItem} show={true} handleClose={(e) => setSelectedItem(null)}/>*/}

            {/*)}*/}
        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  .click-trick {
    display: none;
  }

  .min-height {
    min-height: 325px;
    width: 100%;
  }

  .swiper-button-prev, .swiper-button-next {
    display: none;
  }

  .product-box {
    display: flex;
    flex-direction: column;
    background: #fff;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    overflow: hidden;

    a {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      top: 0;
      z-index: 2;
      font-size: 11px;
      padding: 0px 10px;
      width: 100px;
      height: 100%;
      cursor: default !important;
      @media(max-width: 767px){
        font-size: 11px;
        padding: 0px 10px;
      }
      
    }

    //&:hover {
    //  .image-wrapper {
    //    .global-image {
    //      transform: scale(1.06);
    //    }
    //  }
    //}

    .image-wrapper {
      position: relative;
      padding-top: calc(270 / 270 * 100%);
      width: 100%;
      margin-bottom: 20px;

      .global-image {
        transition: 0.7s all ease;
        transform: scale(1.01);
      }
    }

    .footer {
      min-height: 100px;
      background: #18AEAE;
      width: 100%;
      border-bottom-left-radius: 16px;
      border-bottom-right-radius: 16px;
      position: relative;
      text-align: center;
      .fixed-bg {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        right: 0;

        img {
          width: 100%;
          position: absolute;
          left: 0;
          top: -1px;
          object-fit: cover;
          right: 0;
        }
      }

      .dc-btn {
        //position: absolute;
        //left: 50%;
        //top: -15px;
        //transform: translateX(-50%);
        height: 38px;
        display: inline-block;
        left: 0;
        right: 0;
        width: auto;
        text-align: center;
        
        .clipped{
          top: 0;
          left: 0;
          transform: translate(-50%, -50%);
        }
        a{
          border-color: #ff6f96 !important;

          &:before{
            border-color: #ff6f96 !important;
            background: #ff6f96 !important;
          }
        }
      }

      ul {
        display: flex;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: 20px;

        li {
          background: #FBF9F3;
          border-radius: 21px;
          height: 40px;
          width: 70px;
          font-size: 12px;
          font-weight: 600;
          color: #18AEAE;
          display: flex;
          align-items: center;
          justify-content: center;

          &:first-child {
            margin-right: 20px;
          }
        }
      }
    }
  }

  .testimonial__head {
    display: flex;
    justify-content: space-between;

    .size {
      position: relative;
      margin: 40px 0;

      p {
        font-weight: 600;
        font-size: 20px;
        line-height: 28px;
        color: #32355D;
        margin-bottom: 10px;
      }

      ul {
        display: flex;
        flex-wrap: wrap;
        row-gap: 20px;

        a {
          cursor: pointer;
          margin-bottom: 0px;
          background: transparent;
          border: 1px solid #18AEAE;
          border-radius: 21px;
          padding: 12px 16px;
          font-size: 12px;
          font-weight: 600;
          color: #18AEAE;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 41px;
          min-width: 41px;
          margin-right: 20px;
          position: relative;
          overflow: hidden;

          &:before {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            top: 0;
            height: 100%;
            width: 100%;
            background: transparent;
            border-radius: 21px;
            z-index: 4;
            overflow: hidden;

            content: '';
          }

          &.active {
            background: #18aeae;
            color: white;
            border-color: #18AEAE;
          }

          &:after {
            position: absolute;
            left: 0;
            right: 0;
            top: 0;
            border-top: 0;
            width: 100%;
            height: 100%;
            transform: scale(0);
            transition: 0.7s all ease;
            background: #18AEAE;
            content: '';
            border-radius: 21px;
z-index: 1;

          }
          span{
            position: relative;
            z-index: 2;
          }
          &:hover{
            color: white;
            &:after{
              transform: scale(1);

            }
            span{
              color: white;
            }
          }

          &:last-child {
            margin-right: 0;
          }
        }
      }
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
                //stroke: #FF6F96;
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

  @media(max-width: 992px) and (min-width: 768px){
    .forTab{
      flex: 0 0 33.33333%;
      max-width: 33.33333%;
    }
  }
  @media (max-width: 767px) {
    .min-height{
      margin-top: 40px;
      width: unset;
      .col-md-3{
        margin-bottom: 30px;
        &:last-child{
          margin-bottom: 0;
        }
      }
    }
    .testimonial__head {
      flex-direction: column;
      .size{
        margin-bottom: 0;

        ul{
          li{
            margin-bottom: 20px;
          }
        }
      }
      &__navigation{
        margin-top: 40px;
        //margin-bottom: 40px;
      }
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

  }


  position: relative;
  background: #fbf9f3;

  .fixed-bg-1 {
    position: absolute;
    left: 0;
    bottom: 20%;
  }
  
  .fade-up{
    transform: none !important;
    opacity: 1 !important;
  }

`;

export default MyComponent;