import React, {useEffect, useState} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Row, Form} from "react-bootstrap";
import SimpleBar from 'simplebar-react';

import 'simplebar/dist/simplebar.min.css';
import Title from "./Title";
import reactHtmlParser from "react-html-parser";
import Button from "./Button";
import Select, {components} from "react-select";
import {Img} from "./Img";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import {Autoplay, Navigation, Pagination} from "swiper";
import {Swiper, SwiperSlide} from "swiper/react";
import {useDispatch, useSelector} from "react-redux";
import {toast} from "react-toastify";
import {emailValidation, emptyNumber, emptyValidation} from "../pages/api/config/validator";
import {ApiServices} from "../pages/api/network/ApiServices";
import {clear, postForm} from "../pages/api/redux/contact";

const Popup = ({
                   show,
                   handleClose,
                   no_img,
                   item,
                   title,
                   description,
                   data,
                   subtitle,
                   img,

               }) => {

    const popupData = data;

    const [isHovered, setIsHovered] = useState(false);





    // contact form
    const dispatch = useDispatch()
    const responseData = useSelector(state => state.contactReducer)

    // disable scroll on input
    useEffect(() => {
        var inputTypeNumbers = document.querySelectorAll("input[type=number]");
        for (var a = 0; a < inputTypeNumbers.length; a++) {
            inputTypeNumbers[a].onwheel = function (event) {
                event.target.blur();
            };
        }
    }, [])

    const customStyles = {
        option: (provided, state) => ({
            ...provided,
            borderRadius: 0,
            color: state.isSelected ? '#FFF' : '#221F1F',
            backgroundColor: state.isSelected ? '#004195' : '#FFF',
            margin: 0,
            fontSize: 16,
            cursor: 'pointer',
            fontWeight: 400,
            border: 'none',
            boxShadow: 'none',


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
        placeholder: (provided, state) => ({
            ...provided,
            color: '#32355D',
            fontWeight : '300'
        }),

    };

    const option = [
        {value: 'option', label: 'Select 1'},
        {value: 'option2', label: 'Select 2'},
        {value: 'option3', label: 'Select 3'},
    ]


    //--- form submit
    const success = (msg) => toast.success(msg, {
        position: "top-right",
        autoClose: 4000,
        closeOnClick: true,
        progress: undefined,

    });

    const error = (msg) => toast.error(msg, {
        position: "top-right",
        autoClose: 4000,
        closeOnClick: true,
        progress: undefined,

    });

    // form submit
    const [reg, setReg] = useState({
        name: "",
        reason: "",
        phone: "",
        email: "",
        msg: "",
    });

    // validate inputs
    const [validName, setValidName] = useState(false)
    const [validPhone, setValidPhone] = useState(true)
    const [validEmail, setValidEmail] = useState(true)
    const [validMsg, setValidMsg] = useState(false)
    const [validUplaod, setValidUpload] = useState(false)
    const [validUplaodPDF, setValidUploadPDF] = useState(false)


    let name, value;
    const handleInput = (e) => {
        name = e.target.name;
        value = e.target.value;

        setReg({...reg, [name]: value})
        if (name === 'name') {
            emptyValidation(value) ? setValidName(true) : setValidName(false)
        }
        if (name === 'phone') {
            emptyNumber(value) ? setValidPhone(true) : setValidPhone(false)
        }
        if (name === 'upload') {
            emptyValidation(value) ? setValidUpload(true) : setValidUpload(false)
            value = e.target.files[0];

        }
        if (name === 'upload_pdf') {
            emptyValidation(value) ? setValidUploadPDF(true) : setValidUploadPDF(false)
            value = e.target.files[0];

        }

        if (name === 'email') {
            emailValidation(value) ? setValidEmail(true) : setValidEmail(false)
        }
        if (name === 'msg') {
            emptyValidation(value) ? setValidMsg(true) : setValidMsg(false)
        }
    }



    const [Filename, setFilename] = useState('Upload Story (DOC, PDF)')
    const [FilenameImage, setFilenameImage] = useState('Upload Images')


    const handleUpload = (e) => {
        const fileName = e.target.files[0].name;

        setUpload(e.target.files[0]);
        setFilename(fileName);
        setValidUpload(false);

        const inputElement = document.querySelector('.upload input[type="file"]');
        inputElement.setAttribute('selectedfile', fileName);

    };
    const handleUploadPDF = (e) => {
        const fileName = e.target.files[0].name;

        setUploadpdf(e.target.files[0]);
        setFilenameImage(fileName);
        setValidUploadPDF(false);

        const inputElement = document.querySelector('.second-upload input[type="file"]');
        inputElement.setAttribute('selectedfilename', fileName);

    };






    const [upload, setUpload] = useState(null)
    const [uploadpdf, setUploadpdf] = useState(null)

    const handleSubmit = (e) => {

        let api_services = ApiServices.WRITE_TO_US_FORM
        e.preventDefault();
        var formData = new FormData();
        formData.append('your-name', reg.name)
        formData.append('your-email', reg.email)
        formData.append('upload', upload)
        formData.append('upload_pdf', uploadpdf)
        if (validPhone) {
            formData.append('your-phone', reg.phone)
        }
        formData.append('your-message', reg.msg)
        if (reg.email !== '' && reg.name !== '' &&  reg.phone !== '' && reg.msg !== '' && validPhone && validEmail && upload!== null && uploadpdf!== null) {
            dispatch(postForm([api_services, formData]))
            setTimeout(() => {
                setReg({
                    name: "",
                    phone: "",
                    reason: "",
                    email: "",
                    msg: "",
                })
                setUpload('')
                setUploadpdf('');
                document.querySelector('.upload input[type="file"]').setAttribute('selectedfile', 'Upload Story (DOC, PDF)');
                document.querySelector('.second-upload input[type="file"]').setAttribute('selectedfilename', 'Upload Images');


            }, 300)

        } else {
            error('Please fill out the inputs')
            if (reg.email === '') {
                setValidEmail(false)
            }
            if (reg.name === '') {
                setValidName(true)
            }

            if (reg.phone === '') {
                setValidPhone(false)
            }
            if (reg.email === '') {
                setValidEmail(false)
            }
            if (reg.msg === '') {
                setValidMsg(true)
            }
            if(upload === null){
                setValidUpload(true)
                error('Please upload correct file')
            }
            if(uploadpdf === null){
                setValidUploadPDF(true)
                error('Please upload correct Image')

            }

        }
    }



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
                <line id="Line_3874" data-name="Line 3874" x2="5" y2="5" transform="translate(40.5 356.5)" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="2"/>
                <line id="Line_3875" data-name="Line 3875" y1="5" x2="5" transform="translate(40.5 361.5)" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="2"/>
            </g>
        </svg>


            ;
    };



    useEffect(() => {
        if (responseData && responseData?.error !== '') {
            error(responseData?.error)
            setTimeout(() => {
                dispatch(clear())
            }, 500)
        }

        if (responseData && responseData?.success !== '') {
            success(responseData?.success)
            setTimeout(() => {
                dispatch(clear())
            }, 500)
        }

    }, [responseData])

    const handleDropdown = (e) => {
        setReg({...reg, reason: e?.label})
    }

    useEffect(() => {




    }, []);

    return (


        <StyledModal>
            {data?.loading && <Loader/>}
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal experter write-to-us-modal"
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
                <Modal.Body>
                    <Container>
                        <SimpleBar className="custombar" style={{height: 'calc(100vh)'}}>

                            <Row>

                                <Col className={'right_col p-0'} md={{span: 6}}>
                                    <div className="right_col__content">
                                        <div className="image-wrapper">
                                            <Img radius={'0'} src={'images/shop/popup.jpg'}/>
                                        </div>



                                    </div>

                                </Col>

                                <Col className="left_col p-0" md={{span:6}}>
                                    <SimpleBar className="custombar" style={{height: 'calc(100vh - 80px)'}}>

                                    <div className="left_col__content">

                                        <div className="contact-map__form">
                                            {/*<h5>{title ? title : 'CONTACT US'}</h5>*/}
                                            <Form className={'form'} onSubmit={handleSubmit}>

                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicEmail">
                                                        <Form.Control type="text" placeholder="Your Name (Required)"
                                                                      name={'name'}
                                                                      onBlur={handleInput} value={reg.name}
                                                                      onChange={handleInput}
                                                                      className={validName ? 'has-error form-control-lg' : 'form-control-lg'}

                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicEmail">
                                                        <Form.Control type="email" placeholder="Your Email (Required)"
                                                                      onChange={handleInput} name='email' onBlur={handleInput} value={reg.email}
                                                                      className={!validEmail ? 'has-error form-control-lg' : 'form-control-lg'}
                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicPhone">
                                                        <Form.Control type="number" placeholder="Your Phone Number (Required)"
                                                                      onChange={handleInput} onBlur={handleInput}
                                                                      name='phone'  value={reg.phone}
                                                                      className={!validPhone ? 'has-error form-control-lg' : 'form-control-lg'}
                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicPhone">
                                                        <Form.Control as="textarea"
                                                                      onChange={handleInput}
                                                                      onBlur={handleInput}
                                                                      name='msg'
                                                                      value={reg.msg}
                                                                      placeholder='Message'
                                                                      className={validMsg ? 'has-error form-control-lg' : 'form-control-lg'}
                                                                      aria-label="With textarea"

                                                        />
                                                    </Form.Group>
                                                </div>



                                               <div className="flex">
                                                   <div className="form-group forDesktop upload  ">

                                                       <Form.Group controlId="formBasicEmail">
                                                           <Form.Control selectedfile={Filename} type="file"
                                                                         onChange={handleUpload} onBlur={handleUpload}
                                                                         name={'upload'}
                                                                         accept="application/pdf"

                                                                         className={validUplaod ? 'has-error form-control-lg' : 'form-control-lg'}



                                                           />
                                                       </Form.Group>
                                                   </div>
                                                   <div className="form-group forDesktop second-upload" style={{ marginBottom: 0 }}>
                                                       <Form.Group controlId="formBasicuploadpdf">
                                                           <Form.Control
                                                               selectedfilename={FilenameImage}
                                                               type="file"
                                                               onChange={handleUploadPDF}
                                                               onBlur={handleUploadPDF}
                                                               name="upload_image"
                                                               accept="application/pdf/jpg/png/svg"
                                                               className={`${validUplaodPDF ? 'has-error form-control-lg' : 'form-control-lg nexttext'}`}


                                                           />
                                                       </Form.Group>
                                                   </div>

                                               </div>

                                                <div className={`form-group `} onClick={handleSubmit}>
                                                    <Button width={'auto'} src={'javascript:void(0)'} margin={'40px 0 0'} text={'Submit Message'}
                                                            hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                            fontWeight={'bold'} letterSpacing={'0'}/>

                                                </div>

                                            </Form>
                                        </div>
                                    </div>
                                    </SimpleBar>
                                </Col>
                            </Row>
                        </SimpleBar>

                    </Container>
                </Modal.Body>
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
