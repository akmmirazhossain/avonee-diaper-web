import React, {useEffect} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Row} from "react-bootstrap";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "../Title";
import reactHtmlParser from "react-html-parser";
import Button from "../Button";
import {useDispatch, useSelector} from "react-redux";
import {useRouter} from "next/router";
import {ApiServices} from "../../pages/api/network/ApiServices";
import {fetchData} from "../../pages/api/redux/diapersize";

const Popup = ({
                   show,
                   handleClose,
                   no_img,
                   item,
                   title,
                   description,
                   data,
                   subtitle,
                   img,props,handleCalcOpen,
               }) => {

    const popupData = data;



    return (

        <StyledModal>
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal"
            >
                <Modal.Header closeButton>
                    <Container>
                        <Row>
                            <Col className="header_wrap">
                                <div onClick={handleClose} className="close_button">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50">
                                        <g id="Group_17474" data-name="Group 17474" transform="translate(-1218 -40)">
                                            <g id="Ellipse_604" data-name="Ellipse 604" transform="translate(1218 40)"
                                               fill="none" stroke="#ee2852" stroke-width="2">
                                                <circle cx="25" cy="25" r="24" fill="transparent" stroke={'#ee2852'}/>
                                                <circle id={'hover_circle'} cx="25" cy="25" r="0" fill="#6F5DB1"
                                                        stroke={'#6F5DB1'}/>


                                            </g>
                                            <g id="Group_16760" data-name="Group 16760" transform="translate(4.5 -7.5)">
                                                <line id="Line_3878" data-name="Line 3878" x2="8" y2="8"
                                                      transform="translate(1234.5 68.5)" fill="none" stroke="#ee2852"
                                                      stroke-linecap="round" stroke-width="2"/>
                                                <line id="Line_3879" data-name="Line 3879" x1="8" y2="8"
                                                      transform="translate(1234.5 68.5)" fill="none" stroke="#ee2852"
                                                      stroke-linecap="round" stroke-width="2"/>
                                            </g>
                                        </g>
                                    </svg>


                                </div>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Header>
                <SimpleBar className="main_scroll" style={{height: '100vh'}}>

                    <Modal.Body>
                        <Container>
                            <Row>
                                <Col md={12} className={'p-0'}>
                                    <Title color={'#32355D'}
                                           text={popupData?.title}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'40px'} fontWeight={'bold'} lineHeight={'55px'}/>
                                </Col>
                                <Col className="left_col p-0" md={5}>
                                    <SimpleBar className="custombar" style={{height: '78vh'}}>

                                        <div className="left_col__content">

                                            <div className="content">
                                                {reactHtmlParser(popupData?.desc)}
                                            </div>
                                            <div className="size">
                                                <p>ব্যবহারযোগ্য সাইজ</p>
                                                {reactHtmlParser(popupData?.size_list)}
                                            </div>
                                            <div className="flex desktop button_wrapper" >
                                                <div onClick={handleCalcOpen}>
                                                    <Button width={'auto'} onSubmit={handleCalcOpen} margin={'40px 0 0'} text={'সাইজ ক্যালকুলেটর'}
                                                            hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                            fontWeight={'bold'} letterSpacing={'0'}  />
                                                </div>
                                                <div onClick={handleClose}>
                                                    <Button width={'auto'} src={'shop'} margin={'40px 0 0'} text={'শপ দেখুন'}
                                                            hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                            fontWeight={'bold'} letterSpacing={'0'}
                                                    />
                                                </div>



                                            </div>
                                        </div>
                                    </SimpleBar>
                                </Col>
                                <Col className={'right_col p-0'} md={{span: 6, offset: 1}}>
                                    <div className="right_col__content">
                                        {/*<table>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Diaper Size</td>*/}
                                        {/*        <td>Baby Weight, in KG</td>*/}
                                        {/*    </tr>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Size S</td>*/}
                                        {/*        <td>{reactHtmlParser('< 6 KG')}</td>*/}
                                        {/*    </tr>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Size M</td>*/}
                                        {/*        <td>8-14 KG</td>*/}
                                        {/*    </tr>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Size L</td>*/}
                                        {/*        <td>12-18 KG</td>*/}
                                        {/*    </tr>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Size XL</td>*/}
                                        {/*        <td>{reactHtmlParser('16-28 KG')}</td>*/}
                                        {/*    </tr>*/}
                                        {/*    <tr>*/}
                                        {/*        <td>Size XXL</td>*/}
                                        {/*        <td>{reactHtmlParser('> 22 KG')}</td>*/}
                                        {/*    </tr>*/}
                                        {/*</table>*/}
                                        {reactHtmlParser(popupData?.size_chat)}
                                        <div className="flex mobile button_wrapper" onClick={handleClose}>
                                            <div onClick={handleCalcOpen}>
                                                <Button width={'auto'} onSubmit={handleCalcOpen} margin={'40px 0 0'} text={'সাইজ ক্যালকুলেটর'}
                                                        hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                        fontWeight={'bold'} letterSpacing={'0'}  />
                                            </div>
                                            <div onClick={handleClose}>
                                                <Button width={'auto'} src={'shop'} margin={'40px 0 0'} text={'শপ দেখুন'}
                                                        hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                        color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                        fontWeight={'bold'} letterSpacing={'0'}
                                                />
                                            </div>

                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Container>
                    </Modal.Body>
                </SimpleBar>
            </Modal>
        </StyledModal>

    )
};


const StyledModal = styled.div`

  .modal-dialog {
    margin: 0;
  }

  h4 {
    letter-spacing: 1.5px;
  }



`;


export default Popup;
