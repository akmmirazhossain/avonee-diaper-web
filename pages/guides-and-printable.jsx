import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import Link from 'next/link'
import {NextSeo} from "next-seo";
import InnerBanner from "../components/InnerBanner";
import PrintableList from "../components/guides-and-printable/PrintableList";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";

import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "./api/network/ApiServices";
import {fetchHospitalBag} from "./api/redux/hospitalbag";
import {fetchGuide} from "./api/redux/guideprintable";
import {wrapper} from "./api/store";
import {Loader} from "../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../components/PageAnimation";
import {PageAnimationChild} from "../components/PageAnimationChild";
import {ApiParamKey} from "./api/network/ApiParamKey";
import {fetchSearch} from "./api/redux/search";


const MyComponent = (props) => {

    const getData = useSelector(state => state.guidePrintable)
    const SearchData = useSelector(state => state.searchReducer?.search)

    const router = useRouter();
    const dispatch = useDispatch()

    const cat = getData?.posts?.cat;
    const [searchInput, setSearchInput] = useState('')


    const banner = getData?.posts?.page_data?.banner;
    const pageData = getData?.posts?.page_data;

    const list = getData?.posts?.list;


    useEffect(() => {
        const getQuery = router.query.keyword;
        setSearchInput(getQuery)
        if(getQuery){
            list == null;
        }
        let api_services = ApiServices.SEARCHGUIDE;
        let param = {
            [ApiParamKey.keyword]: router.query.keyword
        }
        dispatch(fetchSearch([api_services, param]))
    }, [router?.query]);


// api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.GUIDE_PRINTABLE
            let param = {
                [ApiParamKey.cat]: router?.query.cat,
            }
            dispatch(fetchGuide([api_services,param]))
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

            <PrintableList cat={cat} search={SearchData} data={list} />


        </StyledComponent>
    );
};

const StyledComponent = styled.section`

`;


export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req,query}) => {

            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.GUIDE_PRINTABLE
                let param = {
                    [ApiParamKey.cat]: query.cat,
                }
                await store.dispatch(fetchGuide([api_services,param]))
            }
            return {
                props: {
                    isServer,
                    title: "guide",
                },
            };
        }
);

export default MyComponent;
