import React, {useEffect, useState} from "react";
import styled from "styled-components";
import {Col, Container, Form, Row} from "react-bootstrap";
import {Img} from "../Img";
import Link from "next/link";
import Button from "../Button";
import Select, {components} from "react-select";
import SubTitle from "../SubTitle";
import Title from "../Title";
import {useDispatch, useSelector} from "react-redux";
import {ApiServices} from "../../pages/api/network/ApiServices";
import {emailValidation, emptyNumber, emptyValidation} from "../../pages/api/config/validator";
import {toast} from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import {clear, postForm} from "../../pages/api/redux/contact";
const ContactMap = ({padding,img,title,map}) => {

    const option = [
        {value: 'option', label: 'Select 1'},
        {value: 'option2', label: 'Select 2'},
        {value: 'option3', label: 'Select 3'},
    ]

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

    const DropdownIndicator = props => {
        return (
            <components.DropdownIndicator {...props}>
                <CaretDownIcon/>
            </components.DropdownIndicator>
        );
    };

    const CaretDownIcon = () => {
        return <svg xmlns="http://www.w3.org/2000/svg" width="12.828" height="7.828" viewBox="0 0 12.828 7.828">
            <g id="Group_16866" data-name="Group 16866" transform="translate(-426.586 -1783.586)">
                <line id="Line_3874" data-name="Line 3874" x2="5" y2="5" transform="translate(438 1785) rotate(90)" fill="none" stroke="#32355d" stroke-linecap="round" stroke-width="2"/>
                <line id="Line_3875" data-name="Line 3875" y1="5" x2="5" transform="translate(433 1785) rotate(90)" fill="none" stroke="#32355d" stroke-linecap="round" stroke-width="2"/>
            </g>
        </svg>


            ;
    };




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
    const [validReason, setValidReason] = useState(false)
    const [validPhone, setValidPhone] = useState(true)
    const [validEmail, setValidEmail] = useState(true)
    const [validMsg, setValidMsg] = useState(false)
    const [placeholder, setPlaceholder] = useState('যোগাযোগের কারন (আবশ্যক)');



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
        if (name === 'reason') {
            emptyNumber(value) ? setValidReason(true) : setValidReason(false)
        }
        if (name === 'email') {
            emailValidation(value) ? setValidEmail(true) : setValidEmail(false)
        }
        if (name === 'msg') {
            emptyValidation(value) ? setValidMsg(true) : setValidMsg(false)
        }
    }

    const handleSubmit = (e) => {

        let api_services = ApiServices.CONTACT_FORM
        e.preventDefault();
        var formData = new FormData();
        formData.append('your-name', reg.name)
        formData.append('your-email', reg.email)
        formData.append('your-reason', reg.reason)
        if (validPhone) {
            formData.append('your-phone', reg.phone)
        }
        formData.append('your-message', reg.msg)
        if (reg.email !== '' && reg.name !== '' &&  reg.phone !== '' && reg.msg !== '' && validPhone && validEmail) {
            dispatch(postForm([api_services, formData]))
            setTimeout(() => {
                setReg({
                    name: "",
                    phone: "",
                    reason: "",
                    email: "",
                    msg: "",
                })
                // let getSelectedData = document.querySelectorAll('.filter__single-value');
                // if (getSelectedData && getSelectedData[0]) {
                //     getSelectedData[0].textContent = ''
                // }
                setPlaceholder('Thank you for contacting us!');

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

            let getSelectedData = document.querySelectorAll('.react-select__single-value');
            if (getSelectedData && getSelectedData[0]) {
                getSelectedData[0].textContent = 'Select Department'
            }

        }
    }



    // const handleSubmit = (e) => {
    //
    //     let api_services = ApiServices.CONTACT_FORM
    //     e.preventDefault();
    //     var formData = new FormData();
    //     formData.append('your-name', reg.name)
    //     formData.append('your-email', reg.email)
    //     formData.append('your-reason', reg.reason)
    //     if (validPhone) {
    //         formData.append('your-phone', reg.phone)
    //     }
    //     formData.append('your-message', reg.msg)
    //     if (reg.email !== '' && reg.name !== '' &&  reg.phone !== '' && reg.msg !== '' && validPhone && validEmail) {
    //         dispatch(postForm([api_services, formData]))
    //         setTimeout(() => {
    //             setReg({
    //                 name: "",
    //                 phone: "",
    //                 reason: "",
    //                 email: "",
    //                 msg: "",
    //             })
    //             let getSelectedData = document.querySelectorAll('.react-select__single-value');
    //             if (getSelectedData && getSelectedData[0]) {
    //                 getSelectedData[0].textContent = 'Select Department'
    //             }
    //
    //         }, 300)
    //
    //     } else {
    //         error('Please fill out the inputs')
    //         if (reg.email === '') {
    //             setValidEmail(false)
    //         }
    //         if (reg.name === '') {
    //             setValidName(true)
    //         }
    //
    //         if (reg.phone === '') {
    //             setValidPhone(false)
    //         }
    //         if (reg.email === '') {
    //             setValidEmail(false)
    //         }
    //         if (reg.msg === '') {
    //             setValidMsg(true)
    //         }
    //
    //     }
    // }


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
    return (
        <StyledContactMap id={'contact'} className={`${padding ? padding : 'pt-160 pb-160'} contact-map`}>
            <Container>
                <Row>
                    <Col md={12} className={''}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={map?.subtitle}/>

                        <Title color={'#32355D'}
                               text={map?.title}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col className={'pl-0 contact-map__right'} md={6}>
                            <div className="contact-map__image ">
                                <Link legacyBehavior href={map?.map_url ? map?.map_url : 'https://map.goggle.com'}><a target={'_blank'}></a></Link>
                                <Img src={'/images/contact/map.jpg'}/>
                            </div>

                    </Col>
                    <Col className={'pr-0 contact-map__left'} md={6}>
                        <div className="contact-map__form">
                            {/*<h5>{title ? title : 'CONTACT US'}</h5>*/}
                            <Form className={'form'} onSubmit={handleSubmit}>

                                <div className="form-group">
                                    <Form.Group controlId="formBasicEmail">
                                        <Form.Control type="text" placeholder="আপনার নাম (আবশ্যক)"
                                                      name={'name'}
                                                      onBlur={handleInput} value={reg.name}
                                                      onChange={handleInput}
                                                      className={validName ? 'has-error form-control-lg' : 'form-control-lg'}

                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="formBasicEmail">
                                        <Form.Control type="email" placeholder="আপনার ই-মেইল  (আবশ্যক)"
                                                      onChange={handleInput} name='email' onBlur={handleInput} value={reg.email}
                                                      className={!validEmail ? 'has-error form-control-lg' : 'form-control-lg'}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="formBasicPhone">
                                        <Form.Control type="number" placeholder="আপনার ফোন নম্বর (আবশ্যক)"
                                                      onChange={handleInput} onBlur={handleInput}
                                                      name='phone'  value={reg.phone}
                                                      className={!validPhone ? 'has-error form-control-lg' : 'form-control-lg'}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="forReason">

                                        <Select classNamePrefix="filter"
                                                onChange={handleDropdown}
                                                placeholder={`${placeholder}`}
                                                styles={customStyles}
                                                name={'reason'}
                                                className={validReason ? 'has-error form-select ' : 'form-select '}
                                                components={{DropdownIndicator}}
                                                options={option}/>
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="formBasicPhone">
                                        <Form.Control as="textarea"
                                                      onChange={handleInput}
                                                      onBlur={handleInput}
                                                      name='msg'
                                                      value={reg.msg}
                                                      placeholder='আপনার ম্যাসেজ'
                                                      className={validMsg ? 'has-error form-control-lg' : 'form-control-lg'}
                                                      aria-label="With textarea"

                                        />
                                    </Form.Group>
                                </div>

                                <div className={`form-group form-btn`} onClick={handleSubmit}>
                                    <Button width={'auto'} src={'javascript:void(0)'} margin={'0px 0 0'} text={'আপনার ম্যাসেজ'}
                                            hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                            fontWeight={'bold'} letterSpacing={'0'}/>

                                </div>

                            </Form>
                        </div>
                    </Col>

                </Row>
            </Container>


        </StyledContactMap>
    );
};

const StyledContactMap = styled.section`
  position: relative;
  overflow: hidden;
  background: #FBF9F3;

  .contact-map {

    &__form {
      background: transparent;
      padding: 60px 50px;
      //box-shadow: 0 0 15px rgba(0, 0, 0, 0.08);
      height: 100%;


      .form {
        .form-group {
          margin-bottom: 40px;

          &:last-child {
            margin-bottom: 0;
          }

          &.width-fit {
            margin-top: 30px;
          }

          .filter__control {
            border-style: none;
            border-bottom-style: solid;
            border-width: 1px;
            border-color: #32355D !important;
            padding: 0;
            background: transparent;
            border-bottom: 1px solid #32355D;
            border-left: none;
            border-right: none;
            border-top: none;
            .filter__value-container {
              padding: 0;
              height: 100%;
            }
          }

          .form-control {
            background: transparent;
            border-bottom: 1px solid #32355D;
            border-left: none;
            border-right: none;
            border-top: none;
            padding: 0;
            padding-bottom: 15px;
            margin-bottom: 40px;
            color: #32355D;
            font-size: 16px;
            font-weight: 500;
            line-height: 24px;
            &::placeholder {
              color: rgba(50, 53, 93, 0.5);
            }
          }
          .filter__placeholder{
            color: rgba(50, 53, 93, 0.5);
            font-weight: 500;
          
          }
          .filter__indicator{
            padding-right: 0;
            margin-right: 0;
          }

          textarea {
            min-height: 120px;
            resize: none;
          }
        }
      }
    }

  

    &__image {
      padding-top: calc(840 / 942 * 100%);
      position: relative;
      height: 100%;

      a {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        top: 0;
        z-index: 1;
      }

      
      .global-image {
        border-top-right-radius: 10px;
        border-bottom-right-radius: 10px;
      }
    }
  }
  
  .fade-up{
    transform: none !important;
    opacity: unset !important;
    visibility: unset !important;
  }
  .form-btn{
    width: fit-content;
    margin-top: 40px;
  }

  @media (max-width: 767px) {
    .contact-map {

      &__left {
        padding: 0 15px !important;
      }

      &__right {
        padding: 0 15px !important;

      }

      &__form {
        padding: 80px 20px 40px 20px;
      }
    }
  }
`;

export default ContactMap;
