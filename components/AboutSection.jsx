import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import Title from "./Title";
import {hover} from "../styles/globalStyleVars";
import logo from '../public/images/static/logo.svg';
import {BsPlus} from 'react-icons/bs';
import Link from 'next/link';
import {Img} from "./Img";
import {Parallax, useController} from "react-scroll-parallax";
import reactHtmlParser from "react-html-parser";
import Button from "./Button";
import SubTitle from "./SubTitle";
import ReactHtmlParser from "react-html-parser";


const AboutSection = ({padding, link,hoverBox, bg, pb, mission, data, hoverData, missionVision, textSection, Logo}) => {
    const [winWidth, setWinWidth] = useState(true)
    const getData = data;

    // get width
    useEffect(() => {
        if (window.innerWidth > 800) {
            setWinWidth(true)
        } else {
            setWinWidth(false)
        }
        window.addEventListener("resize", () => {
            if (window.innerWidth > 800) {
                setWinWidth(true)
            } else {
                setWinWidth(false)
            }
        });
    }, [])




    // missing vision overflow
    const [overflow, setOverflow] = useState(0)
    useEffect(() => {
        if (document.querySelector('.mission-vision__single')) {
            setOverflow(document.querySelector('.mission-vision__single').clientHeight)
            window.addEventListener('resize', () => {
                if (window.innerWidth > 900) {
                    setOverflow(document.querySelector('.mission-vision__single').clientHeight)
                }
            })
        }

    }, [getData])






    return (
        <StyledAboutSection className={`about-section   ${padding ? padding : 'pt-160 pb-160'}`}>

            <div className="fixed-bg-1 boxFast">
                <svg xmlns="http://www.w3.org/2000/svg" width="126.241" height="126.447" viewBox="0 0 126.241 126.447">
                    <g id="Group_16411" data-name="Group 16411" transform="translate(-12.858)">
                        <path id="Path_7839" data-name="Path 7839" d="M389.639,14.73q6.175,2,12.109,4.6c1.821.8,3.619,1.654,5.435,2.468,1.894.849,3.923,1.619,5.044,3.494,2.71,4.532-2.812,8.222-5.892,10.533a70.9,70.9,0,0,1-10.442,6.426,3.152,3.152,0,0,1-4.559-1.854,207.028,207.028,0,0,1-6.213-22.845,3.15,3.15,0,0,1,2.147-3.781,3.116,3.116,0,0,1,3.781,2.147c2.013,7.628,3.991,15.275,6.269,22.828q-2.281-.926-4.559-1.854a60.546,60.546,0,0,0,8.8-5.206q1.934-1.369,3.738-2.9c.291-.246.583-.49.858-.754.124-.117.648-.729.543-.594-.169.219.262.61-.011.005.064.2.129.408.193.614q.221.279-.158-.118c.173.04-.419-.257-.488-.3-.361-.224-.727-.443-1.091-.659-.729-.437-1.457-.876-2.2-1.282-1.614-.88-3.27-1.694-4.925-2.494-3.135-1.512-6.31-2.958-9.53-4.275a2.245,2.245,0,0,1-1.521-2.678,2.2,2.2,0,0,1,2.678-1.521" transform="translate(-372.188 -13.668)" fill="#ff6f96"/>
                        <path id="Path_7842" data-name="Path 7842" d="M369.746,62.287c7.166,3.448,13.869,7.88,20.85,11.685,2.492,1.357,2.075,4.657,0,6.106-3.33,2.324-6.911,4.348-10.355,6.5-1.73,1.08-3.494,2.091-5.268,3.1s-3.63,1.874-5.388,2.892a3.219,3.219,0,0,1-4.789-2.749c-.268-4.228-.539-8.49-.468-12.728s.282-8.49.5-12.734c.188-3.681,5.845-3.732,5.763,0-.189,8.464.126,17.011.568,25.462l-4.789-2.747c1.708-1.111,3.326-2.377,5.029-3.506s3.4-2.242,5.151-3.3c3.475-2.1,6.9-4.375,10.475-6.293v6.106c-6.612-4.81-13.661-9.1-20.023-14.237a2.241,2.241,0,0,1-.177-2.971,2.3,2.3,0,0,1,2.918-.583" transform="translate(-313.792 25.686)" fill="#ff6f96"/>
                        <path id="Path_7843" data-name="Path 7843" d="M334.925,62.121c9.887,6.41,18.918,14.043,28.162,21.324,2.024,1.594.954,4.546-.743,5.763a72.257,72.257,0,0,1-14.227,7.772,71.72,71.72,0,0,1-7.162,2.561c-2.45.725-5.645,1.931-7.9.158-2.479-1.951-1.668-5.792-1.6-8.546q.1-4.227.229-8.45c.186-5.851.375-11.7.6-17.55.151-3.911,6.1-3.947,6.106,0q0,7.8-.055,15.6c-.016,2.6-.024,5.2-.064,7.8q-.027,1.79-.055,3.576-.014.975-.029,1.951c-.005.324-.009.648-.015.974q.057,1.175-.1.246l-1.224-1.224.333.175q-.861-.235-1.723-.466a8.251,8.251,0,0,0,2.466-.827c1.007-.384,2.018-.76,3.024-1.151,1.973-.772,3.909-1.641,5.841-2.51a114.781,114.781,0,0,0,11.85-6.424l-.743,5.763c-8.175-8.084-17.264-15.136-26.049-22.524-2.2-1.854.67-5.55,3.078-3.989" transform="translate(-225.09 25.827)" fill="#ff6f96"/>
                    </g>
                </svg>

            </div>
            <div className="fixed-bg-2 box">
                <img src="images/static/sun.svg" alt=""/>
            </div>
            <Container>
                <Row className='about-section__title'>
                    <Col>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={ getData?.subtitle}/>
                    </Col>
                </Row>

                <Row className='about-section__content'>
                    <Col sm={5}>
                        <Title color={'#32355D'}
                               text={getData?.title ? getData?.title : 'Dedicated to providing quality care and support for your family.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                        {/*lineeight incrreased fontsize decreased  */}

                        <div className="content">
                            <p className={'fade-up'}>       {
                                ReactHtmlParser(getData?.description ? getData?.description : '')
                            }                     </p>
                        </div>
                        <Button width={'auto'}  src={link ? link : '/about'} margin={'40px 0 0'} text={'ক্লিক করুন'}
                                hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                fontWeight={'bold'} letterSpacing={'0'}/>
                    </Col>

                    <Col sm={{span: 6, offset: 1}}>

                       <div className="row">

                           {
                               getData?.logos && getData?.logos.length >0 &&
                               getData?.logos?.map((e) => {
                                   return(
                                       <Col md={6} className={`fade-up single-item-col`}>
                                           <div className="single-item">
                                               <img src={e?.logo ? e?.logo : '/images/home/1.svg'} alt=""/>
                                               <h6>{e?.title ? e?.title : 'Committed to Care'}</h6>
                                               <p>{e?.subtitle ? e?.subtitle : 'You can trust that your baby stays dry and comfortable, even during the busiest days'}</p>

                                           </div>
                                       </Col>
                                   )
                               })
                           }


                       </div>



                    </Col>
                </Row>
            </Container>
        </StyledAboutSection>
    );
};

const StyledAboutSection = styled.section`
  position: relative;
  z-index: 4;
  background: #ffffff;

  .fixed-bg-2{
    position: absolute;
    bottom: 10%;
    left: 20%;
  }
  .fixed-bg-1{
    position: absolute;
    left: 70px;
    top: 25%;
  }
  
  .single-item-col{
    &:last-child{
      .single-item{
        margin-bottom: 0;
      }
    }
    &:nth-last-child(2){
      .single-item{
        margin-bottom: 0;
      }
    }
  }
  .single-item{
    margin-bottom: 40px;
    img{
      height: 100px;
      width: 100px;
      display: block;
      margin-bottom: 10px;
    }
    h6{
      color:#18AEAE;
      font-size: 20px;
      font-weight: bold;
      font-family: 'Baloo Chettan 2';
      margin-bottom: 10px;
    }
    p{
      font-weight: 500;
      color: #32355D;
    }
  }
  
  .about-section__title {

    h2 {
      font-size: 32px;
      line-height: 36px;

      span {
        color: ${hover};
      }
    }
  }
  .about-section__content {

    .content{
      p{
        color: #32355D;
        font-size: 20px;
        font-weight: 600;
        line-height: 28px;
      }
    }
    p {
      font-size: 16px;
      line-height: 22px;
      margin-bottom: 16px;

      &:nth-last-of-type(1) {
        margin-bottom: 0;
      }
    }

    &__count-down {
      margin-top: 80px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;

      &__single {
        width: calc(50% - 50px);
        border-top: 1px solid #221F1F;
        margin-bottom: 60px;

        h2 {
          font-size: 60px;
          line-height: 60px;
          margin-bottom: 25px;
          margin-top: 32px;
          font-weight: 300;

          span {
            font-weight: 300;
          }
        }

        p {
          font-size: 16px;
          line-height: 22px;
        }
      }
    }
  }
  .about-section__bottom {
    margin-top: -50px;
    //padding-bottom: 50px;

    &__single {
      &__inner {
        position: relative;
        padding-top: calc(350 / 341 * 100%);
        overflow: hidden;
        border-right: 1px solid #FFF;

        &:after {
          content: '';
          background-color: rgba(0, 0, 0, 0.85);
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
          width: 100%;
          transition: .4s ease;
          //mix-blend-mode: multiply;
        }

        a {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0px;
          z-index: 5;
        }

        &__img {
          &:after {
            content: '';
            position: absolute;
            height: 100%;
            width: 100%;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: #006CB7;
            mix-blend-mode: multiply;
            opacity: 0;
            transition: .2s ease;
            transition-delay: .3s;
          }
        }

        p {
          position: absolute;
          left: 30px;
          right: 30px;
          top: 30px;
          color: #ffffff;
          font-size: 16px;
          line-height: 22px;
          transform: translateY(-100%);
          transition: all .5s ease;
          opacity: 0;
        }

        .img-top {
          position: absolute;
          top: 40px;
          left: 30px;
          z-index: 2;
          opacity: 1;
          transition: .3s ease;
          height: 60px;
        }

        .circle {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          height: 50px;
          width: 50px;
          border: 1px solid #fff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          opacity: 1;
          transition: .3s ease;

          svg {
            color: #ffffff;
            font-size: 25px;
            transition: .3s ease;
          }
        }

        h4 {
          position: absolute;
          bottom: 30px;
          left: 30px;
          right: 30px;
          font-size: 32px;
          line-height: 36px;
          color: #ffffff;
          z-index: 2;
        }

      }

      &:hover {
        .about-section__bottom__single__inner {
          &:after {
            height: 0;
          }

          p {
            transform: none;
            opacity: 1;
          }

          &__img:after {
            opacity: 1;
            transition-delay: 0s;
          }

          .img-top {
            transform: translateY(-20px);
            opacity: 0;
          }

          .circle {
            transform: scale(1.9);
            opacity: 0;

            svg {
              transform: rotate(50deg);
            }
          }

        }

      }
    }
  }
  
  //responsive
  @media(max-width: 992px){
    .about-section__content{
      .col-sm-5{
        margin-bottom: 40px;
      }
    }
    .single-item-col{
      max-width: 50%;
      
    }
  }
  @media(max-width: 767px){
    
    .fixed-bg-1{
      opacity: 0.5;
    }
    
    .fixed-bg-2{
      opacity: 0.5;
    }
    
    .about-section__content .content p{
      font-size: 14px;
      font-weight: 500;
      line-height: 18px;
    }
    .single-item{
      margin-bottom: 20px;
    }
    .single-item h6{
      font-size: 18px;
      font-weight: bold;
      line-height: 20px;
    }
    .single-item p{
      font-size: 14px;
      font-weight: 500;
      line-height: 18px;
    }
  }
`;
export default AboutSection;
