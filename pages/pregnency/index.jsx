import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import PregnancyTools from "../../components/pregnancy/PregnancyTools";
import React, {useEffect} from "react";
import OverviewWithBackground from "../../components/OverviewWithBackground";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import RelatedArticleList from "../../components/RelatedArticleList";

import {useRouter} from "next/router";
import {ApiServices} from "../api/network/ApiServices";
import {fetchProducts} from "../api/redux/products";
import {wrapper} from "../api/store";
import {fetchData} from "../api/redux/pregnancy";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";

const Products = (props) => {

    const dispatch = useDispatch()
    const getPost = useSelector(state => state.pregnancyReducer)
    const router = useRouter();


    const banner = getPost?.posts?.[0]?.banner;
    const tools = getPost?.posts?.[0]?.pregnancy_tools;
    const guiding = getPost?.posts?.[0]?.guiding_pregnant;
    const article = getPost?.posts?.[0]?.pregnancy_article_slider;



    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PREGNANCY
            dispatch(fetchData([api_services]))
        }
    }, [props.isServer, router])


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
                title={`Pregnency | Avonee Pants`}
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

            <PregnancyTools title={tools?.title}
                            subtitle={tools?.subtitle}
                            data ={tools}

            />
            <OverviewWithBackground
                sub={guiding?.subtitle}
                title={guiding?.title}
                image={guiding?.image}
                description={guiding?.desc}
                link={guiding?.link}
                preg
            />
            {/*<RelatedArticleList parent={'pregnency/'} sub={article?.subtitle}*/}
            {/*                    title={article?.title}*/}
            {/*                    shorttext={article?.short_desc}*/}
            {/*                    link={article?.link} list={article?.list}*/}

            {/*/>*/}
        </>
    );
};


export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PREGNANCY
                await store.dispatch(fetchData([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "pregnancy",
                },
            };
        }
);

export default Products;
