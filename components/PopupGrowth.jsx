import React, {useState} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Form, Row} from "react-bootstrap";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "./Title";
import {components} from "react-select";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import Button from "./Button";
import reactHtmlParser from "react-html-parser";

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
    const option = [
        {value: '5', label: '5 (KG)'},
        {value: '7', label: '7 (KG)'},
        {value: '10', label: '10 (KG)'},
        {value: '15', label: '15 (KG)'},
    ]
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
    const [startDate, setStartDate] = useState(new Date());

    // disable button if wrong input
    const [disabled, setDisabled] = useState(false)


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
        department: "",
        phone: "",
        email: "",
        msg: "",
    });

    // validate inputs
    const [validName, setValidName] = useState(false)
    const [validPhone, setValidPhone] = useState(true)
    const [validEmail, setValidEmail] = useState(true)
    const [validMsg, setValidMsg] = useState(false)


    let name, value;
    const handleInput = (e) => {

    }

    const handleSubmit = (e) => {



    }

    return (


        <StyledModal>
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal size_calculator pregnancy_calculator_weight growth"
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
                                           text={'Baby Growth Chart <br/> Calculator'}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                                </Col>


                            </Row>
                            <SimpleBar className="custombar" style={{height: '73vh'}}>
                                <Row>
                                    <Col className="left_col p-0" md={12}>

                                        <div className="left_col__content">

                                            <div className="content">
                                                <p>Get ready for your baby's arrival by <br/> finding out your estimated
                                                    due
                                                    date</p>

                                                <div className="form-group-wrap">
                                                    <Form className={'form'} onSubmit={handleSubmit}>

                                                        <div className="form-group">
                                                            <Form.Group controlId="formBasicEmail">
                                                                <Form.Control type="text" placeholder="Your Weight (in KG)"
                                                                               name={'name'}

                                                                              className={validName ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                />
                                                            </Form.Group>
                                                        </div>
                                                        <div className="flex">
                                                            <div className="form-group">
                                                                <Form.Group controlId="formBasicEmail">
                                                                    <Form.Control type="text" placeholder="Your Height (Ft)"
                                                                                   name='email'

                                                                                  className={!validEmail ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                    />
                                                                </Form.Group>
                                                            </div>
                                                            <div className="form-group">
                                                                <Form.Group controlId="formBasicEmail">
                                                                    <Form.Control type="text" placeholder="Your Height (In)"
                                                                                  name='email'

                                                                                  className={!validEmail ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                    />
                                                                </Form.Group>
                                                            </div>
                                                        </div>
                                                        <Form.Group >
                                                            <label>
                                                                <input type="checkbox" name="twins" value="yes"/>
                                                                <span className="checkbox"></span>
                                                                <span className="label-text">I am expecting twins</span>
                                                            </label>
                                                        </Form.Group>
                                                        <Form.Group>
                                                            <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Calculate'}
                                                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                                                    fontWeight={'bold'} letterSpacing={'0'}/>
                                                        </Form.Group>
                                                    </Form>


                                                </div>


                                            </div>
                                            <div className="result_wrp">
                                                <div className="result ">
                                                    <h3>Your BMI is: 33.5</h3>
                                                    <p>You are underweight</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col className={'right_col p-0'} md={{span: 12}}>

                                        <div className="right_col__content">
                                            <p className="note">
                                                For more information, check out the <Link legacyBehavior href={'href="https://website.com'}>
                                                <a target={'_blank'}>Sohay's website</a>
                                            </Link>.
                                            </p>
                                           <div className={'flex'}>
                                               <div className="content">
                                                   <table>
                                                       <tr>
                                                           <td>Recommended BMI (Week 1 - 15)</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Week 1</td>
                                                           <td>0</td>
                                                       </tr>

                                                   </table>
                                               </div>
                                               <div className="content">
                                                   <table>
                                                       <tr>
                                                           <td>Diaper Size</td>
                                                           <td>Baby Weight, in KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size S</td>
                                                           <td>{reactHtmlParser('< 6 KG')}</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size M</td>
                                                           <td>8-14 KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size L</td>
                                                           <td>12-18 KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size XL</td>
                                                           <td>{reactHtmlParser('16-28 KG')}</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size XXL</td>
                                                           <td>{reactHtmlParser('> 22 KG')}</td>
                                                       </tr>
                                                   </table>
                                               </div>
                                               <div className="content">
                                                   <table>
                                                       <tr>
                                                           <td>Diaper Size</td>
                                                           <td>Baby Weight, in KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size S</td>
                                                           <td>{reactHtmlParser('< 6 KG')}</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size M</td>
                                                           <td>8-14 KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size L</td>
                                                           <td>12-18 KG</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size XL</td>
                                                           <td>{reactHtmlParser('16-28 KG')}</td>
                                                       </tr>
                                                       <tr>
                                                           <td>Size XXL</td>
                                                           <td>{reactHtmlParser('> 22 KG')}</td>
                                                       </tr>
                                                   </table>
                                               </div>

                                           </div>


                                            <hr/>
                                            <div className="how how_it_work">
                                                <h3>
                                                    How it Work
                                                </h3>
                                                <div className="ques">
                                                    <h4>1. How can I use the Due Date Calculator?</h4>
                                                    <p>Few things can compare to the rush and excitement of when you
                                                        take a pregnancy test and read out the positive result! Once
                                                        you’ve processed the news that you’re going to be a mom,
                                                        your thoughts will naturally turn to planning and one of
                                                        your first questions will no doubt be: when is my due
                                                        date?</p>
                                                    <p>Use these three simple steps to find out how far along you
                                                        are in your pregnancy:</p>
                                                    <ul>
                                                        <li>1. Figure out when was the first day of your last period
                                                            or the exact day you conceived.
                                                        </li>
                                                        <li>2. Enter the relevant dates into the pregnancy week
                                                            calculator.
                                                        </li>
                                                        <li>3. Then hit Find out now! to find out how far along you
                                                            are.
                                                        </li>
                                                    </ul>
                                                    <p>Keep in mind every pregnancy is unique and the result will be
                                                        an estimation rather than a fixed date.</p>
                                                </div>
                                                <div className="ques">
                                                    <h4>2. Pregnancy calculator: How is your due date
                                                        calculated?</h4>
                                                    <p>While it’s true that most pregnancies last 40 weeks, there
                                                        are other factors at play which will determine your due
                                                        date. Most expectant mothers don’t realize that both
                                                        menstrual and ovulation periods count as the first two weeks
                                                        of pregnancy. Many won’t be aware of their pregnancy until
                                                        their first missed period, and by that time they could be up
                                                        to five weeks in. That means that simply estimating nine
                                                        months from the day you take a pregnancy test isn’t going to
                                                        calculate your due date, and, even so, factoring in a few
                                                        weeks here and there for ovulation won’t either.</p>
                                                    <p>Unless you can pinpoint exactly what point of your ovulation
                                                        cycle you were in at the time of fertilization, it’s
                                                        difficult to know how far along you are and what date you’ll
                                                        meet your baby. Luckily, our Due Date Calculator can help.
                                                    </p>
                                                    <p>Using both the date of your last period and the length of
                                                        your regular cycle, or exact date of conception, our Due
                                                        Date Calculator will quickly work out your estimated due
                                                        date, tailoring it accordingly for longer, shorter, and
                                                        average cycle lengths.</p>
                                                </div>
                                                <div className="ques">
                                                    <h4>3. Beginning your pregnancy journey…</h4>
                                                    <p>
                                                        Once you’ve calculated your due date, you can get a better
                                                        idea of when to expect your little one – and start to plan
                                                        accordingly.
                                                    </p>
                                                    <p>If you haven’t done so already, one of the first steps you
                                                        should take is to schedule an appointment with your doctor,
                                                        who can confirm that you're pregnant with a blood test and
                                                        physical exam, and also help you establish a more precise
                                                        due date.</p>
                                                    <p>At each following prenatal care appointment, you'll be
                                                        examined to determine the size of your uterus, and to
                                                        monitor your little one's development. Pregnancy milestones
                                                        such as hearing your baby’s first heartbeat and seeing your
                                                        baby via ultrasound will be a thrilling part of these
                                                        checkups. Along the way, depending on what is observed, your
                                                        pregnancy due date may be adjusted.</p>
                                                    <p>While your doctor will be able to advise you best, there are
                                                        still plenty of things you can do as soon as you discover
                                                        you’re pregnant. Explore the rest of our site to find out
                                                        more.</p>
                                                </div>

                                            </div>


                                        </div>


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
