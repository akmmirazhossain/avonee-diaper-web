import React, {useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import Title from "./../Title";
import Button from "./../Button";
import PopupSizeGuide from "./../products/PopupSizeGuide";
import PopupSizeCalculator from "./../products/PopupSizeCalculator";
import PopupWriteToUs from "./../PopupWriteToUs";

const MyComponent = ({getPostpop,
                         margin,
                         writetous,
                         sizecalculator,
                         link,
                         sizeguide,
                         img,
                         color,
                         borderColor,
                         textColor,
                         text,
                         btnText,
                         marginBottom,
                         marginBottomMedia,
                         mobileMarginTop
                     }) => {




    const [show, setShow] = useState(false);
    const handleClose = () => {
        setShow(false);
        // setShow_s(true);
    }

    const handleShow = () => setShow(true);
    const [show_s, setShow_s] = useState(false);
    const handleClose_s = () => setShow_s(false);
    const handleShow_s = () => setShow_s(true);
    const diaperSize = getPostpop?.posts?.[0]?.diaper_size;
    const diaperCalc = getPostpop?.posts?.[0]?.diaper_calc;
    const diaperFilter = getPostpop?.posts?.[0]?.filter;
    const diaperList = getPostpop?.posts?.[0]?.list;

    const handleCalcOpen = () => {
        setShow(false);
        setShow_s(true);
    }


    return (
        <StyledComponent color={color} img={img} marginBottom={marginBottom} marginBottomMedia={marginBottomMedia}
                         mobileMarginTop={mobileMarginTop} className={`moments ${margin ? margin : ''}`}>
            <div className={'fixed-bg'}>
                <img src="images/static/svgexport-1.svg" alt=""/>
            </div>
            <div className={'fixed-bg-bottom'}>
                <img src="images/static/svgexport-1.svg" alt=""/>
            </div>
            <Container>
                <Row>
                    <Col md={8}>
                        <Title color={'#FFFFFF'} text={text ? text : 'Share your precious <br/> moments with us'}
                               margin={'0px 0 0px 0'}
                               fontSize={'50px'} fontWeight={'bold'} lineHeight={'75px'}/>
                    </Col>
                    <Col md={4} className={'text-right'}>
                        <div className={'modal_click'} onClick={handleShow}>
                            <Button width={'auto'} src={`${link ? link : 'javascript:void(0)'}`} margin={'40px 0 0'}
                                    text={btnText ? btnText : 'Write to Us'}
                                    hoverBackground={'#004195'} borderColor={borderColor ? borderColor : '#FF6F96'}
                                    color={textColor ? textColor : '#FF6F96'} background={'#FFFFFF'} fontSize={'20'}
                                    lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'}/>
                        </div>
                    </Col>
                </Row>
            </Container>
            {
                sizeguide ?
                    <PopupSizeGuide show={show} handleClose={handleClose} handleCalcOpen={handleCalcOpen} data={diaperSize}/>


                : ''
            }

            <PopupSizeCalculator show={show_s} handleClose={handleClose_s} data={diaperCalc}
                                 weightFilter={diaperFilter} list={diaperList}
            />

            {
            writetous ?
                <PopupWriteToUs show={show} handleClose={handleClose}/> : ''
        }

        </StyledComponent>
    );
};
const StyledComponent = styled.div`
  background: url(${props => props.img ? props.img : 'images/static/moments.svg'});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-color: ${props => props.color ? props.color : '#FF6F96'};
  padding: 60px 0;
  position: relative;
  margin-bottom: -1px;
  margin-bottom: ${props => props.marginBottom || '-1px'};
  overflow: hidden;

  .row {
    align-items: center;
  }

  .fixed-bg-bottom {
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    right: 0;

    img {
      width: calc(100% + 400px);
      max-width: calc(100% + 400px);
      position: absolute;
      left: 0;
      bottom: 0px;
      right: 0;
      transform: rotate(180deg);
      object-fit: cover;

    }
  }

  .fixed-bg {
    position: absolute;
    left: 0;
    top: 0px;
    width: 100%;
    right: 0;

    &:after {
      height: 2px;
      width: 100%;
      position: absolute;
      left: 0;
      right: 0;
      background-color: #fbf9f3;
      top: -1px;
      content: '';
    }

    img {
      width: calc(100% + 400px);
      max-width: calc(100% + 400px);
      position: absolute;
      left: 0;
      top: 0px;
      right: 0;
      object-fit: cover;
      //@media(max-width: 767px){
      //  object-fit: cover;
      //}
    }
  }

  //responsive
  @media (min-width: 1550px) {
    padding: 80px 0;
  }
  @media (max-width: 767px) {
    padding: 80px 0;
    margin-top: ${props => props.mobileMarginTop || ''};
    .text-right {
      text-align: left !important;
    }

    h2 {
      font-size: 40px;
      line-height: 40px;
    }

  }
  @media (max-width: 767px) {
    margin-bottom: ${props => props.marginBottomMedia || '-1px'};
  }

`;

export default MyComponent;