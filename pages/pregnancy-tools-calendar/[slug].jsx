import React, {useEffect, useRef, useState} from 'react';
import styled from "styled-components";
import {NextSeo} from "next-seo";
import {Col, Container, Row} from "react-bootstrap";
import TextAndImage from "../../components/pregnancy-details/TextAndImage";
import ArticleVideo from "../../components/pregnancy-details/ArticleVideo";
import Quote from "../../components/pregnancy-details/Quote";
import Table from "../../components/pregnancy-details/Table";
import Vivid from "../../components/pregnancy-details/Vivid";
import PhotoSection from "../../components/pregnancy-details/PhotoSection";
import Faq from "../../components/pregnancy-details/Faq";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "../api/network/ApiServices";
import {fetchPregnancyDtails} from "../api/redux/pregnancylist";
import {wrapper} from "../api/store";
import {fetchCalendarListDetails} from "../api/redux/pregnancy-calendar";
import FaqDetails from "../../components/pregnancy-details/FaqDetails";
import {Loader} from "../../components/Loader";
import {motion} from "framer-motion";
import {PageAnimation} from "../../components/PageAnimation";
import {PageAnimationChild} from "../../components/PageAnimationChild";
import {
    EmailIcon,
    EmailShareButton,
    FacebookIcon,
    FacebookShareButton,
    LinkedinIcon,
    LinkedinShareButton,
    TwitterIcon,
    TwitterShareButton
} from "react-share";
import Select from "react-select";
import {Link} from "react-scroll";


