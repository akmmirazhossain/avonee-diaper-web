import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import PregnancyTools from "../../components/pregnancy/PregnancyTools";
import React, {useEffect} from "react";
import OverviewWithBackground from "../../components/OverviewWithBackground";
import ParentingTool from "../../components/parenting/ParentingTool";
import ParentingWithBackground from "../../components/parenting/ParentingWithBackground";
import RelatedArticleList from "../../components/RelatedArticleList";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {wrapper} from "../api/store";
import {ApiServices} from "../api/network/ApiServices";
import {fetchPosts} from "../api/redux/post";
import {useRouter} from "next/router";
import {fetchData} from "../api/redux/pregnancy";
import {fetchParentingData} from "../api/redux/parenting";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";

const Products = (props) => {

    const dispatch = useDispatch()
    const getPost = useSelector(state => state.parentingReducer);
    const router = useRouter();

    const banner = getPost?.posts?.[0]?.banner;
    const tools = getPost?.posts?.[0]?.parenting_tools;
    const journey = getPost?.posts?.[0]?.parenting_journey;
    const article = getPost?.posts?.[0]?.parenting_article_slider;
    const article_list = getPost?.posts?.[0]?.parenting_article_slider?.list;

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PARENTING
            dispatch(fetchParentingData([api_services]))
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
                title={`Parenting | Avonee Pants`}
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
            <ParentingTool title={tools?.title}
                           subtitle={tools?.subtitle}
                           data ={tools}/>

            <ParentingWithBackground buttonbg sub={journey?.subtitle}
                                     image={journey?.image}
                                     title={journey?.title}
                                     description={journey?.desc}
                                     link={journey?.link}
                                     prent
            />
            <RelatedArticleList parent={'parenting/list'} list={article_list} sub={article?.subtitle} title={article?.title} s shorttext={article?.short_desc}/>

        </>
    );
};


export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PARENTING
                await store.dispatch(fetchParentingData([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "parenting",
                },
            };
        }
);

export default Products;
