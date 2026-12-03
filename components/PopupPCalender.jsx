import React, {useState} from 'react';
import styled from 'styled-components';
import Modal from "react-bootstrap/Modal";
import {Col, Container, Form, Row} from "react-bootstrap";
import SimpleBar from 'simplebar-react';
import 'simplebar/dist/simplebar.min.css';
import Title from "./Title";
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
import DatePicker from "react-datepicker";
import 'intl';
import 'intl/locale-data/jsonp/bn-BD';

import "react-datepicker/dist/react-datepicker.css";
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

    const option = Array.from({ length: 50 }, (_, index) => ({
        value: index + 1,
        label: `Days ${index + 1}`,
    }));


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
    // const [startDate, setStartDate] = useState(new Date());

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
    const CalendarIcon = () => {
        return <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
            <g id="calendar" transform="translate(0 -0.114)">
                <path id="Path_8289" data-name="Path 8289" d="M16.139,1.65h-.746V.9a.781.781,0,1,0-1.562,0V1.65H6.169V.9A.781.781,0,1,0,4.607.9V1.65H3.861A3.867,3.867,0,0,0,0,5.513V16.251a3.867,3.867,0,0,0,3.861,3.863H16.139A3.867,3.867,0,0,0,20,16.251V5.513A3.867,3.867,0,0,0,16.139,1.65ZM3.861,3.213h.746V4.736a.781.781,0,1,0,1.562,0V3.213h7.662V4.736a.781.781,0,1,0,1.562,0V3.213h.746a2.3,2.3,0,0,1,2.3,2.3V6.26H1.562V5.513a2.3,2.3,0,0,1,2.3-2.3ZM16.139,18.551H3.861a2.3,2.3,0,0,1-2.3-2.3V7.822H18.438v8.429a2.3,2.3,0,0,1-2.3,2.3ZM6.937,10.9a.781.781,0,0,1-.781.781H4.62a.781.781,0,0,1,0-1.562H6.156A.781.781,0,0,1,6.937,10.9Zm9.224,0a.781.781,0,0,1-.781.781H13.844a.781.781,0,0,1,0-1.562H15.38A.781.781,0,0,1,16.161,10.9Zm-4.616,0a.781.781,0,0,1-.781.781H9.228a.781.781,0,0,1,0-1.562h1.536A.781.781,0,0,1,11.544,10.9ZM6.937,15.5a.781.781,0,0,1-.781.781H4.62a.781.781,0,0,1,0-1.562H6.156A.781.781,0,0,1,6.937,15.5Zm9.224,0a.781.781,0,0,1-.781.781H13.844a.781.781,0,0,1,0-1.562H15.38A.781.781,0,0,1,16.161,15.5Zm-4.616,0a.781.781,0,0,1-.781.781H9.228a.781.781,0,0,1,0-1.562h1.536A.781.781,0,0,1,11.544,15.5Z" transform="translate(0)" fill="#fff"/>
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

    const [result, setResult] = useState('');
    // const [daysBetweenPeriod, setDaysBetweenPeriod] = useState(null);
    const [dueDate, setDueDate] = useState(null);

    // Handle change for the "Days Between Period" select field
    // const handleDaysBetweenPeriodChange = (selectedOption) => {
    //     setDaysBetweenPeriod(selectedOption);
    //     calculateDueDate(); // Recalculate due date whenever this field changes
    // };


    const optionsDate = {
        weekday: 'long', // 'long' for full weekday name
        year: 'numeric',
        month: 'long', // 'long' for full month name
        day: 'numeric',
        locale: 'bn-BD', // Set the locale to Bengali (bn-BD)

    };

    // // Handle change for the "First day of your last period" DatePicker field
    // const handleStartDateChange = (date) => {
    //     setStartDate(date);
    //     // calculateDueDate(); // Recalculate due date whenever this field changes
    //
    //
    //     if (startDate) {
    //         // const daysToAdd = parseInt(daysBetweenPeriod.value);
    //         const dueDate = new Date(startDate.getTime() + 280);
    //         const formattedDate = dueDate.toLocaleDateString('en-US', optionsDate);
    //         setResult(formattedDate);
    //     }
    //
    // };
    //
    //
    // // Function to calculate the due date based on the selected "Days Between Period" and "First day of your last period."
    // const calculateDueDate = () => {
    //     if (startDate) {
    //         // const daysToAdd = parseInt(daysBetweenPeriod.value); // Convert daysBetweenPeriod to a number
    //         const dueDate = new Date(startDate.getTime() + 280);
    //         setDueDate(dueDate);
    //     }
    // };

    const [startDate, setStartDate] = useState(null);
    const [resultDate, setResultDate] = useState(null);

    const handleStartDateChange = (date) => {
        setStartDate(date); // Update startDate when a date is selected
        calculateResultDate(date); // Calculate and update resultDate
    };

    const calculateResultDate = (startDate) => {
        if (startDate) {
            const result = new Date(startDate);
            result.setDate(startDate.getDate() + 280); // Add 280 days to the startDate
            const formattedDate = result.toLocaleDateString('bn-BD', optionsDate); // Use result instead of dueDate
            setResultDate(formattedDate);
        } else {
            setResultDate(null); // Clear resultDate if startDate is not set
        }
    };




    return (


        <StyledModal>
            <Modal
                show={show}
                item={item}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                className="gph_modal size_calculator pregnancy_calculator duedate_calculator"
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
                                           text={'প্রসবের তারিখ গণনা'}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'30px'} fontWeight={'bold'} lineHeight={'50px'}/>
                                </Col>


                            </Row>
                            <SimpleBar className="custombar" style={{height: '73vh'}}>
                                <Row>
                                    <Col className="left_col p-0" md={6}>

                                        <div className="left_col__content">

                                            <div className="content">
                                                <p>জেনে নিন কবে হতে পারে আপনার শিশুর কাঙ্ক্ষিত আগমন</p>

                                                {/*<div className="form-group">*/}
                                                {/*    <Form.Group controlId="formBasicPhone">*/}
                                                {/*        <span>Days Between Period</span>*/}

                                                {/*        <Select*/}
                                                {/*            classNamePrefix="filter"*/}
                                                {/*            onChange={handleDaysBetweenPeriodChange}*/}
                                                {/*            placeholder='Days 1'*/}
                                                {/*            options={option}*/}
                                                {/*        />*/}
                                                {/*    </Form.Group>*/}
                                                {/*</div>*/}
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicPhone">
                                                        <span>শেষ মাসিকের প্রথম দিন</span>

                                                        <DatePicker
                                                            placeholderText="Select a date"
                                                            selected={startDate}
                                                            onChange={handleStartDateChange}
                                                        />

                                                    </Form.Group>
                                                </div>


                                                <div className="result mobile">
                                                    <div>
                                                        <p>আপনার শিশুর কাঙ্ক্ষিত আগমনের তারিখ:</p>
                                                        <h3>{resultDate}</h3>
                                                    </div>
                                                </div>
                                                <hr/>
                                                <div className="how how_it_work">
                                                    <h3>
                                                        জেনে রাখুন
                                                    </h3>
                                                    <div className="ques">
                                                        <h4>এ ক্যালকুলেটরের মাধ্যমে আপনি আপনার ডেলিভারির সম্ভাব্য তারিখ জানতে পারবেন।</h4>
                                                        <p>যেকোনো স্বাভাবিক গর্ভাবস্থা  সাধারনত ২৮০ দিন বা ৪০ সপ্তাহ্‌ ব্যাপ্তি। তবে প্রতিটি গর্ভাবস্থা আলাদা এবং যদি আপনার
                                                            মাসিক নিয়মিত না হয় সেক্ষেত্রে ডেলিভারির সম্ভাব্য তারিখ কিছুটা পরিবর্তিত হতে পারে। আবার গর্ভের ভ্রুনের বেড়ে উঠার
                                                            উপরেও এটি নির্ভরশীল। সেক্ষেত্রেও আপনার আলট্রাসনোগ্রাম এর সাথে আমাদের দেয়া তারিখের তারতম্য হতে পারে।
                                                            <br/><br/> অবশ্যই মনে রাখবেন, প্রথম থেকেই একজন ডক্টরে তত্ত্বাবধানে গর্ভাবস্থা থেকে প্রসব পর্যন্ত নিজের ও গর্ভের সন্তানের সুস্থতা নিশ্চিত করতে হবে।
                                                        </p>
                                                        {/*<p>Use these three simple steps to find out how far along you*/}
                                                        {/*    are in your pregnancy:</p>*/}
                                                        {/*<ul>*/}
                                                        {/*    <li>1. Figure out when was the first day of your last period*/}
                                                        {/*        or the exact day you conceived.*/}
                                                        {/*    </li>*/}
                                                        {/*    <li>2. Enter the relevant dates into the pregnancy week*/}
                                                        {/*        calculator.*/}
                                                        {/*    </li>*/}
                                                        {/*    <li>3. Then hit Find out now! to find out how far along you*/}
                                                        {/*        are.*/}
                                                        {/*    </li>*/}
                                                        {/*</ul>*/}
                                                        {/*<p>Keep in mind every pregnancy is unique and the result will be*/}
                                                        {/*    an estimation rather than a fixed date.</p>*/}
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
                                        </div>
                                    </Col>
                                    <Col className={'right_col p-0'} md={{span: 6}}>

                                        <div className="right_col__content">

                                            <div className="result desktop">
                                                {
                                                    resultDate &&
                                                    <div>
                                                        <p>আপনার শিশুর কাঙ্ক্ষিত আগমনের তারিখ:</p>
                                                        <h3>{resultDate}</h3>
                                                    </div>
                                                }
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
