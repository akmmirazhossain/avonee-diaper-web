import React from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "./Img";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "./Title";
import ReactHtmlParser from "react-html-parser";

const Popup = ({
                   show,
                   handleClose,
                   no_img,
                   item,
                   title,
                   description,
                   data,
                   subtitle,
                   img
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
                                <Modal.Title>

                                    {
                                        data ?
                                            <h4 className={'m-0'}>Sena Kalyan Sangstha (SKS) started its journey as Post
                                                War Services Reconstruction Fund.</h4>
                                            :
                                            <h4 className={'m-0'}>{subtitle ? subtitle : title}</h4>


                                    }
                                </Modal.Title>
                                <div onClick={handleClose} className="close_button">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="29.698" height="29.698"
                                         viewBox="0 0 29.698 29.698">
                                        <g id="Group_17837" data-name="Group 17837"
                                           transform="translate(-1303.293 -25.793)">
                                            <line id="Line_5" data-name="Line 5" x2="40"
                                                  transform="translate(1304 54.784) rotate(-45)" fill="none"
                                                  stroke="#222" stroke-width="2"/>
                                            <line id="Line_4" data-name="Line 4" x2="40"
                                                  transform="translate(1304 26.5) rotate(45)" fill="none" stroke="#222"
                                                  stroke-width="2"/>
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
                                <Col className="left_col p-0" md={no_img ? 12 : 7}>
                                    <SimpleBar className="custombar" style={{height: '73vh'}}>

                                        <div className="left_col__content">
                                            {
                                                data ?
                                                    <Title
                                                        text={'Sena Kalyan Sangstha (SKS) started its journey as Post War Services Reconstruction Fund.'}
                                                        margin={'0px 0 40px 0'} fontWeight={'500'}/>
                                                    :
                                                    <Title text={title} margin={'0px 0 40px 0'} fontWeight={'500'}/>

                                            }
                                            {
                                                data ?
                                                    <div className="content">
                                                        <p>The organization was formed in 1953 as part of the Fauji
                                                            Foundation. It was then registered as a charitable trust
                                                            under the Charitable Institutions Act, 1890. Between 1960
                                                            and 1970, the Army Welfare Organization set up Fauji Rice
                                                            Mills in Rangpur, Fauji Chatkal in Ghorashal and Fauji
                                                            Flower Mills in Chittagong.</p>
                                                        <p>Sena Kalyan Sangstha (SKS) started its journey as Post War
                                                            Services Reconstruction Fund. It is raised out of funds
                                                            built up during World War- II by the Government contributing
                                                            taka two for each Combatant Soldier per month. The money was
                                                            to be spent on their rehabilitation in civil life when they
                                                            would be demobilized after the War. After the Indo-Pak
                                                            partition it was renamed as Fauji Foundation.</p>
                                                        <p>The then East Pakistan’s share amounted to Tk. 52.22 lac. Out
                                                            of this amount the Government spent Tk. 3.50 lacs on a
                                                            building in Motijheel Commercial Area in Dhaka and sum of
                                                            Tk. 1.50 lacs was given to Headquarters 14 Division for
                                                            spending on the rehabilitation of Ex-servicemen.
                                                        </p>
                                                        <p>
                                                            Instead of keeping the remaining fund in banks and in
                                                            Government Securities it was decided to invest the money in
                                                            industry, which promised higher returns. Fauji Foundation,
                                                            East Pakistan made a modest start in the industrial field in
                                                            mid sixties. In 1967-68 its industrial investment stood at
                                                            Tk. 24.00 lacs and in 1969-70 it grew to Tk. 2.40 crores. In
                                                            1971 Fauji Foundation investment was limited to Fauji
                                                            Chatkal at Ghorashal, Dhaka, Fauji Flour Mill at Chittagong,
                                                            a three storied building on 1.3 bigas of land in Motijheel
                                                            Commercial Area where the present Sena Kalyan Bhaban has
                                                            been constructed and shares in Bangladesh Lamps Limited,
                                                            Bangladesh Electric Industries (Philips) and British
                                                            American Tobacco (Bangladesh) Company Limited.
                                                        </p>
                                                        <p>After the independence of Bangladesh Fauji Foundation emerged
                                                            as Sena Kalyan Sangstha (SKS). It was officially renamed as
                                                            Sena Kalyan Sangstha on 01 July 1972. It is a trust devoted
                                                            to the Welfare of released, retired and discharged personnel
                                                            of Armed Forces and their dependents who are the citizen of
                                                            the People’s Republic of Bangladesh.</p>

                                                    </div>
                                                    :
                                                    ReactHtmlParser(description)

                                            }
                                        </div>
                                    </SimpleBar>
                                </Col>
                                {
                                    (() => {
                                        if (no_img) {

                                        } else {
                                            return (

                                                <Col className={'right_col p-0'} md={{span:4,offset:1}}>
                                                    <div className="image-wrapper">
                                                        <Img src={img ? img : '/images/dynamic/Logo@2x.jpg'} radius={'50px'}/>
                                                    </div>
                                                </Col>
                                            )
                                        }

                                    })()
                                }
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
  h4{
    letter-spacing: 1.5px;
  }

`;


export default Popup;
