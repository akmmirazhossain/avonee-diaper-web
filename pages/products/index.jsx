import {useDispatch, useSelector} from "react-redux";
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import ProductBoxListIicon from "../../components/ProductBoxListIicon";
import React, {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import Moments from "../../components/Moments";
import MomentsSecond from "../../components/products/Moments";
import Believe from "../../components/Believe";
import styled from "styled-components";
import ParalaxBox from "../../components/ParalaxBox";
import Testimonial from "../../components/Testimonial";
import StyleSlider from "../../components/StyleSlider";
import {wrapper} from "../api/store";
import {ApiServices} from "../api/network/ApiServices";
import {fetchProducts} from "../api/redux/products";
import {useRouter} from "next/router";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";
import {ApiParamKey} from "../api/network/ApiParamKey";
import {fetchData} from "../api/redux/diapersize";

const Products = (props) => {
    const dispatch = useDispatch()
    const getPost = useSelector(state => state.productReducer)
    const router = useRouter();





    const whyOurProduct = getPost?.posts?.[0]?.why_our_product;
    const iconlist = getPost?.posts?.[0]?.why_our_product?.list;
    const our_product = getPost?.posts?.[0]?.our_product;
    const testimoniallist = getPost?.posts?.[0]?.product_testimonial;




    // api call

    const getPostpop = useSelector(state => state.diaperReducer)

    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PRODUCTS
            let param = {
                [ApiParamKey.size]: router?.query.size,
            }
            dispatch(fetchProducts([api_services,param]))
        }

        if (!props.isServer) {
            let api_services = ApiServices.DIAPER_SIZE
            dispatch(fetchData([api_services]))
        }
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
                title={`Products | Avonee Pants`}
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
            <InnerBanner  title={getPost?.posts?.[0]?.banner_subtitle}
                         text={getPost?.posts?.[0]?.banner_title}
                          img={getPost?.posts?.[0]?.banner_image}/>

            <ProductBoxListIicon image={whyOurProduct?.why_our_product_image}
                                 title={whyOurProduct?.why_our_product_title}
                                 sub={whyOurProduct?.why_our_product_subtitle}
                                 data={iconlist}
                                 padding={'pt-80'}/>
            <StyleSlider data={our_product}   />

            <Moments sizeguide getPostpop={getPostpop}
                     btnText={' ক্লিক করুন'}
                     link={getPost?.posts?.[0]?.size_guide_link}
                     text={getPost?.posts?.[0]?.size_guide_title}
                     img={'images/static/moment-be.svg'}
                     textColor={'#6F5DB1'}
                     borderColor={'#6F5DB1'}
                     color={'#6F5DB1'}/>

            <Believe margin={'mt-160'}
                     title={getPost?.posts?.[0]?.product_shop_now_title}
                     des={getPost?.posts?.[0]?.product_shop_now_short_desc}
                     img={getPost?.posts?.[0]?.product_shop_now_image}
                     link={getPost?.posts?.[0]?.product_shop_now_link}
                     button_text={'শপ দেখুন'}

            />

            <ParalaxBox img={getPost?.posts?.[0]?.text_image_image}
                        title={getPost?.posts?.[0]?.text_image_title}
                        des={getPost?.posts?.[0]?.text_image_short_desc} />


            <Moments sizeguide getPostpop={getPostpop}
                     btnText={' ক্লিক করুন'}
                     link={getPost?.posts?.[0]?.size_guide_link}
                     text={getPost?.posts?.[0]?.size_guide_title}
                     img={'images/static/moment-be.svg'}
                     textColor={'#0E87FF'}
                     borderColor={'#0E87FF'}
                     color={'#0E87FF'} mobileMarginTop={'80px'}/>
            {/*<MomentsSecond  sizecalculator getPostpop={getPostpop}*/}
            {/*         btnText={'ক্লিক করুন' }*/}
            {/*         link={getPost?.posts?.[0]?.size_calculator_link}*/}
            {/*         text={getPost?.posts?.[0]?.size_calculator_title}*/}
            {/*         img={'images/static/moment-be.svg'}*/}
            {/*         textColor={'#0E87FF'}*/}
            {/*         borderColor={'#0E87FF'}*/}
            {/*         color={'#0E87FF'} mobileMarginTop={'80px'} />*/}
            <Testimonial data={testimoniallist}/>
        </StyledComponent>
    );
};


const StyledComponent = styled.section`

  .believe {

  }
  .moments:nth-child(2){
    //margin-top: 100px;
  }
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
`;
export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req, query}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PRODUCTS
                let param = {
                    [ApiParamKey.size]: query.size,
                }
                await store.dispatch(fetchProducts([api_services,param]))
            }
            return {
                props: {
                    isServer,
                    title: "products",
                },
            };
        }
);
export default Products;
