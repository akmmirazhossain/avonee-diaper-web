import {Img} from "./Img";
import React, {useEffect, useState} from "react";
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import ReactHtmlParser from "react-html-parser";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/dist/ScrollTrigger";



const InnerBanner = ({title, subtitle, text, img, full, project, sticky,id,setClick,vh}) => {

    // ScrollTrigger.refresh();
    gsap.registerPlugin(ScrollTrigger);


    // offset get
    const [offset, setOffset] = useState(90)
    const [windowWidth, setWindowWidth] = useState(0)
    useEffect(() => {
        setWindowWidth(window.innerWidth)
    }, [windowWidth])


    // get container margin
    useEffect(() => {


        setOffset(document.querySelector(' .container').offsetLeft)

        window.addEventListener('load', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
        window.addEventListener('resize', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })


        // Parallax effect
        // const tl1 = gsap.timeline({
        //     scrollTrigger: {
        //         trigger: "#hero-banner",
        //         start: "top top",
        //         end: "bottom top",
        //         scrub: true,
        //         invalidateOnRefresh: true,
        //     }
        // });
        // gsap.utils.toArray(".InnerBanner__parallax").forEach(layer => {
        //     const depth = layer.dataset.depth;
        //     tl1.to(layer, {
        //         y: (i, el) => -(el.offsetHeight * el.dataset.depth),
        //         ease: "none"
        //     }, 0)
        // });
        // gsap.set(".blur_image img", { filter: "blur(0)" });
        // gsap.to(".blur_image img", {
        //     filter: "blur(3px)",
        //     ease: 'Expo.easeInOut',
        //     duration: 1,
        //     scrollTrigger: {
        //         trigger: "#hero-banner",
        //         start: "top top",
        //         end: "bottom +500",
        //         invalidateOnRefresh: true,
        //         toggleActions: "restart none none reset",
        //
        //     }
        // });


    })

    return (
        <StyledInnerBanner id={`${id ? id : 'InnerBanner'}`} full={full} vh={vh} className={`InnerBanner ${project ? 'project_banner' : ''}`}>
            <div id="hero-banner"
                 className="InnerBanner__parallax">
                <div className="blur_image">
                    <Img src={img} alt=""/>
                    <Container>
                        <Row>
                            <Col md={6}>
                                <div className="flex_box ">
                                    <div className="title">
                                        <h5>{ReactHtmlParser(subtitle)}</h5>
                                        <h1>{ReactHtmlParser(title)}</h1>

                                    </div>

                                </div>

                            </Col>
                            <Col md={6}>
                                <div className=" flex_box">
                                    <div className="text">
                                        <p>{ReactHtmlParser(text)}</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </Container>

                </div>
            </div>



        </StyledInnerBanner>
    );
};

const StyledInnerBanner = styled.section`
  position: relative;


  .blur_image {
    width: 100%;
    height: 100%;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .go-down {
    position: absolute;
    bottom: 60px;
    right: 100px;
    z-index: 99;
    animation: bounce 2s infinite;
    @media (max-width: 767px) {
      display: none;
    }
  }

  @keyframes bounce {
    0% {
      -webkit-transform: translateY(-5px);
      transform: translateY(-5px)
    }
    50% {
      -webkit-transform: translateY(10px);
      transform: translateY(10px)
    }
    100% {
      -webkit-transform: translateY(-5px);
      transform: translateY(-5px)
    }
  }

  &.project_banner {
    .title {
      position: relative;
      z-index: 2;
   
      h1 {
        font-size: 16px !important;
        font-weight: 400 !important;
        line-height: 28px !important;
        font-family: 'Euclid Square' !important;

      }
    }
  }

  .flex_box {
    .title{
      h1{
        color: #FFFFFF;
        font-size: 20px;
        font-weight: bold;
        line-height: 24px;
      }
    }
    .text {
      position: relative;
      z-index: 2;

    
      p {
        font-family: 'Baloo Chettan 2';
        font-size: 40px;
        font-weight: bold;
        line-height: 56px;
        color: #F9F9F9;
      }
    }
  }

  .InnerBanner__parallax {
    padding-top: ${props => props.full ? '80vh' : '80vh'};
    position: relative;
    @media (min-width: 1550px) {
      padding-top: ${props => props.full ? '80vh' : '80vh'};
    }
    @media (max-width: 767px) {
      padding-top: ${props => props.full ? '80vh' : '70vh'} ;
    }

    .container {
      position: absolute;
      margin: 0 auto;
      z-index: 2;
      bottom: 100px;
      left: 0;
      right: 0;


     
    }
  }

  @media(max-width: 767px){
    .contaner{
      bottom: 60px;
    }
    .flex_box {
      .title{
        h1{
          color: #FFFFFF;
          font-size: 16px;
          font-weight: bold;
          line-height: 18px;
          margin-bottom: 5px;
        }
      }
      .text {
        position: relative;
        z-index: 2;


        p {
          font-size: 20px;
          font-weight: bold;
          line-height: 24px;
        }
      }
    }
  }
 
`;

export default InnerBanner;
