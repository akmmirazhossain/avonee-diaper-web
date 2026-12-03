import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import MonthByMonth from "../../components/baby-development-milestone/MonthByMonth";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {wrapper} from "../api/store";
import {ApiServices} from "../api/network/ApiServices";
import {fetchData} from "../api/redux/pregnancy";
import {useRouter} from "next/router";
import React, {useEffect} from "react";
import childBirthReducer, {fetchChildbirthData} from "../api/redux/childbirth";
import {fetchBabyData, fetchBabyDataDetails} from "../api/redux/babydevelopment";
import StoriesList from "../../components/parenting-stories/StoriesList";
import Moments from "../../components/Moments";
import {fetchStoriesData} from "../api/redux/stories";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";

const Products = (props) => {
    const dispatch = useDispatch()
    const getData = useSelector(state => state.storiesReducer)
    const router = useRouter();


    const banner = getData?.posts?.page_data?.[0]?.banner;
    const pageData = getData?.posts?.page_data?.[0]?.page;
    const list = getData?.posts?.development_list;

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.STORIES
            dispatch(fetchStoriesData([api_services]))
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
        <>
            <NextSeo
                title={`Parent's Stories | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            {getData?.loading && <Loader/>}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>
            <InnerBanner img={banner?.image}
                         title={banner?.title}
                         text={banner?.subtitle}
            />
            <StoriesList data={list} title={pageData?.title} sub={pageData?.subtitle} />
            <Moments writetous
                text={'শিশুর সাথের আপনার অমূল্য স্মৃতিটি আমরা জানতে আগ্রহী'}
                btnText={'আমাদের লিখুন'}
                marginBottom={'160px'}
                marginBottomMedia={'80px'}
            />

        </>
    );
};

export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.STORIES
                await store.dispatch(fetchStoriesData([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "stories",
                },
            };
        }
);




export default Products;
