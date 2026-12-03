import React, {useEffect, useRef, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Form, Row} from "react-bootstrap";
import Link from 'next/link'
import {NextSeo} from "next-seo";
import Select, {components} from "react-select";
import Button from "../components/Button";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import InnerBanner from "../components/InnerBanner";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "./api/network/ApiServices";
import shopReducer, {fetchData} from "./api/redux/shop";
import {wrapper} from "./api/store";
import {Loader} from "../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";
import {ApiParamKey} from "./api/network/ApiParamKey";
import reactHtmlParser from "react-html-parser";
import {fetchSpectrumList} from "./api/redux/spectrum";

const MyComponent = (props) => {




    const dispatch = useDispatch()
    const Store = useSelector((state) => state);

    const getPost = useSelector(state => state.shopReducer?.posts)
    const router = useRouter();
    const [fakeLoader, setFakeLoader] = useState(false);
    const [currentPage, setCurrentPage] = useState(1); // Initialize the current page state


    const banner = getPost?.[0]?.banner;
    const filter = getPost?.[0]?.filter;
    const filter_list = getPost?.[0]?.list;


    const selectDistrictInputRef = useRef();
    const selectDivisionInputRef = useRef();
    const [selectCity, setSelectCity] = useState('')
    const [selectArea, setSelectArea] = useState('')
    const [index, setIndex] = useState(5)
    const [selectDivision, setSelectDivision] = useState('')
    const [selectDistrict, setSelectDistrict] = useState('')
    const [selectThana, setSelectThana] = useState('')
    const [dataLimit, setDataLimit] = useState(9);

    // api call
    useEffect(() => {

        let api_services = ApiServices.SHOP
        let param = {
            [ApiParamKey.division_id]: router.query.division,
            [ApiParamKey.city_id]: router.query.city,
            [ApiParamKey.thana_id]: router.query.area,
            [ApiParamKey.page]: currentPage

        }
        dispatch(fetchData([api_services, param]))
    }, [router,currentPage])

    const handleLoadMoreClick = () => {
        // Increment the current page and trigger a new API call
        setCurrentPage(currentPage + 1);
        setFakeLoader(true)
    };

    const handleDivision = (e) => {

        setTimeout(() => {
            setSelectDivision(e)
            setSelectDistrict('')
            setSelectThana('')
        }, 200)

        setFakeLoader(true)

        if (router.query?.division && router.query?.division !== '') {
            setSelectDivision(router.query?.division)
        } else {
            // setSelectDivision('')
        }

        // setIndex(5);
        setTimeout(function () {
            document.querySelector('.click-trick a').click()
        }, 400)
    }



    const handleCity = (e) => {
        setTimeout(() => {
            setSelectDistrict(e)
            setIndex(5);
            setSelectDistrict('')

        }, 200)
        setFakeLoader(true)
        // selectDivisionInputRef?.current?.clearValue();
        if (router.query?.city && router.query?.city !== '') {
            setSelectDistrict(router.query?.city)
        } else {
            // setSelectDistrict('')
        }

        // setIndex(5);
        setTimeout(function () {
            document.querySelector('.click-trick a').click()
        }, 400)
    }

    const handleArea = (e) => {
        setTimeout(() => {
            setSelectThana(e)
            setIndex(5);

        }, 200)
        setFakeLoader(true)
        if (router.query?.area && router.query?.area !== '') {
            setSelectThana(router.query?.area)
        } else {
            // setSelectThana('')
        }

        // setIndex(5);
        setTimeout(function () {
            document.querySelector('.click-trick a').click()
        }, 400)



    }




    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        if (window.innerWidth > 767) {
            let reveal = gsap.utils.toArray(".reveal");
            reveal.forEach((cont) => {
                let img = cont.querySelector("img");
                let tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: cont,
                        toggleActions: "restart none none reset",
                    }
                });

                tl.fromTo(cont, 1.5, {
                    xPercent: -100,
                    ease: 'Expo.easeInOut',
                }, {
                    xPercent: 0,
                    ease: 'Expo.easeInOut',
                })

                tl.fromTo(img, 1.5, {
                    xPercent: 100,
                    ease: 'Expo.easeInOut',
                    scale: 1.1
                }, {
                    delay: -1.5,
                    xPercent: 0,
                    scale: 1,
                    ease: 'Expo.easeInOut',
                });
            });


            let allAnim = document.querySelectorAll('.fade-up');
            allAnim.forEach((el, index) => {
                gsap.fromTo(el, {
                    autoAlpha: 0,
                    y: 50,
                    ease: "none",
                }, {
                    y: 0,
                    autoAlpha: 1,
                    ease: "power2",
                    duration: 1,
                    scrollTrigger: {
                        id: `${index + 1}`,
                        trigger: el,
                        // start: 'top center+=100',
                        toggleActions: 'play none none reverse',
                    }
                })
            })



            let containers = gsap.utils.toArray(".scroll-text");
            containers.forEach((cont) => {
                let img = cont.querySelector("p");
                gsap.to(img, {
                    x: -150,
                    // yPercent: 30,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cont,
                        // markers: true,
                        scrub: true
                    }
                });
            });

            let box = document.querySelectorAll('.box');
            box.forEach((el, index) => {
                gsap.fromTo(el, {
                    y: -150,
                    // yPercent: 30,
                    ease: "none",
                }, {
                    y: 0,
                    autoAlpha: 1,
                    ease: "power2",
                    duration: 1,
                    scrollTrigger: {
                        id: `${index + 1}`,
                        trigger: el,
                        scrub: true

                        // start: 'top center+=100',
                    }
                })
            })

            let parallax_box = gsap.utils.toArray(".parallax-box");
            parallax_box.forEach((cont) => {
                let box = cont.querySelector(".box");
                let boxTwo = cont.querySelector(".boxTwo");
                gsap.to(box, {
                    y: -150,
                    // yPercent: 30,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cont,
                        // markers: true,
                        scrub: true
                    }
                });
                gsap.to(boxTwo, {
                    y: -150,
                    // yPercent: 30,
                    ease: "none",
                    scrollTrigger: {
                        trigger: cont,
                        // markers: true,
                        scrub: true
                    }
                });
            });


        }
    })


    const option = [
        {value: '5', label: '5 (KG)'},
        {value: '7', label: '7 (KG)'},
        {value: '10', label: '10 (KG)'},
        {value: '15', label: '15 (KG)'},
    ]
    const customStyles = {
        option: (provided, state) => ({
            ...provided,
            borderRadius: 0,
            color: state.isSelected ? '#FFF' : '#221F1F',
            backgroundColor: state.isSelected ? '#FF6F96' : '#FFF',
            margin: 0,
            fontSize: 14,
            cursor: 'pointer',
            paddingLeft: 10,
            paddingRight: 10,
            fontWeight: 400,

        }), menu: (provided, state) => ({
            ...provided,
            color: '#FFF',
            backgroundColor: state.isSelected ? '#191818' : 'rgba(255,255,255,0)',
            margin: 0,
            borderRadius: 5,
            fontSize: 14,
            // width: 200,
        }), menuList: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? '#191818' : '#FFF',
            borderRadius: 0,
            fontWeight: '400',
            color: '#FFF',
            fontSize: 14,
        }),

    };

    useEffect(() => {
        setTimeout(() => {
            setFakeLoader(false)
        }, 900)
    }, [fakeLoader])
    const DropdownIndicator = props => {
        return (
            <components.DropdownIndicator {...props}>
                <CaretDownIcon/>
            </components.DropdownIndicator>
        );
    };

    const CaretDownIcon = () => {
        return <svg xmlns="http://www.w3.org/2000/svg" width="12.828" height="7.828" viewBox="0 0 12.828 7.828">
            <g id="Group_16762" data-name="Group 16762" transform="translate(367.914 -39.086) rotate(90)">
                <line id="Line_3874" data-name="Line 3874" x2="5" y2="5" transform="translate(40.5 356.5)" fill="none"
                      stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                <line id="Line_3875" data-name="Line 3875" y1="5" x2="5" transform="translate(40.5 361.5)" fill="none"
                      stroke="#fff" stroke-linecap="round" stroke-width="2"/>
            </g>
        </svg>


            ;
    };
    // navigation
    return (
        <StyledComponent>
            <NextSeo
                title={`Shop | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            {fakeLoader && <Loader/>}
            <div className="click-trick">
                <Link legacyBehavior scroll={false}
                      href={`/shop?${selectDivision !='' ? 'division='+selectDivision+'&':''}${selectDistrict !='' ? 'city='+selectDistrict+'&':''}${selectThana !='' ? 'area='+selectThana : ''}`}><a>click</a></Link>
            </div>

            {getPost?.loading && <Loader/>}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>

            <InnerBanner img={banner?.image ? banner?.image : '/images/shop/banner.jpg'} title={banner?.title ? banner?.title :  'Find Shops'} text={banner?.subtitle ? banner?.subtitle :'Committed to Quality and Comfort for Your Baby'}/>
            <section className="shop shop_list pb-160">
                <Container>
                    <Row className={'filter'}>
                        <Col md={4}>
                            <div className="form-group">
                                <Form.Group controlId="formBasicPhone">

                                    <Select   onChange={e => handleDivision(e?.value, 'division', setSelectDivision(e))} classNamePrefix="filter"

                                            placeholder='বিভাগ' styles={customStyles}
                                            components={{DropdownIndicator}}
                                            options={filter?.divisions}/>
                                </Form.Group>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="form-group">
                                <Form.Group controlId="formBasicPhone">

                                    <Select  ref={selectDistrictInputRef} classNamePrefix="filter"
                                             onChange={e => handleCity(e?.value, 'city', setSelectDistrict(e))}

                                             placeholder='শহর' styles={customStyles}
                                            components={{DropdownIndicator}}
                                            options={filter?.city}/>
                                </Form.Group>
                            </div>
                        </Col>
                        <Col md={4}>
                            <div className="form-group">
                                <Form.Group controlId="formBasicPhone">

                                    <Select ref={selectDivisionInputRef}  classNamePrefix="filter"
                                            onChange={e => handleArea(e?.value, 'area' , setSelectThana(e))}
                                            placeholder='এলাকা' styles={customStyles}
                                            components={{DropdownIndicator}}
                                            options={filter?.area}/>
                                </Form.Group>
                            </div>
                        </Col>
                    </Row>
                    <Row className={'location_list'}>

                      <div className="location row m-0 location_wrapper">
                          {
                              filter_list && filter_list.length > 0 &&
                              filter_list?.map((e) => {
                                  return(
                                      <Col md={4}>
                                          <div className="single  single_item">
                                              <div className="link">
                                                  <Link legacyBehavior href={e?.meta?.shop_shop_map ? e?.meta?.shop_shop_map : 'https://map.goggle.com'}><a target={'_blank'}>
                                                      Google Map
                                                      <span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                                                 viewBox="0 0 20 20">
  <g id="Group_16845" data-name="Group 16845" transform="translate(-415 -261)">
    <g id="Ellipse_633" data-name="Ellipse 633" transform="translate(415 261)" fill="none" stroke="#ff6f96"
       stroke-width="1">
      <circle cx="10" cy="10" r="10" stroke="none"/>
      <circle cx="10" cy="10" r="9.5" fill="none"/>
    </g>
    <path id="Path_8282" data-name="Path 8282"
          d="M126.434,1.6a3.492,3.492,0,0,0-.5-.626,3.413,3.413,0,0,0-4.77,0,3.492,3.492,0,0,0-.5.626,3.771,3.771,0,0,0-.15,3.372,8.894,8.894,0,0,0,2.02,3.06,6.793,6.793,0,0,0,1.016.851,6.805,6.805,0,0,0,1.016-.851,8.9,8.9,0,0,0,2.02-3.06,3.774,3.774,0,0,0-.15-3.372m-3.989,3.084a1.56,1.56,0,1,1,2.206,0,1.56,1.56,0,0,1-2.206,0"
          transform="translate(301.452 266.56)" fill="#ff6f96" fill-rule="evenodd"/>
  </g>
</svg>

                                        </span>
                                                  </a></Link>
                                              </div>
                                              <div className="content">
                                                  <h4>{e?.post_title ? e?.post_title : ''}</h4>
                                                  <p><Link legacyBehavior href={e?.meta?.shop_shop_map ? e?.meta?.shop_shop_map : 'https://map.goggle.com'}><a target={'_blank'}>{e?.meta?.shop_shop_address ? e?.meta?.shop_shop_address : 'Tarek Tower Mugda Hospital Mugdapara'}</a></Link></p>

                                                  <p>
                                                      {
                                                          e?.meta?.shop_shop_phone?.[0]?.split(',')?.[0] ?
                                                          <Link legacyBehavior href={`tel:${e?.meta?.shop_shop_phone?.[0].split(',')?.[0]}`}><a>{`${e?.meta?.shop_shop_phone?.[0]?.split(',')?.[0]}`}</a></Link>
                                                          :
                                                              <Link legacyBehavior href={`tel:${e?.meta?.shop_shop_phone?.[0]?.split(',')?.[0]}`}><a>{`${e?.meta?.shop_shop_phone?.[0]?.split(',')?.[0]}`}</a></Link>

                                                      }
                                                      {
                                                          e?.meta?.shop_shop_phone?.[0]?.split(',')?.[1] ? ','+reactHtmlParser('&nbsp') : ''
                                                      }
                                                      {
                                                          e?.meta?.shop_shop_phone?.[0]?.split(',')?.[1] ?
                                                              <Link legacyBehavior href={`tel:${e?.meta?.shop_shop_phone?.[0]?.split(',')?.[1]}`}><a>{`${e?.meta?.shop_shop_phone?.[0]?.split(',')?.[1]}`}</a></Link>
                                                              :
''

                                                      }
                                                  </p>
                                              </div>
                                          </div>
                                      </Col>
                                  )
                              })
                          }
                      </div>
                        <Col md={12}>
                        <div onClick={handleLoadMoreClick}  className="list-loadmore">
                            <Button  width={'auto'} src={'javascript:void(0)'} margin={'40px 0 0'} text={'Learn More'}
                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'}/>
                        </div>
                    </Col>
                    </Row>
                </Container>
            </section>

        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  .list-loadmore{
    display: flex;
    justify-content: center;
  }
  .shop_list{
    padding-top: 80px;

  }
  .filter__control {
    border-radius: 25px !important;
    background: #18AEAE;
    padding: 0 30px;
    cursor: pointer;
    

    .filter__value-container {
      padding: 0;
    }

    .filter__indicator {
      padding-right: 0;
      margin-right: 0;
    }

    .filter__placeholder, .filter__single-value {
      font-size: 12px;
      font-weight: 500;
      color: #FFFFFF;
      border: none !important;
    }
  }

  .filter {
    margin-bottom: 40px;
  }

  .location_list {
    .single_item {
      background: #FFFFFF;
      border-radius: 10px;
      padding: 20px;
      position: relative;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
      margin-bottom: 40px;
      height: 200px;
      .content {
        width: 50%;

        h4 {
          font-size: 16px;
          font-weight: 600;
          line-height: 24px;
          color: #18AEAE;
          margin-bottom: 20px;
        }

        p {
          font-size: 12px;
          font-weight: 500;
          line-height: 20px;
          color: #32355D;
          margin-bottom: 40px;

          &:last-child {
            margin-bottom: 0;
            display: flex;
          }
        }
      }

      .link {
        position: absolute;
        right: 20px;
        top: 20px;

        a {
          font-size: 12px;
          font-weight: 500;
          line-height: 20px;
          color: #FF6F96;
          display: flex;
          align-items: center;
          justify-content: center;

          span {
            margin-left: 8px;
          }
          &:hover{
            svg{
              #Ellipse_633{
                stroke: #18AEAE;
              }
              path{
                fill: #18AEAE;
              }
            }
          }
        }
      }

    }
  }
  
    .location_wrapper{
      width: 100%;
    }
  
  @media(min-width: 1024px){
    .location_wrapper{
      min-height: 550px;
    }
  }
  @media(max-width: 767px){
    
    .click-trick{
      display: none;
    }
    
    //padding-top: 140px;
  }
`;


// export const getServerSideProps = wrapper.getServerSideProps(
//     (store) => async ({req, query}) => {
//
//         let api_services = ApiServices.SHOP;
//         let param = {
//             [ApiParamKey.division_id]: selectDivision,
//             [ApiParamKey.city_id]: selectCity,
//             [ApiParamKey.area_id]: selectArea
//         }
//
//         await store.dispatch(fetchData([api_services, param]));
//     })



export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req,query}) => {

            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.SHOP
                let param = {
                    [ApiParamKey.division_id]: query.division,
                    [ApiParamKey.city_id]: query.city,
                    [ApiParamKey.thana_id]: query.area
                }
                await store.dispatch(fetchData([api_services, param]))
            }
            return {
                props: {
                    isServer,
                    title: "shop",
                },
            };
        }
);
export default MyComponent;
