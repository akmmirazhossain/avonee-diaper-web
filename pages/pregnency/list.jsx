import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Container, Row, Col} from "react-bootstrap";
import Link from 'next/link'
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import PregnancyArticlesList from "../../components/pregnancy/PregnancyArticlesList";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "../api/network/ApiServices";
import {fetchPregnancy} from "../api/redux/pregnancylist";
import {wrapper} from "../api/store";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";
import {ApiParamKey} from "../api/network/ApiParamKey";
import {fetchSearch} from "../api/redux/search";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
const MyComponent = (props) => {
    gsap.registerPlugin(ScrollTrigger);
    const dispatch = useDispatch()
    const getData = useSelector(state => state.pregnancyListReducer)
    const SearchData = useSelector(state => state.searchReducer?.search)

    const router = useRouter();

    const banner = getData?.posts?.page_data?.[0]?.banner;
    const cat = getData?.posts?.cat;
    const [searchInput, setSearchInput] = useState('')

    const list = getData.posts.list;



    useEffect(() => {
        const getQuery = router.query.keyword;
        setSearchInput(getQuery)
        if(getQuery){
            list == null;
        }
        let api_services = ApiServices.SEARCHPREGNANCY;
        let param = {
            [ApiParamKey.keyword]: router.query.keyword
        }
        dispatch(fetchSearch([api_services, param]))
    }, [router.query]);


    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PREGNANCY_LIST
            let param = {
                [ApiParamKey.cat]: router?.query.cat,
            }
            dispatch(fetchPregnancy([api_services,param]))
        }


        // if(router.query?.cat ){
        //     const theId = document.getElementById('got-to-list')?.offsetTop - 0;
        //     if (typeof theId === "number") {
        //         window.scrollTo({
        //             top: theId,
        //             behavior: "smooth"
        //         });
        //     }
        // }


    }, [router])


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
                let boxThree = cont.querySelector(".boxThree");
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
            let boxThree = gsap.utils.toArray(".boxThree");

            boxThree.forEach((el, index) => {
                gsap.to(el, {
                    y: -100,
                    // yPercent: 30,
                    ease: "none",
                    scrollTrigger: {
                        id: `${index + 1}`,
                        trigger: el,
                        scrub: true

                        // start: 'top center+=100',
                    }
                })
            })


        }
    })


return (
        <StyledComponent>
            <NextSeo
                title={`Pregnency Article List | Avonee Pants`}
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
                         text={banner?.subtitle} />
            <PregnancyArticlesList cat={cat} search={SearchData} data={list} />

        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  @media(max-width: 992px) and (min-width: 768px){
    .min-height{
      .col-md-4{
        max-width: 50%;
        flex: 0 0 50%;
      }
    }
  }
`;

export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req,query}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PREGNANCY_LIST
                let param = {
                    [ApiParamKey.cat]: query.cat,
                }
                await store.dispatch(fetchPregnancy([api_services,param]))
            }
            return {
                props: {
                    isServer,
                    title: "pregnancy list",
                },
            };
        }
);

export default MyComponent;
