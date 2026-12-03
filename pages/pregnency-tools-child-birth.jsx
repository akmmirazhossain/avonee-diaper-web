import React, {useEffect} from 'react';
import styled from "styled-components";
import {Container, Row, Col} from "react-bootstrap";
import Link from 'next/link'
import {NextSeo} from "next-seo";
import InnerBanner from "../components/InnerBanner";
import BirthingClasses from "../components/childbirth/BirthingClasses";
import VideoSection from "../components/childbirth/VideoSection";
import Experts from "../components/childbirth/Experts";
import Testimonial from "../components/Testimonial";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "./api/network/ApiServices";
import {fetchData} from "./api/redux/about";
import {fetchChildbirthData} from "./api/redux/childbirth";
import {wrapper} from "./api/store";
import {Loader} from "../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";

const MyComponent = (props) => {

    const dispatch = useDispatch()
    const getPost = useSelector(state => state.childBirthReducer)
    const router = useRouter();


    const banner = getPost?.posts?.[0]?.banner;
    const aboutData = getPost?.posts?.[0]?.about_section;
    const video = getPost?.posts?.[0]?.video_section;
    const expert = getPost?.posts?.[0]?.expert_section;
    const testimonial = getPost?.posts?.[0]?.testimonial;


    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.CHILD_BIRTH
            dispatch(fetchChildbirthData([api_services]))
        }
    }, [props.isServer, router])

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



    return (
        <StyledComponent>
            <NextSeo
                title={`Pregnancy Tools - Childbirth Education Classes | Avonee Pants`}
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
            <InnerBanner title={banner?.subtitle}
                         text={banner?.title}
                         img={banner?.image}/>
            <BirthingClasses
                sub={aboutData?.subtitle}
                title={aboutData?.title}
                data={aboutData}
                description={aboutData?.description}
                bg={'#FBF9F3'} />

            <VideoSection sub={video?.subtitle} title={video?.title} data={video}  />
            <Experts des={expert?.description} title={expert?.title} sub={expert?.subtitle} data={expert} />
            <Testimonial title={testimonial?.title} sub={testimonial?.subtitle} data={testimonial} />
        </StyledComponent>
    );
};

const StyledComponent = styled.section`

`;
export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {

            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.CHILD_BIRTH
                await store.dispatch(fetchChildbirthData([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "Childbirth",
                },
            };
        }
);
export default MyComponent;
