import React, {useEffect, useState} from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "../Img";
import {Col, Container, Row} from "react-bootstrap";
import Title from "../Title";
import SubTitle from "../SubTitle";
import Link from "next/link";
import ReactHtmlParser from "react-html-parser";


const ProductBoxListIicon = ({data, info,map}) => {
    const [offset, setOffset] = useState(90)

    const getData = data;
    const getInfo = info;


    useEffect(() => {
        setOffset(document.querySelector(' .container').offsetLeft)

        window.addEventListener('load', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
        window.addEventListener('resize', function () {
            setOffset(document.querySelector(' .container').offsetLeft)

        })
    }, [])
    return (
        <StyledComponent offset={offset} className={`about pt-160 `}>

            <Container>
                <Row>
                    <Col md={12} className={''}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={getData?.subtitle ? getData?.subtitle : 'HR Philosophy'}/>

                        <Title color={'#32355D'}
                               text={getData?.title ? getData?.title : 'We understand that parents want the best for their little ones, which is why we\'ve made it our mission to deliver the ultimate in comfort, protection, and peace of mind.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col md={6} className={'pl-0 about-left position-relative'}>
                        <div className="reveal">
                            <div className="image-wrapper">
                                <Img src={getData?.image ? getData?.image : 'images/contact/contact.jpg'}/>
                            </div>
                        </div>

                    </Col>
                    <Col md={6} className={'about-right'}>
                        <div className="content">

                            {
                                ReactHtmlParser(getData?.description)
                            }
                            <div className="address">

                                {
                                    getInfo?.location
                                        ?
                                        <div className="item">
                                            <p>ভিসিট করুন</p>
                                            <p><Link legacyBehavior href={map?.map_url ? map?.map_url : 'htpps://map.google.com'}><a target={'_blank'}>
                                                {
                                                    ReactHtmlParser(getInfo?.location)
                                                }
                                            </a></Link></p>
                                        </div>
                                        : ''
                                }


                                {
                                    getInfo?.phone ?
                                        <div className="item">
                                            <p>যোগাযোগ</p>
                                            <p><Link legacyBehavior href={`tel:${getInfo?.phone ? getInfo?.phone : ''}`}><a
                                                target={'_blank'}>
                                                {getInfo?.phone ? getInfo?.phone : ''}
                                            </a></Link></p>
                                        </div>

                                        : ''
                                }

                                {
                                    getInfo?.email ?
                                        <div className="item">
                                            <p>ই-মেইল</p>
                                            <p><Link legacyBehavior href={`mailto:${getInfo?.email ? getInfo?.email : ''}`}><a
                                                target={'_blank'}>

                                                {getInfo?.email ? getInfo?.email : ''}
                                            </a></Link></p>
                                        </div>

                                        : ''
                                }

                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  .reveal {
    height: 100%;
  }
  .address{
    width: 40%;
    .item{
      margin-bottom: 20px;
      &:last-child{
        margin-bottom: 0;
      }
      p{
        font-size: 12px;
        line-height: 20px;
        font-weight: 500;
        color: #32355D;
        margin: 0;
        a{
          font-family: 'Baloo Chettan 2';
          color:#18AEAE;
          font-size: 16px;
          line-height: 20px;
          font-weight: bold;
          &:hover{
            color: #FF6F96 !important;
          }
        }
      }
    }
  }
  .about-right{
    padding-right:  ${props => props.offset ? props.offset+15+'px' : '65px' };
  }
  .image-wrapper {
    padding-top: calc(600 / 768 * 100%);
    position: relative;
    height: 100%;

    .global-image {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }

  .about-left{
    padding-right: 55px;

    position: relative;
    .fixed-icon{
      position: absolute;
      right: 15px;
      bottom: -70px;
      z-index: 1;
    }
  }

  .content{
    p{
      margin-bottom: 40px;
      font-size: 20px;
      font-weight: 600;
      line-height: 28px;
      color: #32355D;
      &:last-child{
        margin-bottom: 0;
      }
      span{
        font-weight: 500;
        font-size: 16px;
        line-height:24px;
        color: #32355D;
      }
    }
  }

  @media(max-width: 992px){

    .col-md-7 , .col-md-5{
      max-width: 100%;
      flex: 0 0 100%;
    }
    .list-icon{
      left: 0;
      margin-top: 40px;
    }
  }
  @media(max-width: 767px){
    .pl-0{
      padding-left: 15px !important;
      padding-right: 15px !important;
    }
    .about-right{
      padding-right:  15px !important;
    }
    .image-wrapper {
      padding-top: calc(600 / 768 * 100%);
      position: relative;
      height: 100%;

      .global-image {
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
      }
    }
    .fixed-icon{
      right: 5px !important;
      bottom: -20px !important;
      svg{
        height: 115px;
        width: 100px;
      }
    }
    .content{
      margin-top: 30px;
      p{
        margin-bottom: 20px;
        font-size: 16px;
        font-weight: 500;
        line-height: 20px;
        span{
          font-size: 14px;
          line-height: 18px;
        }
      }
    }
  }
`;

export default ProductBoxListIicon;
