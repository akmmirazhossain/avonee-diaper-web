import React, {useState} from 'react';
import styled from "styled-components";
import {Img} from "./Img";
import Link from "next/link";
import Button from "./Button";
import PopupSizeCalculator from "./products/PopupSizeCalculator";
import reactHtmlParser from "react-html-parser";

const MyComponent = ({data}) => {

    const getData = data;
    const [show, setShow] = useState(false);
    const handleShow = (item) => {
        setShow(true);
    }
    const handleClose = () => {
        setShow(false)

    };


    return (

        <StyledComponent className={'product-box'}  onClick={(e) => handleShow(e)}>

            <Link legacyBehavior href="javascript:void(0)"><a></a></Link>
            <div className="image-wrapper">
                <Img src={getData?.image ? getData?.image : 'images/products/product1.jpg'}/>
            </div>
            <div className="footer">
                <div className={'fixed-bg'}>
                    <img src="images/static/svgexport-10.svg" alt=""/>
                </div>

                <Button src={'javascript:void(0)'} width={'auto'} margin={'0px 0 0'} text={getData?.size?.[0]?.name ? getData?.size?.[0]?.name : 'L'}
                        hoverBackground={'#004195'} borderColor={'#FF6F96'}
                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                        fontWeight={'bold'} letterSpacing={'0'}/>
                <ul>
                    <li>{reactHtmlParser(getData?.pieces ? getData?.pieces : '')}</li>
                        <li>{reactHtmlParser(getData?.wieght ? getData?.wieght : '')}</li>
                </ul>
            </div>

            <PopupSizeCalculator show={show} handleClose={(e) => handleClose(e)}/>

        </StyledComponent>
    );
};
const StyledComponent = styled.div`
  display: flex;
  flex-direction: column;
  background: #fff;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  overflow: hidden;

  a {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    z-index: 2;
    width: 100%;
    height: 100%;
  }

  &:hover {
    .image-wrapper {
      .global-image {
        transform: scale(1.06);
      }
    }
  }

  .image-wrapper {
    position: relative;
    padding-top: calc(270 / 270 * 100%);
    width: 100%;
    margin-bottom: 20px;

    .global-image {
      transition: 0.7s all ease;
      transform: scale(1.01);
    }
  }

  .footer {
    min-height: 100px;
    background: #18AEAE;
    width: 100%;
    border-bottom-left-radius: 16px;
    border-bottom-right-radius: 16px;
    position: relative;

    .fixed-bg {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      right: 0;

      img {
        width: 100%;
        position: absolute;
        left: 0;
        top: -1px;
        object-fit: cover;
        right: 0;
      }
    }

    .dc-btn {
      position: absolute;
      left: 50%;
      top: -15px;
      transform: translateX(-50%);
      height: 38px;
    }

    ul {
      display: flex;
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      bottom: 20px;

      li {
        background: #FBF9F3;
        border-radius: 21px;
        height: 40px;
        width: 70px;
        font-size: 12px;
        font-weight: 600;
        color: #18AEAE;
        display: flex;
        align-items: center;
        justify-content: center;

        &:first-child {
          margin-right: 20px;
        }
      }
    }
  }
  @media(max-width: 767px){
    .dc-btn{
    }
  }
`;

export default MyComponent;