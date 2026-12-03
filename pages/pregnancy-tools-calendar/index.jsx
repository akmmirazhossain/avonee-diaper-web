import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import Week from "../../components/pregnancy-calendar/Week";
import Month from "../../components/pregnancy-calendar/Month";
import Trimester from "../../components/pregnancy-calendar/Trimester";
import {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {useRouter} from "next/router";
import {wrapper} from "../api/store";
import {ApiServices} from "../api/network/ApiServices";
import {fetchPregnancy} from "../api/redux/pregnancylist";
import {fetchCalendarList} from "../api/redux/pregnancy-calendar";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";

const Products = (props) => {

    const dispatch = useDispatch()
    const getData = useSelector(state => state.pregnancyCalendar)
    const router = useRouter();


    let month=getData?.posts?.list?.filter(element => element?.cate_slug === 'month-by-month');
    let week=getData?.posts?.list?.filter(element => element?.cate_slug === 'week-by-week');
    let trimester=getData?.posts?.list?.filter(element => element?.cate_slug === 'trimester-by-trimester');

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PREGNANCY_CALERDAR
            dispatch(fetchCalendarList([api_services]))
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
                title={`Pregnancy Tools - Pregnancy Calendar  | Avonee Pants`}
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
            <InnerBanner img={getData?.posts?.page_data?.[0]?.banner?.image}
                         text={getData?.posts?.page_data?.[0]?.banner?.title}
                         title={getData?.posts?.page_data?.[0]?.banner?.subtitle}

            />
            <Week title={getData?.posts?.page_data?.[0]?.week?.title}
                  sub={getData?.posts?.page_data?.[0]?.week?.subtitle}
                  data={week}
            />
            <Month title={getData?.posts?.page_data?.[0]?.month?.title}
                   sub={getData?.posts?.page_data?.[0]?.month?.subtitle}
                   data={month}  />
            <Trimester title={getData?.posts?.page_data?.[0]?.trimester?.title}
                       sub={getData?.posts?.page_data?.[0]?.trimester?.subtitle}
                       data={trimester} />
        </>
    );
};

export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PREGNANCY_CALERDAR
                await store.dispatch(fetchCalendarList([api_services]))
            }
            return {
                props: {
                    isServer,
                    title: "pregnancy list",
                },
            };
        }
);



export default Products;
