import React, {useEffect, useRef, useState} from 'react';
import styled from "styled-components";
import {NextSeo} from "next-seo";
import {Col, Container, Row} from "react-bootstrap";
import TextAndImage from "../components/pregnancy-details/TextAndImage";
import ArticleVideo from "../components/pregnancy-details/ArticleVideo";
import Quote from "../components/pregnancy-details/Quote";
import Table from "../components/pregnancy-details/Table";
import Vivid from "../components/pregnancy-details/Vivid";
import PhotoSection from "../components/pregnancy-details/PhotoSection";
import Faq from "../components/pregnancy-details/Faq";
import Title from "../components/Title";
import ChecklistForParents from "../components/hospital-checklist/ChecklistForParents";
import Lists from "../components/hospital-checklist/Lists";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {wrapper} from "./api/store";
import {ApiServices} from "./api/network/ApiServices";
import {fetchData} from "./api/redux/about";
import {fetchHospitalBag} from "./api/redux/hospitalbag";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {Loader} from "../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";
import {Link} from "react-scroll";
import {
    EmailIcon,
    EmailShareButton,
    FacebookIcon,
    FacebookShareButton,
    LinkedinIcon,
    LinkedinShareButton,
    TwitterIcon,
    TwitterShareButton
} from "react-share";
import Select from "react-select";
const MyComponent = (props) => {

    const dispatch = useDispatch()
    const getPost = useSelector(state => state.hospitalBagCheckList)
    const router = useRouter();

    const slug = router?.query?.slug;


    const banner = getPost?.posts?.[0]?.banner;
    const faq = getPost?.posts?.[0]?.faq;
    const lists = getPost?.posts?.[0]?.lists;



    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.HOSPITAL_BAG
            dispatch(fetchHospitalBag([api_services]))
        }
    }, [props.isServer, router])
    let [shareUrl, setShareUrl] = useState('')
    let shareButtonClickM = useRef()
    let shareButtonContentM = useRef()
    useEffect(() => {
        setShareUrl(window.location.href)
    }, [shareUrl])

    useEffect(() => {
        shareButtonClickM.current.addEventListener('click', () => {
            shareButtonContentM.current.classList.toggle('open')
        })

        window.addEventListener('click', (e) => {
            if (shareButtonContentM?.current?.classList.contains('open')) {
                if (!e.target.matches('.social-vertical, .social-vertical img')) {
                    shareButtonContentM?.current.classList.remove('open')
                }
            }

        })


    }, [shareButtonContentM])




    const options = [
        { value: '0ok', label: 'Hospital Bag for Mom: Labor and Delivery', href: '#0ok' },
        { value: '1ok', label: 'Hospital Bag for Mom: After Delivery', href: '#1ok' },
        { value: '2ok', label: 'Hospital Bag Essentials for the Birth Partner', href: '#2ok' },
        { value: '3ok', label: 'Hospital Bag for Your Baby', href: '#3ok' },
        { value: 'faq', label: 'Frequently Asked Questions', href: '#faq' }
    ];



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



    const shortVivid = `Just like with “pregnancy brain,” experts are not 100 percent certain what could be behind
                            any weird or vivid “pregnancy dreams” you might have. Here, however, are some common
                            hypotheses as to why these strange dreams might occur:`

    const checkDetails01 = `<ul class="list">
                            <li>Hospital paperwork, ID, and insurance card
<br/>
<br/>
Have copies of your medical records handy, so that your doctors can easily review your medical history. Hospitals require your ID, any medical cards, and insurance documents up front, so make sure you have a copy of these readily available.
                            </li>
                       
                            <li>Birth plan
<br/>
<br/>
You might have discussed your birth plan with your medical team, but having a few copies printed and available for doctors and nurses means that everyone can refer to it in case last-minute questions arise.
                            </li>
                        </ul>`
    const getInfo = (id) => {

        let navLinks=document.querySelectorAll('.scroll-list li a');
        for(let j=0;j<=navLinks.length;j++)
        {
            if(j===id){
                navLinks[j]?.classList?.add('active')
            }
            else navLinks[j]?.classList?.remove('active')
        }




    }


    function handleChange(selectedOption) {

        // Handle selection change here
        // Get the href value of the selected option
        const href = selectedOption?.href;

        // Use the scrollIntoView() method to scroll to the selected section
        window.location.hash = href;
        const section = document.querySelector(selectedOption?.href);
        if (section) {
            const theId = section.offsetTop ;
            window.scrollTo({
                top: theId,
                behavior: 'smooth'
            });
        }
    }


    return (

        <StyledComponent className={'details pt-160 pb-160'}>
            <NextSeo
                title={`Pregnancy Tools - Hospital Bag Checklist | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            {getPost?.loading && <Loader/>}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>

            <Container>
                <Row>
                    <Col md={3} className={'stikcy-position-mobile'}>
                        <div className="details__left">
                            <div className="details__left__content-table__mobile">

                                <Select
                                    options={options}
                                    // defaultValue={options?.[0]?.label}
                                    onChange={handleChange}
                                    placeholder="Table of Content"
                                    styles={{
                                        option: (provided, state) => ({
                                            ...provided,
                                            backgroundColor: state.isSelected ? '#18AEAE' : 'white',
                                            color: state.isSelected ? 'white' : 'black',
                                            '&:hover': {
                                                backgroundColor:  "transparent",
                                                color: state.isSelected ? 'white' : 'black',
                                            },
                                        }),
                                        menu: (provided, state) => ({
                                            ...provided,
                                            zIndex: 999999,

                                        }),
                                        singleValue: (provided) => ({
                                            ...provided,
                                            color: '#FFFFFF',
                                        }),
                                        dropdownIndicator: (provided) => ({
                                            ...provided,
                                            color: '#FFFFFF',
                                        }),
                                    }}
                                />

                            </div>
                            <div className="details__left__share">
                                <p>Share</p>
                                <div className="details__left__share__icon" ref={shareButtonClickM}>
                                    <div className="social-lists" ref={shareButtonContentM}>
                                        <FacebookShareButton url={shareUrl}><FacebookIcon size={32}
                                                                                          round={true}/></FacebookShareButton>
                                        <LinkedinShareButton url={shareUrl}><LinkedinIcon size={32}
                                                                                          round={true}/></LinkedinShareButton>
                                        <TwitterShareButton url={shareUrl}><TwitterIcon size={32}
                                                                                        round={true}/></TwitterShareButton>
                                        <EmailShareButton url={shareUrl}><EmailIcon size={32}
                                                                                    round={true}></EmailIcon></EmailShareButton>
                                    </div>

                                </div>
                            </div>


                            <div className="details__left__content-table">
                                <p>Table of Content:</p>

                                <ul className={'scroll-list'}>
                                   {lists?.list && lists?.list.length > 0 &&
                                        lists?.list.map((element,index) => (

                                        <li><Link legacyBehavior smooth={true} onClick={()=>getInfo(index)} offset={-80} spy={true} activeClass="active" to={index+'ok'} duration={250} >{element?.title}</Link></li>

                                        ))}
                                    <li><Link legacyBehavior smooth={true} onClick={()=>getInfo(3)} offset={-50} spy={true} activeClass="active" to={'faq'} duration={250} >Frequently Asked Questions</Link></li>

                                </ul>
                            </div>

                        </div>
                    </Col>
                    <Col md={9}>
                        <div className="details__right">
                            <Title text={'Hospital Bag Checklist'} fontWeight={'700'} color={'#32355D'}
                                   fontSize={'40px'} margin={'0 0 50px 0'}/>

                            <ChecklistForParents
                                title={banner?.banner_title}
                                image={banner?.banner_image}
                            />

                            {lists?.list && lists?.list.length > 0 &&
                                lists?.list.map((element,index) => (
                                    <Lists id={index+'ok'} description={element?.subtitle}
                                           title={element?.title}/>
                                ))}

                            <Faq title={'Frequently Asked Questions'} data={faq} />




                        </div>

                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  background-color: #FBF9F3;

  .details__left {
    position: sticky;
    top: 80px;
    &__share {
      .social-lists {
        button {
          margin-right: 15px;
          position: relative;

          svg {
            position: relative;
            z-index: 2;

            circle {
              fill: #18aeae;
              transition: 0.7s all ease;


            }

            path {
              fill: #ffffff;
              transition: 0.7s all ease;
              transition-delay: 0.2s;
            }
          }

          &:last-child {
            margin: 0;
          }


          &:after {
            content: '';
            position: absolute;
            height: 0;
            width: 0;
            left: 0;
            right: 0;
            top: 0;
            bottom: 0;
            background: #ff6f96;
            margin: auto;
            transition: all .5s ease;
            border-radius: 19px;
          }

          &:hover {
            &:after {
              height: 100%;
              width: 100%;
            }

            svg {
              position: relative;
              z-index: 2;

              circle {
                //r:0px;
                fill: transparent;
              }

              path {
                fill: #ffffff;
              }
            }
          }
        }
      }
      &__icon {
        margin: 10px 0 40px 0;

        p {
          font-size: 12px;
          line-height: 20px;
          color: #32355D;
          font-weight: 500;
        }

        ul {
          display: flex;

          li {
            cursor: pointer;
            margin-right: 20px;
          }
        }
      }
    }


    &__content-table {
      border: 1px solid #1D498C;
      border-radius: 25px;
      padding: 20px;

      p {
        font-size: 12px;
        line-height: 20px;
        color: #32355D;
        font-weight: 500;
        margin-bottom: 10px;
      }

      ul {

        li {
          cursor: pointer;
          margin-bottom: 10px;
          font-size: 12px;
          line-height: 20px;
          color: #32355D;
          font-weight: 700;
          &.active{
            a{
              color: #18AEAE;

            }
          }
          a{
            &.active{
              color: #18AEAE;
            }
          }
          &:hover {
            color: #18AEAE;
          }
        }
      }


    }
  }

  .details__left__content-table__mobile{
    display: none;
  }

  .css-1wa3eu0-placeholder{
    color: white !important;
    font-size: 10px;
    font-weight: 600 !important;
    font-family: 'Noto Sans';
  }
  @media (max-width: 767px) {
    .details__right{
      padding-top: 40px;
    }
    .stikcy-position-mobile{
      position: sticky;
      top: 60px;
      z-index: 99;
      background: #fbf9f3;
      .details__left__share__icon {
        margin-bottom: 10px !important;

        .social-lists {

          button{
            margin-bottom: 0 !important;
          }
        }
      }
    }
    .col-md-3{
      padding: 0;
    }
    .details__left {
      margin: 0 0 0px 0;
      margin-bottom: 0px;
      position: relative !important;
      top: unset !important;

      &__share {
        //position: fixed;
        //right: 15px;
        //z-index: 999;
        //top: 50%;
        //transform: translateY(-50%);
        display: flex;
        align-items: baseline;
        width: auto;
        justify-content: space-between;
        padding: 0 15px;

        &__icon {
          ul {
            //display: flex;
            //flex-direction: column;

            li {
              margin-bottom: 20px;

              &:last-child {
                margin-bottom: 0px;
              }
            }
          }

          .social-lists {
            //display: flex;
            //flex-direction: column;

            svg{
              margin-left: 20px;
            }

            button {
              margin-bottom: 20px;
              margin-right: 0 !important;

              &:last-child {
                margin-bottom: 0px;
              }
            }
          }
        }
      }

      &__content-table {
        border: none;
        padding: unset;
        display: none;
      }


    }
    .details__left__content-table__mobile{
      display: block;
    }

    .css-yk16xz-control{
      background-color: #18AEAE;
    }

  }

  //@media (max-width: 767px) {
  //  .details__left {
  //    margin: 0 0 80px 0;
  //    position: relative !important;
  //    top: unset !important;
  //    &__share {
  //   
  //      z-index: 999;
  //
  //      &__icon {
  //        ul {
  //          display: flex;
  //          flex-direction: column;
  //
  //          li {
  //            margin-bottom: 20px;
  //
  //            &:last-child {
  //              margin-bottom: 0px;
  //            }
  //          }
  //        }
  //      }
  //    }
  //
  //    &__content-table {
  //      border: none;
  //      padding: unset;
  //    }
  //
  //  }
  //
  //}
`;


export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {

            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.HOSPITAL_BAG
                await store.dispatch(fetchHospitalBag([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "hospital",
                },
            };
        }
);

export default MyComponent;
