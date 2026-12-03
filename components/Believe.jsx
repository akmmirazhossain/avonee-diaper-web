import React, {useState} from 'react';
import styled from "styled-components";
import {Img} from "./Img";
import {Col, Container, Row} from "react-bootstrap";
import Button from "./Button";
import Title from "./Title";
import reactHtmlParser from "react-html-parser";
import PopupSizeGuide from "./products/PopupSizeGuide";
import PopupSizeCalculator from "./products/PopupSizeCalculator";


const Believe = ({getPostpop,data ,img, title, des ,margin , button_bg,link, subtitle, button_text , popup}) => {
    const shop_data = data;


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
        <StyledComponent  className={`believe pt-160 pb-160 ${margin ? margin : ''}`}>
            <div className="desktop">
                <Img src={img ? img : 'images/home/believe.jpg'}/>
            </div>
            <div className="mobile">
                <Img src={'https://bestinbd.com/projects/web/2212AVP/wp-content/uploads/2023/09/Map.jpeg'}/>
            </div>

            <Container>
                <Row>
                    <Col md={6} className={'pr-0'}>
                        <Title
                               text={title ? title : 'We believe that diapers should be both effective and affordable.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                        {/*Fontsize decreased 40px to 30px - Arif*/}

                        <p className={'fade-up'}>{des ? reactHtmlParser(des) : reactHtmlParser('That\'s why we offer unbeatable prices on our top-quality products. Click now to explore our selection and give your baby the best.')}</p>

                        {
                            popup ?
                                <div className={'modal_click'} onClick={handleShow}>
                                    <Button  width={'auto'} src={`${link ? link : 'javascript:void(0)'}`} margin={'40px 0 0'} text={`${button_text ? reactHtmlParser(button_text) : 'শপ দেখুন'}`}
                                            hoverBackground={`${button_bg ? button_bg : '#004195'}`} borderColor={'#FF6F96'}
                                            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                            fontWeight={'bold'} letterSpacing={'0'}/>
                                </div>

                                :
                                <Button width={'auto'} src={`${link ? link : 'shop'}`} margin={'40px 0 0'} text={`${button_text ? reactHtmlParser(button_text) : 'শপ দেখুন'}`}
                                        hoverBackground={`${button_bg ? button_bg : '#004195'}`} borderColor={'#FF6F96'}
                                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                        fontWeight={'bold'} letterSpacing={'0'}/>
                        }


                    </Col>
                </Row>
            </Container>
            <PopupSizeGuide show={show} handleClose={handleClose} handleCalcOpen={handleCalcOpen} data={diaperSize}/>

            <PopupSizeCalculator show={show_s} handleClose={handleClose_s} data={diaperCalc}
                                 weightFilter={diaperFilter} list={diaperList}
            />
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  position: relative;

  .desktop{
    
  }
  .mobile{
    display: none;
  }
  
  p {
    font-size: 20px;
    font-weight: 600;
    color: #221F1F;
    line-height: 28px;

  }

  @media (min-width: 1550px) {
    padding-top: 250px !important;
    padding-bottom: 250px !important;
  }
  @media (max-width: 767px) {

    .pr-0 {
      padding-right: 15px !important;;
    }
    .mobile{
      display: block;
    }
    .desktop{
      display: none;
    }
    position: relative;
    .container{
      position: relative;
      z-index: 99;
    }
    //.global-image {
    //  &:after {
    //    position: absolute;
    //    inset: 0;
    //    background: rgba(0, 0, 0, 0.4);
    //    z-index: 99;
    //    content: '';
    //    width: 100%;
    //    height: 100%;
    //  }
    //}
  }
`;

export default Believe;
