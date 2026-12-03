import {useSelector} from "react-redux";
import Post from "../components/home/Post";
import {ApiServices} from "./api/network/ApiServices";
import {fetchHome} from "./api/redux/home";
import {wrapper} from "./api/store";
import {NextSeo} from "next-seo";
import Banner from "../components/home/Banner";
import {useEffect, useState} from "react";
import NewsTicker from "../components/home/NewsTicker";
import AboutSection from "../components/AboutSection";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
// import Testimonial from "../components/home/Testimonial";

import ProductSlider from "../components/ProductSlider";
import Believe from "../components/Believe";
import ParentingTool from "../components/home/ParentingTool";
import ParentStories from "../components/home/ParentStories";
import Moments from "../components/Moments";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";
import {PageAnimationChildLogoHide} from "../components/PageAnimationChildLogoHide";
import {Loader} from "../components/Loader";
import Testimonial from "../components/Testimonial";
import styled from "styled-components";
const Home = () => {

    const getPost = useSelector((state) => state.homeReducer);
    const banner = getPost && getPost?.posts?.[0]?.slider;
    const ticker = getPost && getPost?.posts?.[0]?.ticker;
    const about = getPost && getPost?.posts?.[0]?.about_section;
    const testimonial = getPost && getPost?.posts?.[0]?.home_testimonial;
    const product = getPost && getPost?.posts?.[0]?.product;
    const shop = getPost && getPost?.posts?.[0]?.shop_now;
    const parenting_tools = getPost && getPost?.posts?.[0]?.parenting_tools;
    const parenting_stories = getPost && getPost?.posts?.[0]?.parenting_stories;




    // animation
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
            let boxFast = document.querySelectorAll('.boxFast');
            boxFast.forEach((el, index) => {
                gsap.fromTo(el, {
                    y: 180,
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
                    ease: "power2",
                    duration: 1,
                    scrollTrigger: {
                        id: `${index + 1}`,
                        trigger: el,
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
                title={`Avonee Pants`}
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

            <Banner data={banner} />
            <NewsTicker data={ticker}/>
            <AboutSection data={about}/>
            <ProductSlider data={product}/>
            <Moments writetous text={ `শিশুর সাথের আপনার অমূল্য স্মৃতিটি আমরা জানতে আগ্রহী`} btnText={'আমাদের লিখুন'}/>

            <Believe data={shop} img={shop?.image} des={shop?.subtitle} title={shop?.title}/>
            <ParentingTool padding={'pb-160'} data={parenting_tools}/>
            <ParentStories link={'parent-stories'} data={parenting_stories}/>
            <Testimonial data={testimonial} />
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  @media(max-width: 767px){
    .believe{
      padding-top: 600px;
    }
  }
  @media(max-width: 450px){
    .believe{
      padding-top: 500px;
    }
  } 
  @media(max-width: 370px){
    .believe{
      padding-top: 400px;
    }
  }
`


Home.getInitialProps = wrapper.getInitialPageProps((store) => async () => {
    let api_services = ApiServices.HOME;
    await store.dispatch(fetchHome([api_services]));
});

export default Home;
