import React from "react";
import styled from "styled-components";
import {Col, Container, Form, Row} from "react-bootstrap";
import {Img} from "./Img";
import Link from "next/link";
import Button from "./Button";
import Select, {components} from "react-select";

const ContactMap = ({padding,img,title}) => {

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
        return <svg xmlns="http://www.w3.org/2000/svg" width="17.414" height="9.207" viewBox="0 0 17.414 9.207">
            <path id="Path_1417" data-name="Path 1417" d="M0,0,8,8,0,16" transform="translate(16.707 0.707) rotate(90)" fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round" stroke-width="1" opacity="0.25"/>
        </svg>

            ;
    };

    const handleInput = (e) => {

    }


    const handleSubmit = (e) => {

    }
    return (
        <StyledContactMap id={'contact'} className={`${padding ? padding : 'pt-120 pb-120'} contact-map`}>
            <Container fluid>
                <Row>
                    <Col className={'pl-0 contact-map__right'} md={6}>
                            <div className="contact-map__image ">
                                <Link legacyBehavior href={'/'}><a></a></Link>
                                <Img radius={'50px'} src={'/images/contact/map.jpg'}/>
                            </div>

                    </Col>
                    <Col className={'pr-0 contact-map__left'} md={6}>
                        <div className="contact-map__form">
                            {/*<h5>{title ? title : 'CONTACT US'}</h5>*/}
                            <Form className={'form'} onSubmit={handleSubmit}>

                                <div className="form-group">
                                    <Form.Group controlId="formBasicEmail">
                                        <Form.Control type="text" placeholder="Your Name (Required)"
                                                      onChange={handleInput} name={'name'}
                                                      onBlur={handleInput}
                                                      className={'form-control-lg'}

                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="formBasicEmail">
                                        <Form.Control type="email" placeholder="Your Email (Required)"
                                                      onChange={handleInput} name='email' onBlur={handleInput}

                                                      className={'form-control-lg'}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="formBasicPhone">
                                        <Form.Control type="number" placeholder="Your Phone Number (Required)"
                                                      onChange={handleInput} onBlur={handleInput}
                                                      name='phone'
                                                      className={'form-control-lg'}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="form-group">
                                    <Form.Group controlId="forReason">

                                        <Select classNamePrefix="filter"
                                                onChange={''}
                                                placeholder='Your Reason for Contacting (Required)'
                                                styles={customStyles}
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
                                                      placeholder='Message'
                                                      className={'form-control-lg'}
                                                      aria-label="With textarea"

                                        />
                                    </Form.Group>
                                </div>

                                <div className={`form-group `} onClick={handleSubmit}>
                                    <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Submit Message'}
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
      background: #FFFFFF;
      padding: 60px 50px;
      box-shadow: 0 0 15px rgba(0, 0, 0, 0.08);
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
          
          .filter__control{
            border-style: none;
            border-bottom-style: solid;
            border-width: 1px;
            border-color: #32355D !important;
            padding: 0;
            
            .filter__value-container{
              padding: 0;
            }
          }
          
          .form-control {
            border :none ; 
            border-bottom: 1px solid #32355D;
            height: 45px;
            font-size: 16px;
            font-weight: 400;
            line-height: 24px;
            color: #32355D;
            
            padding: 15px 20px 15px 0;

            &::placeholder {
              font-size: 16px;
              font-weight: 300;
              line-height: 24px;
              color: #32355D;
            }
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
    }
  }
  @media(max-width: 767px){
    .contact-map{
      
      &__left{
        padding: 0 15px !important;
      }
      &__right{
        padding: 0 15px !important;

      }
      &__form{
        padding: 80px 20px 40px 20px;
      }
    }
  }
`;

export default ContactMap;
