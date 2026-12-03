import React, {useState, useRef} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Form, Row} from "react-bootstrap";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "./Title";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/scrollbar';
import DatePicker from "react-datepicker";
import Select, {components} from "react-select";
import {toast} from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "react-datepicker/dist/react-datepicker.css";
import Button from "./Button";
import reactHtmlParser from "react-html-parser";
import Link from "next/link";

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
        number: "",
        current_weight: "",
        heightFt: "",
        heightInch: "",
        weekselected: "",
    });

    // validate inputs
    const [validNumber, setValidNumber] = useState(true)
    const [validWeightI, setValidWeightI] = useState(true)
    const [validHeightFt, setValidHeightFt] = useState(true)
    const [validHeightInch, setValidHeightInch] = useState(true)

    const [weightP, setWeightP] = useState('');
    const [weight, setWeight] = useState('');
    const [heightFt, setHeightFt] = useState('');
    const [heightIn, setHeightIn] = useState('');
    const [expectingTwins, setExpectingTwins] = useState(false);
    const [weightGainResult, setWeightGainResult] = useState('');
    const [weightGainResultMessage, setWeightGainResultMessage] = useState('');


    let name, value;
    const selectRef = useRef(null);

    const handleInput = (e) => {
        name = e?.target?.name;
        value = e?.target?.value;


        if (name === 'number' && e.target.value == null) {
            setValidNumber(false)
        } else if (name === 'current_weight' && e.target.value == null) {
            setValidWeightI(false)
        }
        if (name === 'heightFt' && e.target.value == null) {
            setValidHeightFt(false)
        }
        if (name === 'heightInch' && e.target.value == null) {
            setValidHeightInch(false)
        } else {
            setValidNumber(true)
            setValidWeightI(true)
            setValidHeightFt(true)
            setValidHeightInch(true)

        }


    }


    const handleSubmit = (e) => {
        e.preventDefault();


        if (!weightP) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Weight before pregnancy')
            setValidNumber(false)
            // return;
        }
        if (!weight) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Weight')
            setValidWeightI(false)
            // return;
        }
        if (!heightFt) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Height in Fit')
            setValidHeightFt(false)
            // return;
        }
        if (!heightIn) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Height in Inchies')
            setValidHeightInch(false)
            // return;
        }
        if (!selectedWeek) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Pregnancy Week')
            // setValidHeightInch(false)
            // return;
        }




        // Convert height to total inches
        const totalInches = parseInt(heightFt) * 12 + parseInt(heightIn);
        const heightInMeters = totalInches * 0.0254;
        // Perform pregnancy weight gain calculation
        let weightGain;
        if (expectingTwins) {
            weightGain = 0.5; // Assuming an average weight gain of 0.5 kg per week for twins
        } else {
            // Assuming an average weight gain of 0.4 kg per week for a single pregnancy
            weightGain = 0.4;
        }

        // Calculate total weight gain based on the selected week
        const totalWeightGain = weightGain * selectedWeek;

        // Calculate the recommended weight gain based on the BMI
        const bmi = weight / (heightInMeters * heightInMeters); // Weight in kg, height in meters (BMI formula)
        let recommendedWeightGain;
        if (bmi < 18.5) {
            // Underweight
            recommendedWeightGain = 0.5;
        } else if (bmi >= 18.5 && bmi < 24.9) {
            // Normal weight
            recommendedWeightGain = 0.3;

        } else if (bmi >= 25 && bmi < 29.9) {
            // Overweight
            recommendedWeightGain = 0.2;

        } else {
            // Obese
            recommendedWeightGain = 0.1;

        }
        // Calculate the recommended total weight gain
        const recommendedTotalWeightGain = recommendedWeightGain * selectedWeek;


        if (weightP && weight && heightFt && heightIn && selectedWeek && heightIn ) {
            // Check BMI and set corresponding message
            let bmiMessage;
            if (bmi < 18.5) {
                bmiMessage = 'Underweight';
            } else if (bmi >= 18.5 && bmi < 24.9) {
                bmiMessage = 'Normal weight';
            } else if (bmi >= 25 && bmi < 29.9) {
                bmiMessage = 'Overweight';
            } else {
                bmiMessage = 'Obese';
            }

            // Log the results


            setWeightGainResult(recommendedTotalWeightGain.toFixed(2))
            setWeightGainResultMessage(bmiMessage)


            // Reset the form fields and result message after submission
            setWeight('');
            setHeightFt('');
            setWeightP('')
            setHeightIn('');
            setSelectedWeek(null);
            setExpectingTwins(false);
            bmiMessage = null;
        }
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

    const options = Array.from({length: 41}, (_, index) => ({
        value: index + 1,
        label: `সপ্তাহ্‌ ${index + 1}`,
    }));
    const [selectedWeek, setSelectedWeek] = useState(null);

    const handleSelect = (selectedValue) => {
        setSelectedWeek(selectedValue);
    };

    return (


        <StyledModal>
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal size_calculator pregnancy_calculator_weight"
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
                                           text={'গর্ভাবস্থায় ওজন বৃদ্ধি ক্যালকুলেটর'}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'30px'} fontWeight={'bold'} lineHeight={'50px'}/>
                                </Col>
                            </Row>
                            <SimpleBar className="custombar" style={{height: '73vh'}}>
                                <Row>
                                    <Col className="left_col p-0" md={12}>

                                        <div className="left_col__content">

                                            <div className="content">

                                                <div className="form-group-wrap">
                                                    <Form className={'form'}>

                                                        <div className="form-group">
                                                            <Form.Group controlId="formBasicEmail">
                                                                <Form.Control type="number"
                                                                              placeholder="আপনার গর্ভাবস্থার আগের ওজন (কেজি)"
                                                                              name={'number'}
                                                                              value={weightP}
                                                                              onChange={(e) => {
                                                                                  setWeightP(e.target.value)
                                                                                  handleInput()

                                                                              }}
                                                                              onBlur={handleInput}
                                                                              className={validNumber == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                />
                                                            </Form.Group>
                                                        </div>
                                                        <div className="flex">
                                                            <div className="form-group">
                                                                <Form.Group controlId="formBasicEmail">
                                                                    <Form.Control type="number"
                                                                                  placeholder="আপনার বর্তমান ওজন (কেজি),"
                                                                                  value={weight}
                                                                                  name={'current_weight'}
                                                                                  onChange={(e) => {
                                                                                      setWeight(e.target.value)
                                                                                      handleInput()

                                                                                  }}
                                                                                  onBlur={handleInput}
                                                                                  className={validWeightI == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                    />
                                                                </Form.Group>
                                                            </div>
                                                            <div className="form-group">
                                                                <Form.Group controlId="formBasicEmail">
                                                                    <Form.Control type="number"
                                                                                  placeholder="আপনার উচ্চতা (ফিট)"
                                                                                  value={heightFt}
                                                                                  name={'heightFt'}
                                                                                  onChange={(e) => {
                                                                                      setHeightFt(e.target.value)
                                                                                      handleInput()

                                                                                  }}
                                                                                  onBlur={handleInput}
                                                                                  className={validHeightFt == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                    />
                                                                </Form.Group>
                                                            </div>
                                                            <div className="form-group">
                                                                <Form.Group controlId="formBasicEmail">
                                                                    <Form.Control type="number" name={'heightInch'}
                                                                                  placeholder="আপনার উচ্চতা (ইঞ্চি)"
                                                                                  value={heightIn}
                                                                                  onChange={(e) => {
                                                                                      setHeightIn(e.target.value)
                                                                                      handleInput()
                                                                                  }}
                                                                                  onBlur={handleInput}
                                                                                  className={validHeightInch == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                                    />
                                                                </Form.Group>
                                                            </div>
                                                        </div>
                                                        <div className="form-group">
                                                            <Form.Group controlId="formBasicEmail">
                                                                <Select
                                                                    options={options}
                                                                    value={selectedWeek ? {
                                                                        value: selectedWeek,
                                                                        label: `Week ${selectedWeek}`
                                                                    } : null}
                                                                    styles={customStyles}
                                                                    name={'weekselected'}
                                                                    onChange={(op) => handleSelect(op.value)}
                                                                    placeholder="গর্ভাবস্থার সপ্তাহ্‌"
                                                                />
                                                            </Form.Group>
                                                        </div>

                                                        <Form.Group>
                                                            <label className="container">
                                                                <input type="checkbox" checked={expectingTwins}
                                                                       onChange={(e) => setExpectingTwins(e.target.checked)}/>
                                                                <span className="checkmark"></span>
                                                                <span className="label-text">আমি যমজ বাচ্চার প্রত্যাশা করছি </span>

                                                            </label>
                                                            {/*<label>*/}
                                                            {/*    <input type="checkbox" name="twins" />*/}
                                                            {/*    <span className="checkbox"></span>*/}
                                                            {/*</label>*/}
                                                        </Form.Group>

                                                        <Form.Group>
                                                            <div onClick={handleSubmit}>
                                                                <Button width={'auto'} margin={'40px 0px'}
                                                                        text={'উত্তর জানুন'}
                                                                        hoverBackground={'#004195'}
                                                                        borderColor={'#FF6F96'}
                                                                        color={'#FFFFFF'} background={'#FF6F96'}
                                                                        fontSize={'20'} lineHeight={'20px'}
                                                                        fontWeight={'bold'} letterSpacing={'0'}/>
                                                            </div>

                                                        </Form.Group>
                                                    </Form>


                                                </div>


                                            </div>

                                            <div className="result_wrp desktop">
                                                <div className="result ">
                                                    {
                                                        weightGainResult &&
                                                        <h3>Your BMI is: {weightGainResult}</h3>
                                                    }
                                                    {
                                                        weightGainResultMessage &&
                                                        <p>You are {weightGainResultMessage}</p>

                                                    }
                                                </div>
                                            </div>

                                        </div>
                                    </Col>
                                    <Col className={'right_col p-0'} md={{span: 12}}>

                                        <div className="right_col__content">
                                            {/*<p className="note">*/}
                                            {/*    For more information, check out the <Link legacyBehavior href="https://website.com"><a target={'_blank'}>Sohay's website</a></Link>.*/}
                                            {/*</p>*/}
                                            <div className={'flex'}>
                                                <div className="content">
                                                    <table>
                                                        <tr>
                                                            <td>প্রত্যাশিত ফলাফল (১ থেকে ১৩ সপ্তাহ্‌)</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ্‌ ১</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৪</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৫</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৬</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৭</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৮</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৯</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১০</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১১</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১২</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৩</td>
                                                            <td>০</td>
                                                        </tr>

                                                    </table>
                                                </div>
                                                <div className="content">
                                                    <table>
                                                        <tr>
                                                            <td>প্রত্যাশিত ফলাফল (১৪ থেকে ২৬ সপ্তাহ্‌)</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৪</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৫</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৬</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৭</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৮</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ১৯</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২০</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২১</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২২</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৩</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৪</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৫</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৬</td>
                                                            <td>০</td>
                                                        </tr>
                                                    </table>
                                                </div>
                                                <div className="content">
                                                    <table>
                                                        <tr>
                                                            <td>প্রত্যাশিত ফলাফল (২৭ থেকে ৪০ সপ্তাহ্‌)</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৭</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৮</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ২৯</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩০</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩১</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩২</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৩</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৪</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৫</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৬</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৭</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৮</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৩৯</td>
                                                            <td>০</td>
                                                        </tr>
                                                        <tr>
                                                            <td>সপ্তাহ ৪০</td>
                                                            <td>০</td>
                                                        </tr>
                                                    </table>
                                                </div>

                                            </div>


                                            <hr/>
                                            <div className="how how_it_work">
                                                <h3>
                                                    কিছু প্রশ্নের উত্তর?
                                                </h3>
                                                <div className="ques">
                                                    <h4>১। আমি কিভাবে ক্যালকুলেটরটি ব্যবহার করবো?</h4>
                                                    <p>আপনাদের সুবিধার্থে আমরা আমাদের ক্যালকুলেটরটি সহজভাবে ব্যবহারযোগ্য
                                                        করেছি। আপনি শুধু আপনার তথ্য নির্ধারিত সেকশনে দিবেন এবং খুব সহজে
                                                        জেনে নিবেন আপনার বর্তমান গর্ভাবস্থা অনুযায়ী আপনার ওজনবৃদ্ধি
                                                        স্বাভাবিক আছে কিনা</p>
                                                    <p>যেই তথ্যগুলো প্রয়োজন, তা হলো-</p>
                                                    <ul>
                                                        <li>১. আপনার গর্ভাবস্থার আগের ওজন (কেজি), আপনার বর্তমান ওজন
                                                            (কেজি), আপনার উচ্চতা ফিট এবং ইঞ্চিতে
                                                        </li>
                                                        <li>২. সাথে জানাবেন আপনি কতো সপ্তাহের গর্ভবতী
                                                        </li>
                                                        <li>৩. এবার শুধু ক্যালকুলেটর বাটন চেপে আপনার উত্তর জেনে নিন
                                                        </li>
                                                    </ul>
                                                    <p>মনে রাখবেন টুইন প্রেগ্নেন্সির ক্ষেত্রে ওজনের তারতম্য হতে পারে</p>
                                                </div>
                                                {/*<div className="ques">*/}
                                                {/*    <h4>2. Pregnancy calculator: How is your due date*/}
                                                {/*        calculated?</h4>*/}
                                                {/*    <p>While it’s true that most pregnancies last 40 weeks, there*/}
                                                {/*        are other factors at play which will determine your due*/}
                                                {/*        date. Most expectant mothers don’t realize that both*/}
                                                {/*        menstrual and ovulation periods count as the first two weeks*/}
                                                {/*        of pregnancy. Many won’t be aware of their pregnancy until*/}
                                                {/*        their first missed period, and by that time they could be up*/}
                                                {/*        to five weeks in. That means that simply estimating nine*/}
                                                {/*        months from the day you take a pregnancy test isn’t going to*/}
                                                {/*        calculate your due date, and, even so, factoring in a few*/}
                                                {/*        weeks here and there for ovulation won’t either.</p>*/}
                                                {/*    <p>Unless you can pinpoint exactly what point of your ovulation*/}
                                                {/*        cycle you were in at the time of fertilization, it’s*/}
                                                {/*        difficult to know how far along you are and what date you’ll*/}
                                                {/*        meet your baby. Luckily, our Due Date Calculator can help.*/}
                                                {/*    </p>*/}
                                                {/*    <p>Using both the date of your last period and the length of*/}
                                                {/*        your regular cycle, or exact date of conception, our Due*/}
                                                {/*        Date Calculator will quickly work out your estimated due*/}
                                                {/*        date, tailoring it accordingly for longer, shorter, and*/}
                                                {/*        average cycle lengths.</p>*/}
                                                {/*</div>*/}
                                                {/*<div className="ques">*/}
                                                {/*    <h4>3. Beginning your pregnancy journey…</h4>*/}
                                                {/*    <p>*/}
                                                {/*        Once you’ve calculated your due date, you can get a better*/}
                                                {/*        idea of when to expect your little one – and start to plan*/}
                                                {/*        accordingly.*/}
                                                {/*    </p>*/}
                                                {/*    <p>If you haven’t done so already, one of the first steps you*/}
                                                {/*        should take is to schedule an appointment with your doctor,*/}
                                                {/*        who can confirm that you're pregnant with a blood test and*/}
                                                {/*        physical exam, and also help you establish a more precise*/}
                                                {/*        due date.</p>*/}
                                                {/*    <p>At each following prenatal care appointment, you'll be*/}
                                                {/*        examined to determine the size of your uterus, and to*/}
                                                {/*        monitor your little one's development. Pregnancy milestones*/}
                                                {/*        such as hearing your baby’s first heartbeat and seeing your*/}
                                                {/*        baby via ultrasound will be a thrilling part of these*/}
                                                {/*        checkups. Along the way, depending on what is observed, your*/}
                                                {/*        pregnancy due date may be adjusted.</p>*/}
                                                {/*    <p>While your doctor will be able to advise you best, there are*/}
                                                {/*        still plenty of things you can do as soon as you discover*/}
                                                {/*        you’re pregnant. Explore the rest of our site to find out*/}
                                                {/*        more.</p>*/}
                                                {/*</div>*/}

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