const MyComponent = (props) => {

    const dispatch = useDispatch()
    const getData = useSelector(state => state.pregnancyCalendar)
    const router = useRouter();
    const slug=router?.query?.slug;

    const listData = getData?.detail?.[0];

    const textWith = listData?.Text_with_image;
    const checklist = listData?.checklist;
    const video = listData?.video;
    const stopVivid = listData?.Quote;
    const detailtable = listData?.table;
    const gallery = listData?.gallery;
    const faq = listData?.faq;

    // api call
    useEffect(() => {
        if (!props.isServer) {
            let api_services = ApiServices.PREGNANCY_CALERDAR_DETAILS
            dispatch(fetchCalendarListDetails([api_services + `${slug}`]))
        }
    }, [props.isServer, router])

    let [shareUrl, setShareUrl] = useState('')
    let shareButtonClickM = useRef()
    let shareButtonContentM = useRef()


    useEffect(() => {
        setShareUrl(window.location.href)
    }, [shareUrl])

    useEffect(() => {
        shareButtonClickM.current.addEventListener('click', () => {
            shareButtonContentM.current.classList.toggle('open')
        })

        window.addEventListener('click', (e) => {
            if (shareButtonContentM?.current?.classList.contains('open')) {
                if (!e.target.matches('.social-vertical, .social-vertical img')) {
                    shareButtonContentM?.current.classList.remove('open')
                }
            }

        })


    }, [shareButtonContentM])


    //dropdown

    const [contentTitles, setContentTitles] = useState({
        common: '',
        quote: '',
        what: '',
        faq: ''
    });

    useEffect(() => {
        // Update contentTitles state values based on some data
        setContentTitles({
            common: video?.title || '',
            quote: stopVivid?.title || '',
            what: checklist?.title || '',
            faq: faq?.title || ''
        });
    }, [video, stopVivid, checklist, faq]);


    const options = [
        { value: 'common', label: contentTitles.common, href: '#common' },
        { value: 'quote', label: contentTitles.quote, href: '#quote' },
        { value: 'what', label: contentTitles.what, href: '#what' },
        { value: 'faq', label: contentTitles.faq, href: '#faq' }
    ];



    const [selectedOption, setSelectedOption] = useState(null);

    const handleSelect = (option) => {
        setSelectedOption(option);
    };

    function handleChange(selectedOption) {

        // Handle selection change here
        // Get the href value of the selected option
        const href = selectedOption.href;

        // Use the scrollIntoView() method to scroll to the selected section
        window.location.hash = href;
        const section = document.querySelector(selectedOption?.href);
        if (section) {
            const theId = section.offsetTop ;
            window.scrollTo({
                top: theId,
                behavior: 'smooth'
            });
        }
    }


    const handleLinkClick = (e) => {
        e.preventDefault();
        const links = document.querySelectorAll('ul li a');
        links.forEach((link) => {
            link.parentElement.classList.remove('active');
        });
        const href = e.target.getAttribute('href');
        const hashIndex = href.indexOf('#');
        const hash = hashIndex !== -1 ? href.slice(hashIndex) : '';
        const section = document.querySelector(hash);
        if (section) {
            const theId = section.offsetTop ;
            window.scrollTo({
                top: theId,
                behavior: 'smooth'
            });
            e.target.parentElement.classList.add('active');
        }
    };


    const getInfo = (id) => {

        let navLinks=document.querySelectorAll('.scroll-list li a');
        for(let j=0;j<=navLinks.length;j++)
        {
            if(j===id){
                navLinks[j]?.classList?.add('active')
            }
            else navLinks[j]?.classList?.remove('active')
        }




    }

    //TextAndImage description
    return (
        <StyledComponent className={'details pt-160 pb-160'}>
            <NextSeo
                title={`Pregnancy Tools - Pregnancy Calendar Details | Avonee Pants`}
                description={'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
            />
            {/*{getPost?.loading && <Loader/>}*/}
            <motion.div key={`homepage`} className="page-loader" exit="exit" animate="anim"
                        variants={PageAnimation}
                        initial="init">
                <motion.div key={'homepagechild'} variants={PageAnimationChild} className="anim-logo pre-loader__img">
                    <img className={'top'} src="/images/static/logo.svg" alt=""/>
                </motion.div>
            </motion.div>
            <Container>
                <Row>
                    <Col md={3}  className={'stikcy-position-mobile'}>
                        <div className="details__left">

                            <div className="details__left__content-table__mobile">

                                <Select
                                    options={options}
                                    // defaultValue={options?.[0]?.label}
                                    onChange={handleChange}
                                    placeholder="Table of Content"
                                    styles={{
                                        option: (provided, state) => ({
                                            ...provided,
                                            backgroundColor: state.isSelected ? '#18AEAE' : 'white',
                                            color: state.isSelected ? 'white' : 'black',
                                            '&:hover': {
                                                backgroundColor:  "transparent",
                                                color: state.isSelected ? 'white' : 'black',
                                            },
                                        }),
                                        menu: (provided, state) => ({
                                            ...provided,
                                            zIndex: 999999,

                                        }),
                                        singleValue: (provided) => ({
                                            ...provided,
                                            color: '#FFFFFF',
                                        }),
                                        dropdownIndicator: (provided) => ({
                                            ...provided,
                                            color: '#FFFFFF',
                                        }),
                                    }}
                                />

                            </div>

                            <div className="details__left__share" ref={shareButtonClickM}>
                                <p>Share</p>
                                <div className="details__left__share__icon">
                                    <div className="social-lists" ref={shareButtonContentM}>
                                        <FacebookShareButton url={shareUrl}><FacebookIcon size={32}
                                                                                          round={true}/></FacebookShareButton>
                                        <LinkedinShareButton url={shareUrl}><LinkedinIcon size={32}
                                                                                          round={true}/></LinkedinShareButton>
                                        <TwitterShareButton url={shareUrl}><TwitterIcon size={32}
                                                                                        round={true}/></TwitterShareButton>
                                        <EmailShareButton url={shareUrl}><EmailIcon size={32}
                                                                                    round={true}></EmailIcon></EmailShareButton>
                                    </div>
                                </div>
                            </div>


                            <div className="details__left__content-table">
                                <p>Table of Content:</p>

                                <ul className={'scroll-list'}>
                                    <li ><Link legacyBehavior smooth={true} offset={-120} spy={true} onClick={()=>getInfo(0)} activeClass="active"   duration={250}
                                               to={'common'} >{video?.title}</Link></li>
                                    <li><Link legacyBehavior smooth={true} onClick={()=>getInfo(1)} offset={-50} spy={true} activeClass="active" to={'quote'} duration={250} >{stopVivid?.title}</Link></li>
                                    <li><Link legacyBehavior smooth={true} onClick={()=>getInfo(2)} offset={-50} spy={true}  activeClass="active" to={'what'} duration={250} >{checklist?.title}</Link></li>
                                    <li><Link legacyBehavior smooth={true} onClick={()=>getInfo(3)} offset={-50} spy={true} activeClass="active" to={'faq'} duration={250} >{faq?.title}</Link></li>

                                </ul>
                            </div>

                        </div>
                    </Col>
                    <Col md={9}>
                        <div className="details__right">
                            <TextAndImage margin={'0 0 40px'}
                                          title={textWith?.title}
                                          date={textWith?.date}
                                          image={textWith?.image}
                                          description={textWith?.desc}

                            />
                            <div id={'common'}>
                                {
                                    video?.link &&
                                    <div id={'common'}>
                                        <ArticleVideo
                                            title={video?.title}
                                            shortdesc={video?.short_desc}
                                            link={video?.link}
                                            image={video?.image}


                                        />
                                    </div>
                                }
                            </div>

                            <div id={'quote'}>
                                <Quote
                                    title={stopVivid?.title}
                                    uppertext={stopVivid?.upper_text}
                                    quotetext={stopVivid?.Quote}
                                    lowertext={stopVivid?.lower_lext}
                                />
                                {
                                    detailtable?.table &&
                                    <Table table={detailtable?.table}/>

                                }

                                {
                                    !gallery?.big || !gallery?.small01 || gallery?.small02 &&
                                    <PhotoSection
                                        bigone={gallery?.big}
                                        smallone={gallery?.small01}
                                        smalltwo={gallery?.small02}
                                    />
                                }

                            </div>


                            {
                                checklist?.title && checklist?.desc &&
                                <div id="what">
                                    <Vivid margin={'0 0 80px 0'}
                                           title={checklist?.title}
                                           description={checklist?.desc}

                                    />
                                </div>
                            }


                            {
                                faq?.desc &&
                                <div id={'faq'}>
                                    <FaqDetails title={faq?.title} details={faq?.desc}/>

                                </div>
                            }

                        </div>

                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};

const StyledComponent = styled.section`
    background-color: #FBF9F3;

    .details__left {
        position: sticky;
        top: 80px;

        &__share {
            .social-lists {
                button {
                    margin-right: 15px;
                    position: relative;

                    svg {
                        position: relative;
                        z-index: 2;

                        circle {
                            fill: #18aeae;
                            transition: 0.7s all ease;


                        }

                        path {
                            fill: #ffffff;
                            transition: 0.7s all ease;
                            transition-delay: 0.2s;
            }
          }

          &:last-child {
            margin: 0;
          }


          &:after {
            content: '';
            position: absolute;
            height: 0;
            width: 0;
            left: 0;
            right: 0;
            top: 0;
            bottom: 0;
            background: #ff6f96;
            margin: auto;
            transition: all .5s ease;
            border-radius: 19px;
          }

          &:hover {
            &:after {
              height: 100%;
              width: 100%;
            }

            svg {
              position: relative;
              z-index: 2;

              circle {
                //r:0px;
                fill: transparent;
              }

              path {
                fill: #ffffff;
              }
            }
          }
        }
      }
      &__icon {
        margin: 10px 0 40px 0;

        p {
          font-size: 12px;
          line-height: 20px;
          color: #32355D;
          font-weight: 500;
        }

        ul {
          display: flex;

          li {
            cursor: pointer;
            margin-right: 20px;
          }
        }
      }
    }


    &__content-table {
      border: 1px solid #1D498C;
      border-radius: 25px;
      padding: 20px;

      p {
        font-size: 12px;
        line-height: 20px;
        color: #32355D;
        font-weight: 500;
        margin-bottom: 10px;
      }

      ul {

        li {
          cursor: pointer;
          margin-bottom: 10px;
          font-size: 12px;
          line-height: 20px;
          color: #32355D;
          font-weight: 700;
          &.active{
            a{
              color: #18AEAE;

            }
          }
          a{
            &.active{
              color: #18AEAE;
            }
          }
          &:hover {
            color: #18AEAE;
          }
        }
      }


    }
  }

  .details__left__content-table__mobile{
    display: none;
  }

  .css-1wa3eu0-placeholder{
    color: white !important;
    font-size: 10px;
    font-weight: 600 !important;
    font-family: 'Noto Sans';
  }
  @media (max-width: 767px) {
    .details__right{
      padding-top: 40px;
    }
    .stikcy-position-mobile{
      position: sticky;
      top: 60px;
      z-index: 99;
      background: #fbf9f3;
      .details__left__share__icon {
        margin-bottom: 10px !important;

        .social-lists {

          button{
            margin-bottom: 0 !important;
          }
        }
      }
    }
    .col-md-3{
      padding: 0;
    }
    .details__left {
      margin: 0 0 0px 0;
      margin-bottom: 0px;
      position: relative !important;
      top: unset !important;

      &__share {
        //position: fixed;
        //right: 15px;
        //z-index: 999;
        //top: 50%;
        //transform: translateY(-50%);
        display: flex;
        align-items: baseline;
        width: auto;
        justify-content: space-between;
        padding: 0 15px;

        &__icon {
          ul {
            //display: flex;
            //flex-direction: column;

            li {
              margin-bottom: 20px;

              &:last-child {
                margin-bottom: 0px;
              }
            }
          }

          .social-lists {
            //display: flex;
            //flex-direction: column;

            svg{
              margin-left: 20px;
            }

            button {
              margin-bottom: 20px;
              margin-right: 0 !important;

              &:last-child {
                margin-bottom: 0px;
              }
            }
          }
        }
      }

      &__content-table {
        border: none;
        padding: unset;
        display: none;
      }


    }
    .details__left__content-table__mobile{
      display: block;
    }

    .css-yk16xz-control{
      background-color: #18AEAE;
    }

  }

  //@media (max-width: 767px) {
  //  .details__left {
  //    margin: 0 0 80px 0;
  //    position: relative !important;
  //    top: unset !important;
  //    &__share {
  //   
  //      z-index: 999;
  //
  //      &__icon {
  //        ul {
  //          display: flex;
  //          flex-direction: column;
  //
  //          li {
  //            margin-bottom: 20px;
  //
  //            &:last-child {
  //              margin-bottom: 0px;
  //            }
  //          }
  //        }
  //      }
  //    }
  //
  //    &__content-table {
  //      border: none;
  //      padding: unset;
  //    }
  //
  //  }
  //
  //}
`;

export const getServerSideProps = wrapper.getServerSideProps(
    (store) =>
        async ({req,query}) => {
            const isServer = !req.url.startsWith("/_next");

            if (isServer) {
                let api_services = ApiServices.PREGNANCY_CALERDAR_DETAILS
                await store.dispatch(fetchCalendarListDetails([api_services + `${query.slug}`]))
            }
            return {
                props: {
                    isServer,
                    title: "calendarlist",
                },
            };
        }
);


export default MyComponent;
