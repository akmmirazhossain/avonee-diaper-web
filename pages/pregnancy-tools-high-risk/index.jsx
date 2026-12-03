import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import Positioning from "../../components/high-risk-pregnancy/Positioning";
import Nutrition from "../../components/high-risk-pregnancy/Nutrition";
import Category3 from "../../components/high-risk-pregnancy/Category3";
import {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";
import {wrapper} from "../api/store";
import {ApiServices} from "../api/network/ApiServices";
import {fetchHinghRisk} from "../api/redux/high-risk";
import {useRouter} from "next/router";

const Products = (props) => {
    const getPost = useSelector((state) => state.homeReducer);


    const dispatch = useDispatch()
    const getData = useSelector(state => state.highRiskReducer)
    const router = useRouter();

    let positioning=getData?.posts?.list?.filter(element => element?.cate_slug === 'positioning');
    let nutrition=getData?.posts?.list?.filter(element => element?.cate_slug === 'nutrition');
    let category3=getData?.posts?.list?.filter(element => element?.cate_slug === 'category3');

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.HIGH
            dispatch(fetchHinghRisk([api_services]))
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
                title={`Pregnancy Tools - High Risk Pregnancy  | Avonee Pants`}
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
            <InnerBanner img={getData?.posts?.page_data?.[0]?.banner?.image}
                         text={getData?.posts?.page_data?.[0]?.banner?.title}
                         title={getData?.posts?.page_data?.[0]?.banner?.subtitle}

            />
            <Positioning title={getData?.posts?.page_data?.[0]?.risk?.title}
                         sub={getData?.posts?.page_data?.[0]?.risk?.subtitle}
                         data={positioning} />
            <Nutrition title={getData?.posts?.page_data?.[0]?.nutrition?.title}
                       sub={getData?.posts?.page_data?.[0]?.nutrition?.subtitle}
                       data={nutrition} />
            <Category3 title={getData?.posts?.page_data?.[0]?.category3?.title}
                       sub={getData?.posts?.page_data?.[0]?.category3?.subtitle}
                       data={category3}  />
        </>
    );
};


export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.HIGH
                await store.dispatch(fetchHinghRisk([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "high risk",
                },
            };
        }
);
export default Products;
