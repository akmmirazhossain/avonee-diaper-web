import React, {useEffect,useState} from 'react';
import styled from "styled-components";
import {NextSeo} from "next-seo";
import InnerBanner from "../components/InnerBanner";
import ProductBoxListIicon from "../components/about/ProductBoxListIicon";
import Believe from "../components/Believe";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import MissionVision from "../components/about/MissionVision";
import ProductBoxListIiconReverse from "../components/about/ProductBoxListIiconReverse";
import {useDispatch, useSelector} from "react-redux";
import {ApiServices} from "./api/network/ApiServices";
import {fetchData} from "./api/redux/about";
import {fetchDataSize} from "./api/redux/diapersize";
import {wrapper} from "./api/store";
import {useRouter} from "next/router";
import {Loader} from "../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";
import SliderShowRoom from "../components/SliderShowRoom";
const MyComponent = (props) => {


    const dispatch = useDispatch()
    const getPost = useSelector(state => state.aboutReducer)
    const router = useRouter();

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.ABOUT
            dispatch(fetchData([api_services]))

            let api_services_size = ApiServices.DIAPER_SIZE
            dispatch(fetchDataSize([api_services_size]))
        }
    }, [props.isServer, router])





    const banner = getPost?.posts?.[0]?.banner;
    const aboutData = getPost?.posts?.[0]?.about_section;
    const missionVision = getPost?.posts?.[0]?.mission_vision;
    const values = getPost?.posts?.[0]?.values;
    const unimax = getPost?.posts?.[0]?.about_unimax;
    const believe = getPost?.posts?.[0]?.middle_banner_textarea;
    const gallery = getPost?.posts?.[0]?.gallery;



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


    //
    // useEffect(() => {
    //     if (!props.isServer) {
    //         let api_services = ApiServices.DIAPER_SIZE
    //         dispatch(fetchData([api_services]))
    //     }
    //
    // }, [props.isServer, router])
    const getPostpop = useSelector(state => state.diaperReducer)


    return (
        <StyledComponent>
            <NextSeo
                title={`About Us | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            {getPost?.loading &&  getPostpop?.loading &&<Loader/>}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>
            <InnerBanner title={banner?.subtitle}
                         text={banner?.title}
                         img={banner?.image}/>
            <ProductBoxListIicon sub={aboutData?.subtitle}
                                 title={aboutData?.title}
                                 description={aboutData?.description}
                                 image={aboutData?.image} />
            <MissionVision promisetitle={missionVision?.promise_title}
                           promisesubtitle={missionVision?.promise_subtitle}
                           missionTitle={missionVision?.mission_title}
                           missionSubtitle={missionVision?.mission_subtitle}
                           visionTitle={missionVision?.vision_title}
                           visionSubtitle={missionVision?.vision_subtitle}
                           data={values}
            />
            <ProductBoxListIiconReverse  link={'/contact'} sub={unimax?.subtitle}
                                        title={unimax?.title}
                                        image={unimax?.image}
                                        logo={unimax?.logo}
                                        description={unimax?.description}
                                        button_bg={'#18AEAE'}


            />

            <Believe button_text={'ক্লিক করুন'}
                     button_bg={'#18AEAE'}
                     margin={''}
                     getPostpop={getPostpop}
                     img={believe?.image}
                     title={believe?.title}
                     subtitle={believe?.subtitle}
                     des={believe?.subtitle}
                     popup


            />
            {/*<SliderShowRoom data={gallery}/>*/}
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  .believe{
    .dc-btn a:before{
      //background: #004195;
    }
  }

`;

export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {

            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.ABOUT
                await store.dispatch(fetchData([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "about",
                },
            };
        }
);

export default MyComponent;
