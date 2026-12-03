import React, {useEffect, useState} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Row, Form} from "react-bootstrap";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "../Title";
import reactHtmlParser from "react-html-parser";
import Button from "../Button";
import Select, {components} from "react-select";
import {Img} from "../Img";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import {Autoplay, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react";
import {ApiServices} from "../../pages/api/network/ApiServices";
import {ApiParamKey} from "../../pages/api/network/ApiParamKey";
import {fetchPregnancy} from "../../pages/api/redux/pregnancylist";
import {fetchData} from "../../pages/api/redux/diapersize";
import {useDispatch, useSelector} from "react-redux";
import {Loader} from "../Loader";

const Popup = ({
                   show,
                   handleClose,
                   no_img,
                   item,
                   title,
                   description,
                   data,
                   subtitle,
                   img, weightFilter, list

               }) => {

    const popupData = data;
    const [fakeLoader, setFakeLoader] = useState(false);
    const dispatch = useDispatch()

    const option = weightFilter?.weight;
    const sortedData = option?.map(item => {
        const numericValue = parseInt(item.value.split('-')[0]);
        return {...item, numericValue};
    });

// Sort the sortedData array based on the numericValue property
    sortedData?.sort((a, b) => a.numericValue - b.numericValue);

// Display the sorted labels
    sortedData?.forEach(item => {
    });

    const [selected, setSelected] = useState('');
    const [havepacked, setHavepacked] = useState(false);
    const handleSelect = (value) => {
        setSelected(value?.value)


        // window.location.href = `pregnency/list?cat=${e.target.getAttribute('getCat')}`;

    }
    useEffect(() => {
        setFakeLoader(true);
        // Make the API call and update the data
        let api_services = ApiServices.DIAPER_SIZE;
        let param = {
            [ApiParamKey.size]: selected,
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string
        dispatch(fetchData([api_services, param]))
    }, [selected]); // Pass [selected] as the dependency array


    const filterDataNew = useSelector(state => state.diaperReducer)


    let filteredData = selected === '' ? list : filterDataNew?.posts;


    const customStyles = {
        option: (provided, state) => ({
            ...provided,
            borderRadius: 0,
            color: state.isSelected ? '#FFF' : '#221F1F',
            backgroundColor: state.isSelected ? '#FF6F96' : '#FFF',
            margin: 0,
            fontSize: 14,
            cursor: 'pointer',
            paddingLeft: 10,
            paddingRight: 10,
            fontWeight: 400,

        }), menu: (provided, state) => ({
            ...provided,
            color: '#FFF',
            backgroundColor: state.isSelected ? '#191818' : 'rgba(255,255,255,0)',
            margin: 0,
            borderRadius: 5,
            fontSize: 14,
            // width: 200,
        }), menuList: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? '#191818' : '#FFF',
            borderRadius: 0,
            fontWeight: '400',
            color: '#FFF',
            fontSize: 14,
        }),

    };




    const DropdownIndicator = props => {
        return (
            <components.DropdownIndicator {...props}>
                <CaretDownIcon/>
            </components.DropdownIndicator>
        );
    };

    const CaretDownIcon = () => {
        return <svg xmlns="http://www.w3.org/2000/svg" width="12.828" height="7.828" viewBox="0 0 12.828 7.828">
            <g id="Group_16762" data-name="Group 16762" transform="translate(367.914 -39.086) rotate(90)">
                <line id="Line_3874" data-name="Line 3874" x2="5" y2="5" transform="translate(40.5 356.5)" fill="none"
                      stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                <line id="Line_3875" data-name="Line 3875" y1="5" x2="5" transform="translate(40.5 361.5)" fill="none"
                      stroke="#fff" stroke-linecap="round" stroke-width="2"/>
            </g>
        </svg>


            ;
    };
    // navigation
    const prev = () => {
        document.querySelector('.size_calculator .swiper-button-prev').click();
    };

    const next = () => {
        document.querySelector('.size_calculator .swiper-button-next').click();
    };
    const selectedItem = 'NA';
    useEffect(() => {
        setTimeout(() => {
            setFakeLoader(false)
        }, 500)
    }, [fakeLoader])

    return (


        <StyledModal>
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal size_calculator"
            >
                {fakeLoader && <Loader/>}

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
                                           text={data?.title}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'40px'} fontWeight={'bold'} lineHeight={'60px'}/>
                                </Col>


                            </Row>
                            <SimpleBar className="custombar" style={{height: 'auto'}}>
                                <Row>
                                    <Col className="left_col p-0" md={5}>

                                        <div className="left_col__content sizeLeft">

                                            <div className="content">
                                                <p>
                                                    {reactHtmlParser(data?.short_desc)}
                                                </p>

                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicPhone">

                                                        <Select classNamePrefix="filter"
                                                                onChange={handleSelect}
                                                                placeholder='শিশুর ওজন (কেজি)'
                                                                styles={customStyles}
                                                                components={{DropdownIndicator}}
                                                                options={sortedData}/>
                                                    </Form.Group>
                                                </div>

                                                {
                                                    selected &&
                                                    <div className="update_content">
                                                        <div className="single single_item">
                                                            <div className="icon">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="63"
                                                                     height="63" viewBox="0 0 63 63">
                                                                    <g id="Group_16768" data-name="Group 16768"
                                                                       transform="translate(-98 -325)">
                                                                        <circle id="Ellipse_632" data-name="Ellipse 632"
                                                                                cx="31.5" cy="31.5" r="31.5"
                                                                                transform="translate(98 325)"
                                                                                fill="#18aeae"/>
                                                                        <g id="diaper"
                                                                           transform="translate(114.5 297.889)">
                                                                            <g id="Group_16767" data-name="Group 16767"
                                                                               transform="translate(0 48.45)">
                                                                                <g id="Group_16766"
                                                                                   data-name="Group 16766"
                                                                                   transform="translate(0 0)">
                                                                                    <path id="Path_8122"
                                                                                          data-name="Path 8122"
                                                                                          d="M28.406,48.678h-.029a17.824,17.824,0,0,0-4.944.6q-.22.068-.427.145c-1.66-.673-4.151-.975-8.007-.975s-6.347.3-8.007.975c-.138-.051-.28-.1-.427-.145a17.826,17.826,0,0,0-4.944-.6H1.593C0,48.678,0,50.071,0,50.528V62.5s0,.007,0,.01a.625.625,0,0,0,0,.063s0,.009,0,.014a.631.631,0,0,0,.015.075l0,.006a.629.629,0,0,0,.022.063l.009.022c0,.008.007.016.01.024A31.573,31.573,0,0,0,2.5,66.79c1.932,2.678,3.742,4.081,5.385,4.174A13.04,13.04,0,0,0,15,72.772a14.473,14.473,0,0,0,4.146-.517.632.632,0,0,0,.072-.021,13.823,13.823,0,0,0,2.9-1.27c1.642-.093,3.453-1.5,5.385-4.174a31.564,31.564,0,0,0,2.436-4.009c0-.008.007-.016.01-.024l.009-.022a.585.585,0,0,0,.022-.063l0-.006a.616.616,0,0,0,.015-.075s0-.009,0-.014a.605.605,0,0,0,0-.063s0-.007,0-.01V50.528C30,50.071,30,48.678,28.406,48.678ZM1.25,50.528c0-.471.081-.561.081-.561a.524.524,0,0,1,.262-.039H1.61a16.693,16.693,0,0,1,4.587.546q.289.09.549.194l.014.005a3.453,3.453,0,0,1,2.275,2.3c.417,1.556-.18,3.053-1.827,4.577A15.268,15.268,0,0,1,5.59,58.838l-.011.008A45.741,45.741,0,0,1,1.658,61.2l-.408.227v-10.9Zm.2,12.222c.261-.147.531-.3.811-.454,1.046-.582,2.2-1.223,3.3-1.937.179.638.343,1.187.492,1.687a28.142,28.142,0,0,1,1.329,7.558C5.127,68.885,2.587,64.879,1.455,62.751Zm19.884,7.216a13.462,13.462,0,0,1-1.733.818c0-1.127.078-2.384.136-3.121a.625.625,0,1,0-1.246-.1c-.067.841-.164,2.34-.135,3.609a13.913,13.913,0,0,1-3.36.348,11.736,11.736,0,0,1-6.338-1.555,30.294,30.294,0,0,0-1.41-8.276c-.179-.6-.378-1.27-.6-2.08,2.476-1.812,4.365-4.063,3.59-6.958l-.005-.019a30.965,30.965,0,0,1,3.288-.244.625.625,0,1,0-.029-1.25,29.874,29.874,0,0,0-3.781.309,4.464,4.464,0,0,0-1.158-1.212A28.57,28.57,0,0,1,15,49.7a28.576,28.576,0,0,1,6.443.538,4.291,4.291,0,0,0-1.685,2.415c-.776,2.895,1.113,5.146,3.589,6.958-.222.81-.422,1.48-.6,2.08A30.3,30.3,0,0,0,21.338,69.967Zm5.147-3.908c-1.405,1.948-2.75,3.174-3.868,3.542a28.132,28.132,0,0,1,1.328-7.553c.149-.5.312-1.05.492-1.688,1.1.714,2.25,1.355,3.3,1.937.279.155.548.305.808.452A30.941,30.941,0,0,1,26.485,66.058Zm2.265-4.626-.408-.227c-1.278-.711-2.671-1.486-3.911-2.351l-.016-.011a15.284,15.284,0,0,1-1.623-1.288c-1.646-1.523-2.244-3.021-1.827-4.577a3.453,3.453,0,0,1,2.273-2.3l.015-.006q.26-.1.548-.193a16.689,16.689,0,0,1,4.587-.547h.017a.528.528,0,0,1,.262.038s.082.09.082.562v10.9Z"
                                                                                          transform="translate(0 -48.45)"
                                                                                          fill="#fff"/>
                                                                                    <path id="Path_8123"
                                                                                          data-name="Path 8123"
                                                                                          d="M61,116.164a1.875,1.875,0,1,0-1.875-1.875A1.877,1.877,0,0,0,61,116.164Zm0-2.5a.625.625,0,1,1-.625.625A.626.626,0,0,1,61,113.664Z"
                                                                                          transform="translate(-55.66 -108.666)"
                                                                                          fill="#fff"/>
                                                                                    <path id="Path_8124"
                                                                                          data-name="Path 8124"
                                                                                          d="M391.289,112.415a1.875,1.875,0,1,0,1.875,1.875A1.877,1.877,0,0,0,391.289,112.415Zm0,2.5a.625.625,0,1,1,.625-.625A.626.626,0,0,1,391.289,114.915Z"
                                                                                          transform="translate(-366.597 -108.667)"
                                                                                          fill="#fff"/>
                                                                                    <path id="Path_8125"
                                                                                          data-name="Path 8125"
                                                                                          d="M251.572,94.745h-.016a.625.625,0,0,0-.079,1.248h.053a.625.625,0,0,0,.041-1.249Z"
                                                                                          transform="translate(-236.192 -92.031)"
                                                                                          fill="#fff"/>
                                                                                    <path id="Path_8126"
                                                                                          data-name="Path 8126"
                                                                                          d="M319.269,334.206a.625.625,0,0,0-.7.537l-.008.059a.625.625,0,0,0,1.24.157l.007-.052A.625.625,0,0,0,319.269,334.206Z"
                                                                                          transform="translate(-299.889 -317.457)"
                                                                                          fill="#fff"/>
                                                                                </g>
                                                                            </g>
                                                                        </g>
                                                                    </g>
                                                                </svg>
                                                            </div>
                                                            <div className="text">
                                                                <p>আপনার শিশুর ডায়াপার সাইজ:</p>


                                                                <div>

                                                                    {
                                                                        filteredData?.[0]?.trial?.size_cat?.[0]?.name ?
                                                                            <h5>{filteredData?.[0]?.trial?.size_cat?.[0]?.name}</h5>
                                                                            :
                                                                            <h5>N/A</h5>
                                                                    }
                                                                </div>


                                                            </div>

                                                        </div>

                                                        <div className="single single_item">
                                                            <div className="icon">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="63"
                                                                     height="63" viewBox="0 0 63 63">
                                                                    <g id="Group_16774" data-name="Group 16774"
                                                                       transform="translate(-98 -418)">
                                                                        <circle id="Ellipse_632" data-name="Ellipse 632"
                                                                                cx="31.5" cy="31.5" r="31.5"
                                                                                transform="translate(98 418)"
                                                                                fill="#18aeae"/>
                                                                        <path id="baby-bag"
                                                                              d="M27.134,8.628H22.77c-.683-2.743-1.256-5.538-3.612-7.4A5.834,5.834,0,0,0,15.729,0a6.487,6.487,0,0,0-3.5.9A6.966,6.966,0,0,0,9.553,4.037a.439.439,0,0,0,.79.382,6.134,6.134,0,0,1,2.334-2.759A5.6,5.6,0,0,1,15.7.88a4.96,4.96,0,0,1,2.915,1.039c2.17,1.713,2.673,4.372,3.3,6.9a44.4,44.4,0,0,1,.869,4.7c.258,1.649.434,3.263.551,5.051H22.066c-.154-1.866-.432-4.518-.909-7.149a28.337,28.337,0,0,0-1.851-6.56,4.324,4.324,0,0,0-3.868-2.751c-3.05,0-4.509,3.639-5.236,6.963-.848,3.881-1.4,9.5-1.4,9.5H7.544A66.346,66.346,0,0,1,9.4,6.937a.439.439,0,0,0-.85-.218q-.243.946-.456,1.909H3.74A3.28,3.28,0,0,0,.464,11.9v14.82A3.28,3.28,0,0,0,3.74,30H27.134a3.28,3.28,0,0,0,3.276-3.276V11.9a3.28,3.28,0,0,0-3.276-3.276Zm-4.141.953h3.849v.658a2.1,2.1,0,0,1-2.112,2.092H23.494c-.149-.969-.3-1.852-.5-2.75Zm-12.008,0h8.905c.207.911.382,1.829.536,2.75H10.448c.154-.921.329-1.839.536-2.75Zm1.378-4.35a3.54,3.54,0,0,1,3.076-2.247,3.473,3.473,0,0,1,3.071,2.241,20.285,20.285,0,0,1,1.151,3.4H11.214a20.309,20.309,0,0,1,1.148-3.4Zm-2.053,7.977H20.565c.3,2,.5,3.91.621,5.359H9.688c.12-1.44.316-3.354.621-5.359ZM4.032,9.581H7.888q-.279,1.354-.5,2.75H6.143a2.1,2.1,0,0,1-2.112-2.092ZM1.341,26.724V11.9A2.4,2.4,0,0,1,3.154,9.578v.661a2.983,2.983,0,0,0,2.989,2.969H7.25C7,14.934,6.8,16.715,6.665,18.567H5.247a1.894,1.894,0,0,0-1.891,1.895v7.767a1.76,1.76,0,0,0,.241.89,2.4,2.4,0,0,1-2.255-2.394Zm3.786,2.4a.9.9,0,0,1-.894-.894V22.362a2.49,2.49,0,0,0,1.624.6h.377l-.387,1.664c-.523,2.25,3.341,2.25,2.818,0l-.387-1.664h12.5a.439.439,0,0,0,0-.877H5.857a1.626,1.626,0,0,1-1.624-1.623,1.022,1.022,0,0,1,1.021-1.019H25.619a1.022,1.022,0,0,1,1.021,1.02,1.626,1.626,0,0,1-1.624,1.621H23.069a.439.439,0,0,0,0,.877h1.948a2.488,2.488,0,0,0,1.624-.6v5.867a.9.9,0,0,1-.894.894H5.128ZM7.7,25.3a.578.578,0,0,1-1-.471l.4-1.719q.154-.24.309,0l.4,1.719A.552.552,0,0,1,7.7,25.3Zm21.829,1.428a2.4,2.4,0,0,1-2.255,2.394,1.76,1.76,0,0,0,.241-.89V20.465s0,0,0,0,0,0,0,0a1.894,1.894,0,0,0-1.891-1.891H24.213c-.119-1.838-.3-3.493-.563-5.181l-.026-.178H24.73a2.983,2.983,0,0,0,2.989-2.969V9.578A2.4,2.4,0,0,1,29.532,11.9v14.82Z"
                                                                              transform="translate(114.063 434.5)"
                                                                              fill="#fff"/>
                                                                    </g>
                                                                </svg>

                                                            </div>
                                                            <div className="text">
                                                                <p>ট্রায়াল করুন:</p>
                                                                <div>
                                                                    {selectedItem ? (


                                                                        filteredData?.[0]?.trial?.post_title &&
                                                                        <h5>{filteredData?.[0]?.trial?.post_title}</h5>


                                                                    ) : (
                                                                        <h5>Not Available</h5>
                                                                    )}
                                                                </div>


                                                            </div>
                                                        </div>


                                                        {
                                                            filteredData?.[0]?.alternate?.post_title &&
                                                            <div className="single single_item">
                                                                <div className="icon">
                                                                    <svg xmlns="http://www.w3.org/2000/svg" width="63"
                                                                         height="63" viewBox="0 0 63 63">
                                                                        <g id="Group_16773" data-name="Group 16773"
                                                                           transform="translate(-98 -418)">
                                                                            <circle id="Ellipse_632"
                                                                                    data-name="Ellipse 632"
                                                                                    cx="31.5" cy="31.5" r="31.5"
                                                                                    transform="translate(98 418)"
                                                                                    fill="#18aeae"/>
                                                                            <path id="baby-bag"
                                                                                  d="M27.134,8.628H22.77c-.683-2.743-1.256-5.538-3.612-7.4A5.834,5.834,0,0,0,15.729,0a6.487,6.487,0,0,0-3.5.9A6.966,6.966,0,0,0,9.553,4.037a.439.439,0,0,0,.79.382,6.134,6.134,0,0,1,2.334-2.759A5.6,5.6,0,0,1,15.7.88a4.96,4.96,0,0,1,2.915,1.039c2.17,1.713,2.673,4.372,3.3,6.9a44.4,44.4,0,0,1,.869,4.7c.258,1.649.434,3.263.551,5.051H22.066c-.154-1.866-.432-4.518-.909-7.149a28.337,28.337,0,0,0-1.851-6.56,4.324,4.324,0,0,0-3.868-2.751c-3.05,0-4.509,3.639-5.236,6.963-.848,3.881-1.4,9.5-1.4,9.5H7.544A66.346,66.346,0,0,1,9.4,6.937a.439.439,0,0,0-.85-.218q-.243.946-.456,1.909H3.74A3.28,3.28,0,0,0,.464,11.9v14.82A3.28,3.28,0,0,0,3.74,30H27.134a3.28,3.28,0,0,0,3.276-3.276V11.9a3.28,3.28,0,0,0-3.276-3.276Zm-4.141.953h3.849v.658a2.1,2.1,0,0,1-2.112,2.092H23.494c-.149-.969-.3-1.852-.5-2.75Zm-12.008,0h8.905c.207.911.382,1.829.536,2.75H10.448c.154-.921.329-1.839.536-2.75Zm1.378-4.35a3.54,3.54,0,0,1,3.076-2.247,3.473,3.473,0,0,1,3.071,2.241,20.285,20.285,0,0,1,1.151,3.4H11.214a20.309,20.309,0,0,1,1.148-3.4Zm-2.053,7.977H20.565c.3,2,.5,3.91.621,5.359H9.688c.12-1.44.316-3.354.621-5.359ZM4.032,9.581H7.888q-.279,1.354-.5,2.75H6.143a2.1,2.1,0,0,1-2.112-2.092ZM1.341,26.724V11.9A2.4,2.4,0,0,1,3.154,9.578v.661a2.983,2.983,0,0,0,2.989,2.969H7.25C7,14.934,6.8,16.715,6.665,18.567H5.247a1.894,1.894,0,0,0-1.891,1.895v7.767a1.76,1.76,0,0,0,.241.89,2.4,2.4,0,0,1-2.255-2.394Zm3.786,2.4a.9.9,0,0,1-.894-.894V22.362a2.49,2.49,0,0,0,1.624.6h.377l-.387,1.664c-.523,2.25,3.341,2.25,2.818,0l-.387-1.664h12.5a.439.439,0,0,0,0-.877H5.857a1.626,1.626,0,0,1-1.624-1.623,1.022,1.022,0,0,1,1.021-1.019H25.619a1.022,1.022,0,0,1,1.021,1.02,1.626,1.626,0,0,1-1.624,1.621H23.069a.439.439,0,0,0,0,.877h1.948a2.488,2.488,0,0,0,1.624-.6v5.867a.9.9,0,0,1-.894.894H5.128ZM7.7,25.3a.578.578,0,0,1-1-.471l.4-1.719q.154-.24.309,0l.4,1.719A.552.552,0,0,1,7.7,25.3Zm21.829,1.428a2.4,2.4,0,0,1-2.255,2.394,1.76,1.76,0,0,0,.241-.89V20.465s0,0,0,0,0,0,0,0a1.894,1.894,0,0,0-1.891-1.891H24.213c-.119-1.838-.3-3.493-.563-5.181l-.026-.178H24.73a2.983,2.983,0,0,0,2.989-2.969V9.578A2.4,2.4,0,0,1,29.532,11.9v14.82Z"
                                                                                  transform="translate(114.063 434.5)"
                                                                                  fill="#fff"/>
                                                                        </g>
                                                                    </svg>

                                                                </div>
                                                                <div className="text">
                                                                    <p>বিকল্প প্যাক:</p>
                                                                    <div>
                                                                        {
                                                                            filteredData?.[0]?.alternate?.post_title ?
                                                                                <h5>{filteredData?.[0]?.alternate?.post_title}</h5>
                                                                                : <h5>Not Available</h5>

                                                                        }
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        }

                                                    </div>
                                                }


                                                <div className="note desktop">
                                                    <p>* আপনি যদি দুইটি ভিন্ন সাইজের ডায়াপারের সাজেশন পেয়ে থাকেন তাহলে এর
                                                        মানে দাঁড়াবে দুইটি সাইজের ডায়াপার আপনার শিশুর ওজনের ক্ষেত্রে
                                                        প্রযোজ্য। সেক্ষেত্রে, কোন সাইজটি ভালোভাবে ফিট হবে তা জানতে
                                                        ব্যবহার করুন আমাদের ৫ পিসের ডায়াপার ট্রায়াল প্যাক।</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col className={'right_col p-0'} md={{span: 6, offset: 1}}>
                                        <ul className={'navigation mobile'}>
                                            <li onClick={prev}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                     viewBox="0 0 50 50">
                                                    <circle id="Ellipse_604" data-name="Ellipse 604" cx="25" cy="25"
                                                            r="25"
                                                            fill="#18aeae"/>
                                                    <circle id="Ellipse_605" data-name="Ellipse 604" cx="25" cy="25"
                                                            r="0"
                                                            fill="#FF6F96"/>
                                                    <g id="Group_16558" data-name="Group 16558"
                                                       transform="translate(22.5 20)">
                                                        <line id="Line_3874" data-name="Line 3874" x1="5" y2="5"
                                                              fill="none"
                                                              stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                                                        <line id="Line_3875" data-name="Line 3875" x1="5" y1="5"
                                                              transform="translate(0 5)" fill="none" stroke="#fff"
                                                              stroke-linecap="round" stroke-width="2"/>
                                                    </g>
                                                </svg>


                                            </li>
                                            <li onClick={next}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                     viewBox="0 0 50 50">
                                                    <g id="Banner_Nav_-_Right" data-name="Banner Nav - Right"
                                                       transform="translate(-28 -349)">
                                                        <circle id="Ellipse_606" data-name="Ellipse 604" cx="25" cy="25"
                                                                r="25"
                                                                transform="translate(28 349)" fill="#18aeae"/>
                                                        <circle id="Ellipse_607" data-name="Ellipse 604" cx="25" cy="25"
                                                                r="0"
                                                                transform="translate(28 349)" fill="#FF6F96"/>

                                                        <g id="Group_16558" data-name="Group 16558"
                                                           transform="translate(10 12.5)">
                                                            <line id="Line_3874" data-name="Line 3874" x2="5" y2="5"
                                                                  transform="translate(40.5 356.5)" fill="none"
                                                                  stroke="#fff"
                                                                  stroke-linecap="round" stroke-width="2"/>
                                                            <line id="Line_3875" data-name="Line 3875" y1="5" x2="5"
                                                                  transform="translate(40.5 361.5)" fill="none"
                                                                  stroke="#fff"
                                                                  stroke-linecap="round" stroke-width="2"/>
                                                        </g>
                                                    </g>
                                                </svg>


                                            </li>
                                        </ul>
                                        <div className="right_col__content">


                                            {
                                                <Swiper
                                                    modules={[Autoplay, Pagination, Navigation]}
                                                    slidesPerView={1}
                                                    spaceBetween={30}
                                                    loop={true}
                                                    speed={2000}
                                                    grabCursor={true}
                                                    navigation
                                                    className="mySwiper"

                                                >

                                                    {
                                                        filteredData?.[0]?.list && filteredData?.[0]?.list.length > 0 &&
                                                        filteredData?.[0]?.list.map((element, index) => {
                                                            return (
                                                                <SwiperSlide key={index+1}>
                                                                    <div className="image-wrapper size">
                                                                        <Img src={element?.image}/>
                                                                    </div>
                                                                    <div className="footer">
                                                                        <p>ট্রায়াল করুন:</p>
                                                                        <div className="flex">
                                                                            <div className="text">
                                                                                <h3>{element?.post_title}</h3>
                                                                                <p>{element?.pieces}</p>
                                                                            </div>
                                                                            {selected && (
                                                                                <Button
                                                                                    width={'auto'}
                                                                                    src={'/products'}
                                                                                    margin={'0 0 0'}
                                                                                    text={'Shop Now'}
                                                                                    hoverBackground={'#004195'}
                                                                                    borderColor={'#FF6F96'}
                                                                                    color={'#FFFFFF'}
                                                                                    background={'#FF6F96'}
                                                                                    fontSize={'20'}
                                                                                    lineHeight={'20px'}
                                                                                    fontWeight={'bold'}
                                                                                    letterSpacing={'0'}
                                                                                />
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </SwiperSlide>
                                                            );

                                                        })

                                                    }


                                                </Swiper>
                                            }

                                        </div>
                                        <div className="note mobile">
                                            <p>* আপনি যদি দুইটি ভিন্ন সাইজের ডায়পারের সাজেশন পেয়ে থাকেন তাহলে এর মানে
                                                দাঁড়াবে দুইটি সাইজের ডায়পার আপনার শিশুর ওজনের ক্ষেত্রে প্রযোজ্য।
                                                সেক্ষেত্রে, কোন সাইজটি ভালোভাবে ফিট হবে তা জানতে ব্যবহার করুন আমাদের ৫
                                                পিসের ডায়াপার ট্রায়াল প্যাক।</p>
                                        </div>
                                        {
                                            filteredData?.[0]?.list && filteredData?.[0]?.list.length > 0 &&
                                            <ul className={'navigation desktop'}>
                                                <li onClick={prev}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                         viewBox="0 0 50 50">
                                                        <circle id="Ellipse_604" data-name="Ellipse 604" cx="25" cy="25"
                                                                r="25"
                                                                fill="#18aeae"/>
                                                        <circle id="Ellipse_605" data-name="Ellipse 604" cx="25" cy="25"
                                                                r="0"
                                                                fill="#FF6F96"/>
                                                        <g id="Group_16558" data-name="Group 16558"
                                                           transform="translate(22.5 20)">
                                                            <line id="Line_3874" data-name="Line 3874" x1="5" y2="5"
                                                                  fill="none"
                                                                  stroke="#fff" stroke-linecap="round"
                                                                  stroke-width="2"/>
                                                            <line id="Line_3875" data-name="Line 3875" x1="5" y1="5"
                                                                  transform="translate(0 5)" fill="none" stroke="#fff"
                                                                  stroke-linecap="round" stroke-width="2"/>
                                                        </g>
                                                    </svg>


                                                </li>
                                                <li onClick={next}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50"
                                                         viewBox="0 0 50 50">
                                                        <g id="Banner_Nav_-_Right" data-name="Banner Nav - Right"
                                                           transform="translate(-28 -349)">
                                                            <circle id="Ellipse_606" data-name="Ellipse 604" cx="25"
                                                                    cy="25"
                                                                    r="25"
                                                                    transform="translate(28 349)" fill="#18aeae"/>
                                                            <circle id="Ellipse_607" data-name="Ellipse 604" cx="25"
                                                                    cy="25"
                                                                    r="0"
                                                                    transform="translate(28 349)" fill="#FF6F96"/>

                                                            <g id="Group_16558" data-name="Group 16558"
                                                               transform="translate(10 12.5)">
                                                                <line id="Line_3874" data-name="Line 3874" x2="5" y2="5"
                                                                      transform="translate(40.5 356.5)" fill="none"
                                                                      stroke="#fff"
                                                                      stroke-linecap="round" stroke-width="2"/>
                                                                <line id="Line_3875" data-name="Line 3875" y1="5" x2="5"
                                                                      transform="translate(40.5 361.5)" fill="none"
                                                                      stroke="#fff"
                                                                      stroke-linecap="round" stroke-width="2"/>
                                                            </g>
                                                        </g>
                                                    </svg>


                                                </li>
                                            </ul>
                                        }

                                    </Col>
                                </Row>
                            </SimpleBar>
                        </Container>
                    </Modal.Body>
                </SimpleBar>
            </Modal>
        </StyledModal>

    )
};


const StyledModal = styled.div`

  background: #fbf9f3;

  .modal-dialog {
    margin: 0;
  }

  h4 {
    letter-spacing: 1.5px;
  }



`;


export default Popup;
