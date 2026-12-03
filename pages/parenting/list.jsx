import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Container, Row, Col} from "react-bootstrap";
import Link from 'next/link'
import {NextSeo} from "next-seo";
import InnerBanner from "../../components/InnerBanner";
import ParentingArticleList from "../../components/parenting/ParentingArticleList";
import {fetchParentingList} from "../api/redux/parentinglist";
import {ApiServices} from "../api/network/ApiServices";
import {wrapper} from "../api/store";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";
import {ApiParamKey} from "../api/network/ApiParamKey";
import {fetchSearch} from "../api/redux/search";

const MyComponent = (props) => {
    gsap.registerPlugin(ScrollTrigger);

    const dispatch = useDispatch()
    const getData = useSelector(state => state.parentinglistReducer)
    const router = useRouter();
    const SearchData = useSelector(state => state.searchReducer?.search)

    const banner = getData?.posts?.page_data?.[0]?.banner;
    const list = getData.posts.list;


    const cat = getData?.posts?.cat;
    const [searchInput, setSearchInput] = useState('')



    useEffect(() => {
        const getQuery = router.query.keyword;
        setSearchInput(getQuery)
        if(getQuery){
            list == null;
        }
        let api_services = ApiServices.SEARCHPARENT;
        let param = {
            [ApiParamKey.keyword]: router.query.keyword
        }
        dispatch(fetchSearch([api_services, param]))
    }, [router?.query]);


    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PARENTING_LIST
            let param = {
                [ApiParamKey.cat]: router?.query?.cat,
            }
            dispatch(fetchParentingList([api_services,param]))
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
    return (
        <StyledComponent>
            <NextSeo
                title={`Parenting Article List | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            <InnerBanner img={banner?.image}
                         title={banner?.title}
                         text={banner?.subtitle}
            />
            {getData?.loading && <Loader/>}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>
            <ParentingArticleList cat={cat} search={SearchData} data={list} />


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
                let api_services = ApiServices.PARENTING_LIST
                let param = {
                    [ApiParamKey.cat]: query.cat,
                }
                await store.dispatch(fetchParentingList([api_services, param]))
            }
            return {
                props: {
                    isServer,
                    title: "parenting list",
                },
            };
        }
);

export default MyComponent;
