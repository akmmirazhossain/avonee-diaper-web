import React, {useRef, useState} from 'react';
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

import "react-datepicker/dist/react-datepicker.css";
import {toast} from "react-toastify";
import {emailValidation, emptyNumber, emptyValidation} from "../pages/api/config/validator";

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


    const boyData = [
        {
            "Boy": 0,
            "Weight": 1,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 0,
            "Weight": 2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 0,
            "Weight": 2.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 0,
            "Weight": 3,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 0,
            "Weight": 3.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 0,
            "Weight": 4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 0,
            "Weight": 4.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 0,
            "Weight": 5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 1,
            "Weight": 1.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 1,
            "Weight": 3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 1,
            "Weight": 3.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 1,
            "Weight": 4,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 1,
            "Weight": 4.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 1,
            "Weight": 5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 1,
            "Weight": 6,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 1,
            "Weight": 6.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 2,
            "Weight": 2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 2,
            "Weight": 4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 2,
            "Weight": 4.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 2,
            "Weight": 5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 2,
            "Weight": 5.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 2,
            "Weight": 6,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 2,
            "Weight": 7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 2,
            "Weight": 8,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 3,
            "Weight": 2.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 3,
            "Weight": 4.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 3,
            "Weight": 5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 3,
            "Weight": 5.8,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 3,
            "Weight": 6,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 3,
            "Weight": 7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 3,
            "Weight": 8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 4,
            "Weight": 9,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 4,
            "Weight": 3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 4,
            "Weight": 5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 4,
            "Weight": 5.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 4,
            "Weight": 6.3,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 4,
            "Weight": 6.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 4,
            "Weight": 7.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 4,
            "Weight": 8.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 4,
            "Weight": 9.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 5,
            "Weight": 3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 5,
            "Weight": 5.4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 5,
            "Weight": 6,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 5,
            "Weight": 6.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 5,
            "Weight": 7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 5,
            "Weight": 8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 5,
            "Weight": 9,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 5,
            "Weight": 10,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 6,
            "Weight": 3.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 6,
            "Weight": 5.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 6,
            "Weight": 6.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 6,
            "Weight": 7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 6,
            "Weight": 8,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 6,
            "Weight": 9,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 6,
            "Weight": 10,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 6,
            "Weight": 10.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 7,
            "Weight": 4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 7,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 7,
            "Weight": 6.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 7,
            "Weight": 7.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 7,
            "Weight": 8.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 7,
            "Weight": 9.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 7,
            "Weight": 10,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 7,
            "Weight": 11,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 8,
            "Weight": 4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 8,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 8,
            "Weight": 7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 8,
            "Weight": 7.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 8,
            "Weight": 9,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 8,
            "Weight": 10,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 8,
            "Weight": 11,
            "Range": ""
        },
        {
            "Boy": 8,
            "Weight": 11.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 9,
            "Weight": 4.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 8,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 9.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 9,
            "Weight": 10.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 11.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 9,
            "Weight": 12,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 10,
            "Weight": 4.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 10,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 10,
            "Weight": 7.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 10,
            "Weight": 8.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 10,
            "Weight": 9.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 10,
            "Weight": 10.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 10,
            "Weight": 11.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 10,
            "Weight": 12.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 11,
            "Weight": 5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 11,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 11,
            "Weight": 7.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 11,
            "Weight": 8.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 11,
            "Weight": 10,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 11,
            "Weight": 11,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 11,
            "Weight": 12,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 11,
            "Weight": 13,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 12,
            "Weight": 5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 12,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 12,
            "Weight": 8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": "",
            "Weight": 8.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 12,
            "Weight": 9.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 12,
            "Weight": 11.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 12,
            "Weight": 12,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 12,
            "Weight": 13.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 13,
            "Weight": 5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 13,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 13,
            "Weight": 8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 13,
            "Weight": 9,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 13,
            "Weight": 10,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 13,
            "Weight": 11,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 13,
            "Weight": 12.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 13,
            "Weight": 14,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 14,
            "Weight": 5.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 14,
            "Weight": 7.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 14,
            "Weight": 8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 14,
            "Weight": 9,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 14,
            "Weight": 10,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 14,
            "Weight": 11,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 14,
            "Weight": 12.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 14,
            "Weight": 14.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 15,
            "Weight": 5.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 15,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 15,
            "Weight": 8.3,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 15,
            "Weight": 9.3,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 15,
            "Weight": 10.3,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 15,
            "Weight": 11.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 15,
            "Weight": 12.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 15,
            "Weight": 14.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 16,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 16,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 16,
            "Weight": 8.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": "",
            "Weight": 9.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 16,
            "Weight": 10.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 16,
            "Weight": 11.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 16,
            "Weight": 13,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 16,
            "Weight": 15,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 17,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 17,
            "Weight": 7.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 17,
            "Weight": 8.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 17,
            "Weight": 9.6,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 17,
            "Weight": 10.7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 17,
            "Weight": 12,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 17,
            "Weight": 13.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 17,
            "Weight": 15.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 18,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 18,
            "Weight": 7.8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 18,
            "Weight": 8.8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 18,
            "Weight": 10,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 18,
            "Weight": 11,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 18,
            "Weight": 12.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 18,
            "Weight": 13.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 18,
            "Weight": 15.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 19,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 19,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 19,
            "Weight": 9,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 19,
            "Weight": 10,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 19,
            "Weight": 11,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 19,
            "Weight": 12.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 19,
            "Weight": 14,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 19,
            "Weight": 16,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 20,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 20,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 20,
            "Weight": 9,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 20,
            "Weight": 10.2,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 20,
            "Weight": 11.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 20,
            "Weight": 13,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 20,
            "Weight": 14.3,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 20,
            "Weight": 16.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 21,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 21,
            "Weight": 8.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 21,
            "Weight": 9.3,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 21,
            "Weight": 10.4,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 21,
            "Weight": 11.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 21,
            "Weight": 13,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 21,
            "Weight": 14.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 21,
            "Weight": 16.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 22,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 22,
            "Weight": 8.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 22,
            "Weight": 9.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 22,
            "Weight": 10.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 22,
            "Weight": 11.8,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 22,
            "Weight": 13.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 22,
            "Weight": 14.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 22,
            "Weight": 17,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 23,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 23,
            "Weight": 8.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 23,
            "Weight": 9.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 23,
            "Weight": 10.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 23,
            "Weight": 12,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 23,
            "Weight": 13.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 23,
            "Weight": 15,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 23,
            "Weight": 17,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 24,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 24,
            "Weight": 8.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 24,
            "Weight": 9.7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 24,
            "Weight": 10.9,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 24,
            "Weight": 12,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 24,
            "Weight": 13.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 24,
            "Weight": 15.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 24,
            "Weight": 17,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 25,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 25,
            "Weight": 8.8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 25,
            "Weight": 9.8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 25,
            "Weight": 11,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 25,
            "Weight": 12.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 25,
            "Weight": 14,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 25,
            "Weight": 15.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 25,
            "Weight": 17.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 26,
            "Weight": 6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 26,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 26,
            "Weight": 10,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 26,
            "Weight": 11.2,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 26,
            "Weight": 12.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 26,
            "Weight": 14,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 26,
            "Weight": 15.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 26,
            "Weight": 18,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 27,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 27,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 27,
            "Weight": 10,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 27,
            "Weight": 11.3,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 27,
            "Weight": 12.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 27,
            "Weight": 14.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 27,
            "Weight": 16,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 27,
            "Weight": 18,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 28,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 28,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 28,
            "Weight": 10.2,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 28,
            "Weight": 11.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 28,
            "Weight": 13,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 28,
            "Weight": 14.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 28,
            "Weight": 16.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 28,
            "Weight": 18.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 29,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 29,
            "Weight": 9.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 29,
            "Weight": 10.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 29,
            "Weight": 11.6,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 29,
            "Weight": 13,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 29,
            "Weight": 14.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 29,
            "Weight": 16.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 29,
            "Weight": 18.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 30,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 30,
            "Weight": 9.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 30,
            "Weight": 10.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 30,
            "Weight": 11.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 30,
            "Weight": 13.2,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 30,
            "Weight": 15,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 30,
            "Weight": 17,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 30,
            "Weight": 19,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 31,
            "Weight": 6.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 31,
            "Weight": 9.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 31,
            "Weight": 10.6,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 31,
            "Weight": 12,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 31,
            "Weight": 13.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 31,
            "Weight": 15.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 31,
            "Weight": 17,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 31,
            "Weight": 19.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 32,
            "Weight": 6.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 32,
            "Weight": 9.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 32,
            "Weight": 10.8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 32,
            "Weight": 12,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 32,
            "Weight": 13.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 32,
            "Weight": 15.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 32,
            "Weight": 17.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 32,
            "Weight": 19.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 33,
            "Weight": 6.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 33,
            "Weight": 9.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 33,
            "Weight": 10.9,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 33,
            "Weight": 12.2,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 33,
            "Weight": 13.7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 33,
            "Weight": 15.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 33,
            "Weight": 17.6,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 33,
            "Weight": 20,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 34,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 34,
            "Weight": 9.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 34,
            "Weight": 11,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 34,
            "Weight": 12.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 34,
            "Weight": 14,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 34,
            "Weight": 16,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 34,
            "Weight": 17.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 34,
            "Weight": 20,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 35,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 35,
            "Weight": 10,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 35,
            "Weight": 11.2,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 35,
            "Weight": 12.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 35,
            "Weight": 14.1,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 35,
            "Weight": 16,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 35,
            "Weight": 18,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 35,
            "Weight": 20.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 36,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 36,
            "Weight": 10,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 36,
            "Weight": 11.3,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 36,
            "Weight": 12.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 36,
            "Weight": 14.2,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 36,
            "Weight": 16,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 36,
            "Weight": 18.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 36,
            "Weight": 21,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 37,
            "Weight": 7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 37,
            "Weight": 10,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 37,
            "Weight": 11.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 37,
            "Weight": 12.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 37,
            "Weight": 14.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 37,
            "Weight": 16.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 37,
            "Weight": 18.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 37,
            "Weight": 21,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 38,
            "Weight": 7.3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 38,
            "Weight": 10.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 38,
            "Weight": 11.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 38,
            "Weight": 13,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 38,
            "Weight": 14.7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 38,
            "Weight": 16.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 38,
            "Weight": 18.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 38,
            "Weight": 21.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 39,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 39,
            "Weight": 10.3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 39,
            "Weight": 11.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 39,
            "Weight": 13,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 39,
            "Weight": 14.9,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 39,
            "Weight": 17,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 39,
            "Weight": 19,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 39,
            "Weight": 21.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 40,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 40,
            "Weight": 10.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 40,
            "Weight": 11.7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 40,
            "Weight": 13.2,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 40,
            "Weight": 15,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 40,
            "Weight": 17,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 40,
            "Weight": 19.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 40,
            "Weight": 22,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 41,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 41,
            "Weight": 10.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 41,
            "Weight": 11.9,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 41,
            "Weight": 13.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 41,
            "Weight": 15,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 41,
            "Weight": 17.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 41,
            "Weight": 19.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 41,
            "Weight": 22,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 42,
            "Weight": 7.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 42,
            "Weight": 10.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 42,
            "Weight": 12,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 42,
            "Weight": 13.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 42,
            "Weight": 15.4,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 42,
            "Weight": 17.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 42,
            "Weight": 19.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 42,
            "Weight": 22.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 43,
            "Weight": 7.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 43,
            "Weight": 10.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 43,
            "Weight": 12,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 43,
            "Weight": 13.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 43,
            "Weight": 15.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 43,
            "Weight": 17.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 43,
            "Weight": 20,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 43,
            "Weight": 23,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 44,
            "Weight": 7.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 44,
            "Weight": 10.8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 44,
            "Weight": 12.2,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 44,
            "Weight": 13.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 44,
            "Weight": 15.6,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 44,
            "Weight": 18,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 44,
            "Weight": 20.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 44,
            "Weight": 23,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 45,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 45,
            "Weight": 11,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 45,
            "Weight": 12.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 45,
            "Weight": 14,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 45,
            "Weight": 16,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 45,
            "Weight": 18,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 45,
            "Weight": 20.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 45,
            "Weight": 23.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 46,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 46,
            "Weight": 11,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 46,
            "Weight": 12.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 46,
            "Weight": 14.1,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 46,
            "Weight": 16,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 46,
            "Weight": 18.3,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 46,
            "Weight": 20.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 46,
            "Weight": 23.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 47,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 47,
            "Weight": 11.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 47,
            "Weight": 12.6,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 47,
            "Weight": 14.2,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 47,
            "Weight": 16.2,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 47,
            "Weight": 18.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 47,
            "Weight": 20.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 47,
            "Weight": 24,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 48,
            "Weight": 8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 48,
            "Weight": 11.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 48,
            "Weight": 12.6,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 48,
            "Weight": 14.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 48,
            "Weight": 16.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 48,
            "Weight": 18.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 48,
            "Weight": 21.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 48,
            "Weight": 24.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 49,
            "Weight": 8.1,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 49,
            "Weight": 11.4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 49,
            "Weight": 12.7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 49,
            "Weight": 14.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 49,
            "Weight": 16.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 49,
            "Weight": 18.9,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 49,
            "Weight": 21.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 49,
            "Weight": 24.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 50,
            "Weight": 8.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 50,
            "Weight": 11.4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 50,
            "Weight": 12.7,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 50,
            "Weight": 14.6,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 50,
            "Weight": 16.7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 50,
            "Weight": 19,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 50,
            "Weight": 21.7,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 50,
            "Weight": 24.7,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 51,
            "Weight": 8.3,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 51,
            "Weight": 11.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 51,
            "Weight": 12.9,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 51,
            "Weight": 14.8,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 51,
            "Weight": 17,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 51,
            "Weight": 19.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 51,
            "Weight": 21.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 51,
            "Weight": 25,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 52,
            "Weight": 8.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 52,
            "Weight": 11.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 52,
            "Weight": 13,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 52,
            "Weight": 15,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 52,
            "Weight": 17,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 52,
            "Weight": 19.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 52,
            "Weight": 22.2,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 52,
            "Weight": 25.4,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 53,
            "Weight": 8.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 53,
            "Weight": 11.7,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 53,
            "Weight": 13.2,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 53,
            "Weight": 15.1,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 53,
            "Weight": 17.2,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 53,
            "Weight": 19.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 53,
            "Weight": 22.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 53,
            "Weight": 25.7,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 54,
            "Weight": 8.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 54,
            "Weight": 11.8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 54,
            "Weight": 13.4,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 54,
            "Weight": 15.3,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 54,
            "Weight": 17.3,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 54,
            "Weight": 20,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 54,
            "Weight": 22.6,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 54,
            "Weight": 26,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 55,
            "Weight": 8.6,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 55,
            "Weight": 11.9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 55,
            "Weight": 13.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 55,
            "Weight": 15.4,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 55,
            "Weight": 17.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 55,
            "Weight": 20,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 55,
            "Weight": 22.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 55,
            "Weight": 26.3,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 56,
            "Weight": 8.8,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 56,
            "Weight": 12,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 56,
            "Weight": 13.5,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 56,
            "Weight": 15.5,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 56,
            "Weight": 17.6,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 56,
            "Weight": 20,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 56,
            "Weight": 23.3,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 56,
            "Weight": 26.5,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 57,
            "Weight": 8.9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 57,
            "Weight": 12.1,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 57,
            "Weight": 13.6,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 57,
            "Weight": 15.6,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 57,
            "Weight": 17.7,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 57,
            "Weight": 20.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 57,
            "Weight": 23.4,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 57,
            "Weight": 27,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 58,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 58,
            "Weight": 12.2,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 58,
            "Weight": 13.8,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 58,
            "Weight": 15.7,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 58,
            "Weight": 18,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 58,
            "Weight": 20.5,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 58,
            "Weight": 23.6,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 58,
            "Weight": 27.2,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 59,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 59,
            "Weight": 12.4,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 59,
            "Weight": 14,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 59,
            "Weight": 15.9,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 59,
            "Weight": 18,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 59,
            "Weight": 21,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 59,
            "Weight": 23.8,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 59,
            "Weight": 27.6,
            "Range": "বেশি ওজন"
        },
        {
            "Boy": 60,
            "Weight": 9,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 60,
            "Weight": 12.5,
            "Range": "মারাত্মক অপুস্টি"
        },
        {
            "Boy": 60,
            "Weight": 14.2,
            "Range": "মাঝারি অপুস্টি"
        },
        {
            "Boy": 60,
            "Weight": 16,
            "Range": "সল্প অপুস্টি"
        },
        {
            "Boy": 60,
            "Weight": 18.5,
            "Range": "স্বাভাবিক "
        },
        {
            "Boy": 60,
            "Weight": 21,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 60,
            "Weight": 24.3,
            "Range": "স্বাভাবিক"
        },
        {
            "Boy": 60,
            "Weight": 28,
            "Range": "বেশি ওজন"
        }
    ];
    const girlData = [
        {Boy: 0, Weight: 1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 0, Weight: 2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 0, Weight: 2.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 0, Weight: 2.8, Range: "সল্প অপুস্টি"},
        {Boy: 0, Weight: 3.4, Range: "স্বাভাবিক"},
        {Boy: 0, Weight: 3.9, Range: "স্বাভাবিক"},
        {Boy: 0, Weight: 4.2, Range: "স্বাভাবিক"},
        {Boy: 0, Weight: 5, Range: "বেশি ওজন"},
        {Boy: 1, Weight: 1.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 1, Weight: 2.7, Range: "স্বাভাবিক"},
        {Boy: 1, Weight: 3.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 1, Weight: 3.7, Range: "সল্প অপুস্টি"},
        {Boy: 1, Weight: 4.4, Range: "স্বাভাবিক"},
        {Boy: 1, Weight: 5, Range: "স্বাভাবিক"},
        {Boy: 1, Weight: 5.5, Range: "স্বাভাবিক"},
        {Boy: 1, Weight: 6.5, Range: "বেশি ওজন"},
        {Boy: 2, Weight: 1.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 2, Weight: 3.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 2, Weight: 4, Range: "মাঝারি অপুস্টি"},
        {Boy: 3, Weight: 2.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 3, Weight: 4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 3, Weight: 4.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 3, Weight: 5.5, Range: "সল্প অপুস্টি"},
        {Boy: 3, Weight: 6, Range: "স্বাভাবিক"},
        {Boy: 3, Weight: 6.7, Range: "স্বাভাবিক"},
        {Boy: 3, Weight: 7.5, Range: "স্বাভাবিক"},
        {Boy: 3, Weight: 8.5, Range: "বেশি ওজন"},
        {Boy: 4, Weight: 2.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 4, Weight: 4.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 4, Weight: 5, Range: "মাঝারি অপুস্টি"},
        {Boy: 4, Weight: 5.7, Range: "সল্প অপুস্টি"},
        {Boy: 4, Weight: 6.5, Range: "স্বাভাবিক"},
        {Boy: 4, Weight: 7.5, Range: "স্বাভাবিক"},
        {Boy: 4, Weight: 8.2, Range: "স্বাভাবিক"},
        {Boy: 4, Weight: 9.5, Range: "বেশি ওজন"},
        {Boy: 5, Weight: 2.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 5, Weight: 4.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 5, Weight: 5.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 5, Weight: 6.1, Range: "সল্প অপুস্টি"},
        {Boy: 5, Weight: 7, Range: "স্বাভাবিক"},
        {Boy: 5, Weight: 8, Range: "স্বাভাবিক"},
        {Boy: 5, Weight: 8.7, Range: "স্বাভাবিক"},
        {Boy: 5, Weight: 10, Range: "বেশি ওজন"},
        {Boy: 6, Weight: 3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 6, Weight: 5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 6, Weight: 5.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 6, Weight: 6.5, Range: "সল্প অপুস্টি"},
        {Boy: 6, Weight: 7.5, Range: "স্বাভাবিক"},
        {Boy: 6, Weight: 8, Range: "স্বাভাবিক"},
        {Boy: 6, Weight: 9.2, Range: "স্বাভাবিক"},
        {Boy: 6, Weight: 10.5, Range: "বেশি ওজন"},
        {Boy: 7, Weight: 3.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 7, Weight: 5.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 7, Weight: 6, Range: "মাঝারি অপুস্টি"},
        {Boy: 7, Weight: 6.8, Range: "সল্প অপুস্টি"},
        {Boy: 7, Weight: 7.6, Range: "স্বাভাবিক"},
        {Boy: 7, Weight: 8.5, Range: "স্বাভাবিক"},
        {Boy: 7, Weight: 9.7, Range: "স্বাভাবিক"},
        {Boy: 7, Weight: 11, Range: "বেশি ওজন"},
        {Boy: 8, Weight: 3.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 8, Weight: 5.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 8, Weight: 6.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 8, Weight: 7, Range: "সল্প অপুস্টি"},
        {Boy: 8, Weight: 8, Range: "স্বাভাবিক"},
        {Boy: 8, Weight: 9, Range: "স্বাভাবিক"},
        {Boy: 8, Weight: 10, Range: "স্বাভাবিক"},
        {Boy: 8, Weight: 11.5, Range: "বেশি ওজন"},
        {Boy: 9, Weight: 3.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 9, Weight: 5.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 9, Weight: 6.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 9, Weight: 7.3, Range: "সল্প অপুস্টি"},
        {Boy: 9, Weight: 8.2, Range: "স্বাভাবিক"},
        {Boy: 9, Weight: 9.4, Range: "স্বাভাবিক"},
        {Boy: 9, Weight: 10.5, Range: "স্বাভাবিক"},
        {Boy: 9, Weight: 12, Range: "বেশি ওজন"},
        {Boy: 10, Weight: 4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 10, Weight: 5.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 10, Weight: 6.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 10, Weight: 7.5, Range: "সল্প অপুস্টি"},
        {Boy: 10, Weight: 8.5, Range: "স্বাভাবিক"},
        {Boy: 10, Weight: 9.6, Range: "স্বাভাবিক"},
        {Boy: 10, Weight: 10.9, Range: "স্বাভাবিক"},
        {Boy: 10, Weight: 12.5, Range: "বেশি ওজন"},
        {Boy: 11, Weight: 4.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 11, Weight: 6.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 11, Weight: 6.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 11, Weight: 7.7, Range: "সল্প অপুস্টি"},
        {Boy: 11, Weight: 8.7, Range: "স্বাভাবিক"},
        {Boy: 11, Weight: 9.9, Range: "স্বাভাবিক"},
        {Boy: 11, Weight: 11.2, Range: "স্বাভাবিক"},
        {Boy: 11, Weight: 13, Range: "বেশি ওজন"},
        {Boy: 12, Weight: 4.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 12, Weight: 6.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 12, Weight: 7, Range: "মাঝারি অপুস্টি"},
        {Boy: 12, Weight: 8, Range: "সল্প অপুস্টি"},
        {Boy: 12, Weight: 9, Range: "স্বাভাবিক"},
        {Boy: 12, Weight: 10.2, Range: "স্বাভাবিক"},
        {Boy: 12, Weight: 11.5, Range: "স্বাভাবিক"},
        {Boy: 12, Weight: 13, Range: "বেশি ওজন"},
        {Boy: 13, Weight: 4.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 13, Weight: 6.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 13, Weight: 7.2, Range: "মাঝারি অপুস্টি"},
        {Boy: 13, Weight: 8.1, Range: "সল্প অপুস্টি"},
        {Boy: 13, Weight: 9.2, Range: "স্বাভাবিক"},
        {Boy: 13, Weight: 10.9, Range: "স্বাভাবিক"},
        {Boy: 13, Weight: 11.8, Range: "স্বাভাবিক"},
        {Boy: 13, Weight: 13.5, Range: "বেশি ওজন"},
        {Boy: 14, Weight: 4.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 14, Weight: 6.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 14, Weight: 7.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 14, Weight: 8.3, Range: "সল্প অপুস্টি"},
        {Boy: 14, Weight: 9.5, Range: "স্বাভাবিক"},
        {Boy: 14, Weight: 10.6, Range: "স্বাভাবিক"},
        {Boy: 14, Weight: 12.1, Range: "স্বাভাবিক"},
        {Boy: 14, Weight: 14, Range: "বেশি ওজন"},
        {Boy: 15, Weight: 4.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 15, Weight: 6.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 15, Weight: 7.6, Range: "মাঝারি অপুস্টি"},
        {Boy: 15, Weight: 8.5, Range: "সল্প অপুস্টি"},
        {Boy: 15, Weight: 9.6, Range: "স্বাভাবিক"},
        {Boy: 15, Weight: 10.9, Range: "স্বাভাবিক"},
        {Boy: 15, Weight: 12.4, Range: "স্বাভাবিক"},
        {Boy: 15, Weight: 14, Range: "বেশি ওজন"},
        {Boy: 16, Weight: 4.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 16, Weight: 6.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 16, Weight: 7.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 16, Weight: 8.7, Range: "সল্প অপুস্টি"},
        {Boy: 16, Weight: 9.8, Range: "স্বাভাবিক"},
        {Boy: 16, Weight: 11.1, Range: "স্বাভাবিক"},
        {Boy: 16, Weight: 12.6, Range: "স্বাভাবিক"},
        {Boy: 16, Weight: 14.5, Range: "বেশি ওজন"},
        {Boy: 17, Weight: 5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 17, Weight: 7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 17, Weight: 7.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 17, Weight: 9, Range: "সল্প অপুস্টি"},
        {Boy: 17, Weight: 10, Range: "স্বাভাবিক"},
        {Boy: 17, Weight: 11.4, Range: "স্বাভাবিক"},
        {Boy: 17, Weight: 12.9, Range: "স্বাভাবিক"},
        {Boy: 17, Weight: 14.8, Range: "বেশি ওজন"},
        {Boy: 18, Weight: 5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 18, Weight: 7.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 18, Weight: 8.1, Range: "মাঝারি অপুস্টি"},
        {Boy: 18, Weight: 9.1, Range: "সল্প অপুস্টি"},
        {Boy: 18, Weight: 10.3, Range: "স্বাভাবিক"},
        {Boy: 18, Weight: 11.6, Range: "স্বাভাবিক"},
        {Boy: 18, Weight: 13.2, Range: "স্বাভাবিক"},
        {Boy: 18, Weight: 15, Range: "বেশি ওজন"},
        {Boy: 19, Weight: 5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 19, Weight: 7.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 19, Weight: 8.2, Range: "মাঝারি অপুস্টি"},
        {Boy: 19, Weight: 9.2, Range: "সল্প অপুস্টি"},
        {Boy: 19, Weight: 10.5, Range: "স্বাভাবিক"},
        {Boy: 19, Weight: 11.8, Range: "স্বাভাবিক"},
        {Boy: 19, Weight: 13.5, Range: "স্বাভাবিক"},
        {Boy: 19, Weight: 15.5, Range: "বেশি ওজন"},
        {Boy: 20, Weight: 5.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 20, Weight: 7.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 20, Weight: 8.4, Range: "মাঝারি অপুস্টি"},
        {Boy: 20, Weight: 9.4, Range: "সল্প অপুস্টি"},
        {Boy: 20, Weight: 10.7, Range: "স্বাভাবিক"},
        {Boy: 20, Weight: 12.1, Range: "স্বাভাবিক"},
        {Boy: 20, Weight: 13.7, Range: "স্বাভাবিক"},
        {Boy: 20, Weight: 15.6, Range: "বেশি ওজন"},
        {Boy: 21, Weight: 5.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 21, Weight: 7.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 21, Weight: 8.6, Range: "মাঝারি অপুস্টি"},
        {Boy: 21, Weight: 9.6, Range: "সল্প অপুস্টি"},
        {Boy: 21, Weight: 11, Range: "স্বাভাবিক"},
        {Boy: 21, Weight: 12.3, Range: "স্বাভাবিক"},
        {Boy: 21, Weight: 14, Range: "স্বাভাবিক"},
        {Boy: 21, Weight: 16, Range: "বেশি ওজন"},
        {Boy: 22, Weight: 5.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 22, Weight: 7.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 22, Weight: 8.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 22, Weight: 9.8, Range: "সল্প অপুস্টি"},
        {Boy: 22, Weight: 11, Range: "স্বাভাবিক"},
        {Boy: 22, Weight: 12.5, Range: "স্বাভাবিক"},
        {Boy: 22, Weight: 14.3, Range: "স্বাভাবিক"},
        {Boy: 22, Weight: 16.5, Range: "বেশি ওজন"},
        {Boy: 23, Weight: 5.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 23, Weight: 7.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 23, Weight: 8.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 23, Weight: 10, Range: "সল্প অপুস্টি"},
        {Boy: 23, Weight: 11.3, Range: "স্বাভাবিক"},
        {Boy: 23, Weight: 12.8, Range: "স্বাভাবিক"},
        {Boy: 23, Weight: 14.5, Range: "স্বাভাবিক"},
        {Boy: 23, Weight: 16.7, Range: "বেশি ওজন"},
        {Boy: 24, Weight: 5.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 24, Weight: 8.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 24, Weight: 9, Range: "মাঝারি অপুস্টি"},
        {Boy: 24, Weight: 10.2, Range: "সল্প অপুস্টি"},
        {Boy: 24, Weight: 11.5, Range: "স্বাভাবিক"},
        {Boy: 24, Weight: 13, Range: "স্বাভাবিক"},
        {Boy: 24, Weight: 14.7, Range: "স্বাভাবিক"},
        {Boy: 24, Weight: 17, Range: "বেশি ওজন"},
        {Boy: 25, Weight: 6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 25, Weight: 8.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 25, Weight: 9.2, Range: "মাঝারি অপুস্টি"},
        {Boy: 25, Weight: 10.3, Range: "সল্প অপুস্টি"},
        {Boy: 25, Weight: 11.6, Range: "স্বাভাবিক"},
        {Boy: 25, Weight: 13.3, Range: "স্বাভাবিক"},
        {Boy: 25, Weight: 15.1, Range: "স্বাভাবিক"},
        {Boy: 25, Weight: 17.4, Range: "বেশি ওজন"},
        {Boy: 26, Weight: 6.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 26, Weight: 8.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 26, Weight: 9.4, Range: "মাঝারি অপুস্টি"},
        {Boy: 26, Weight: 10.5, Range: "সল্প অপুস্টি"},
        {Boy: 26, Weight: 11.8, Range: "স্বাভাবিক"},
        {Boy: 26, Weight: 13.5, Range: "স্বাভাবিক"},
        {Boy: 26, Weight: 15.5, Range: "স্বাভাবিক"},
        {Boy: 26, Weight: 17.6, Range: "বেশি ওজন"},
        {Boy: 27, Weight: 6.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 27, Weight: 8.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 27, Weight: 9.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 27, Weight: 10.7, Range: "সল্প অপুস্টি"},
        {Boy: 27, Weight: 12, Range: "স্বাভাবিক"},
        {Boy: 27, Weight: 13.7, Range: "স্বাভাবিক"},
        {Boy: 27, Weight: 15.7, Range: "স্বাভাবিক"},
        {Boy: 27, Weight: 18, Range: "বেশি ওজন"},
        {Boy: 28, Weight: 6.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 28, Weight: 8.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 28, Weight: 9.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 28, Weight: 11, Range: "সল্প অপুস্টি"},
        {Boy: 28, Weight: 12.3, Range: "স্বাভাবিক"},
        {Boy: 28, Weight: 14, Range: "স্বাভাবিক"},
        {Boy: 28, Weight: 16, Range: "স্বাভাবিক"},
        {Boy: 28, Weight: 18.3, Range: "বেশি ওজন"},
        {Boy: 29, Weight: 14.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 29, Weight: 17, Range: "মারাত্মক অপুস্টি"},
        {Boy: 29, Weight: 6.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 29, Weight: 8.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 29, Weight: 9.8, Range: "মাঝারি অপুস্টি"},
        {Boy: 29, Weight: 11.1, Range: "সল্প অপুস্টি"},
        {Boy: 29, Weight: 12.5, Range: "স্বাভাবিক"},
        {Boy: 29, Weight: 14.2, Range: "স্বাভাবিক"},
        {Boy: 29, Weight: 16.2, Range: "স্বাভাবিক"},
        {Boy: 29, Weight: 18.5, Range: "বেশি ওজন"},
        {Boy: 30, Weight: 6.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 30, Weight: 8.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 30, Weight: 10, Range: "মাঝারি অপুস্টি"},
        {Boy: 30, Weight: 11.2, Range: "সল্প অপুস্টি"},
        {Boy: 30, Weight: 12.7, Range: "স্বাভাবিক"},
        {Boy: 30, Weight: 14.5, Range: "স্বাভাবিক"},
        {Boy: 30, Weight: 16.5, Range: "স্বাভাবিক"},
        {Boy: 30, Weight: 19, Range: "বেশি ওজন"},
        {Boy: 31, Weight: 6.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 31, Weight: 9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 31, Weight: 10.1, Range: "মাঝারি অপুস্টি"},
        {Boy: 31, Weight: 11.4, Range: "সল্প অপুস্টি"},
        {Boy: 31, Weight: 12.9, Range: "স্বাভাবিক"},
        {Boy: 31, Weight: 14.7, Range: "স্বাভাবিক"},
        {Boy: 31, Weight: 17, Range: "স্বাভাবিক"},
        {Boy: 31, Weight: 19.3, Range: "বেশি ওজন"},
        {Boy: 32, Weight: 6.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 32, Weight: 8.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 32, Weight: 10.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 32, Weight: 11.5, Range: "সল্প অপুস্টি"},
        {Boy: 32, Weight: 13, Range: "স্বাভাবিক"},
        {Boy: 32, Weight: 15, Range: "স্বাভাবিক"},
        {Boy: 32, Weight: 17.1, Range: "স্বাভাবিক"},
        {Boy: 32, Weight: 19.7, Range: "বেশি ওজন"},
        {Boy: 33, Weight: 6.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 33, Weight: 9.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 33, Weight: 10.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 33, Weight: 11.7, Range: "সল্প অপুস্টি"},
        {Boy: 33, Weight: 13.3, Range: "স্বাভাবিক"},
        {Boy: 33, Weight: 15.2, Range: "স্বাভাবিক"},
        {Boy: 33, Weight: 17.5, Range: "স্বাভাবিক"},
        {Boy: 33, Weight: 20, Range: "বেশি ওজন"},
        {Boy: 34, Weight: 7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 34, Weight: 9.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 34, Weight: 10.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 34, Weight: 11.9, Range: "সল্প অপুস্টি"},
        {Boy: 34, Weight: 13.5, Range: "স্বাভাবিক"},
        {Boy: 34, Weight: 15.5, Range: "স্বাভাবিক"},
        {Boy: 34, Weight: 17.6, Range: "স্বাভাবিক"},
        {Boy: 34, Weight: 20.3, Range: "বেশি ওজন"},
        {Boy: 35, Weight: 7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 35, Weight: 9.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 35, Weight: 10.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 35, Weight: 12, Range: "সল্প অপুস্টি"},
        {Boy: 35, Weight: 13.8, Range: "স্বাভাবিক"},
        {Boy: 35, Weight: 15.7, Range: "স্বাভাবিক"},
        {Boy: 35, Weight: 18, Range: "স্বাভাবিক"},
        {Boy: 35, Weight: 21, Range: "বেশি ওজন"},
        {Boy: 36, Weight: 7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 36, Weight: 9.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 36, Weight: 10.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 36, Weight: 12.2, Range: "সল্প অপুস্টি"},
        {Boy: 36, Weight: 14, Range: "স্বাভাবিক"},
        {Boy: 36, Weight: 16, Range: "স্বাভাবিক"},
        {Boy: 36, Weight: 18.1, Range: "স্বাভাবিক"},
        {Boy: 36, Weight: 21.5, Range: "বেশি ওজন"},
        {Boy: 37, Weight: 7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 37, Weight: 9.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 37, Weight: 11, Range: "মাঝারি অপুস্টি"},
        {Boy: 37, Weight: 12.5, Range: "সল্প অপুস্টি"},
        {Boy: 37, Weight: 14, Range: "স্বাভাবিক"},
        {Boy: 37, Weight: 16, Range: "স্বাভাবিক"},
        {Boy: 37, Weight: 18.6, Range: "স্বাভাবিক"},
        {Boy: 37, Weight: 21.3, Range: "বেশি ওজন"},
        {Boy: 38, Weight: 7.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 38, Weight: 9.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 38, Weight: 11.1, Range: "মাঝারি অপুস্টি"},
        {Boy: 38, Weight: 12.5, Range: "সল্প অপুস্টি"},
        {Boy: 38, Weight: 14.3, Range: "স্বাভাবিক"},
        {Boy: 38, Weight: 16.4, Range: "স্বাভাবিক"},
        {Boy: 38, Weight: 18.8, Range: "স্বাভাবিক"},
        {Boy: 38, Weight: 21.6, Range: "বেশি ওজন"},
        {Boy: 39, Weight: 7.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 39, Weight: 9.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 39, Weight: 11.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 39, Weight: 12.7, Range: "সল্প অপুস্টি"},
        {Boy: 39, Weight: 14.5, Range: "স্বাভাবিক"},
        {Boy: 39, Weight: 16.5, Range: "স্বাভাবিক"},
        {Boy: 39, Weight: 19, Range: "স্বাভাবিক"},
        {Boy: 39, Weight: 22, Range: "বেশি ওজন"},
        {Boy: 40, Weight: 7.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 40, Weight: 9.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 40, Weight: 11.4, Range: "মাঝারি অপুস্টি"},
        {Boy: 40, Weight: 12.8, Range: "সল্প অপুস্টি"},
        {Boy: 40, Weight: 14.6, Range: "স্বাভাবিক"},
        {Boy: 40, Weight: 16.7, Range: "স্বাভাবিক"},
        {Boy: 40, Weight: 19.2, Range: "স্বাভাবিক"},
        {Boy: 40, Weight: 22.2, Range: "বেশি ওজন"},
        {Boy: 41, Weight: 7.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 41, Weight: 10.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 41, Weight: 11.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 41, Weight: 13, Range: "সল্প অপুস্টি"},
        {Boy: 41, Weight: 14.8, Range: "স্বাভাবিক"},
        {Boy: 41, Weight: 17, Range: "স্বাভাবিক"},
        {Boy: 41, Weight: 19.5, Range: "স্বাভাবিক"},
        {Boy: 41, Weight: 22.7, Range: "বেশি ওজন"},
        {Boy: 42, Weight: 7.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 42, Weight: 10.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 42, Weight: 11.6, Range: "মাঝারি অপুস্টি"},
        {Boy: 42, Weight: 13.1, Range: "সল্প অপুস্টি"},
        {Boy: 42, Weight: 15, Range: "স্বাভাবিক"},
        {Boy: 42, Weight: 17.2, Range: "স্বাভাবিক"},
        {Boy: 42, Weight: 19.9, Range: "স্বাভাবিক"},
        {Boy: 42, Weight: 23, Range: "বেশি ওজন"},
        {Boy: 43, Weight: 7.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 43, Weight: 10.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 43, Weight: 11.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 43, Weight: 13.2, Range: "সল্প অপুস্টি"},
        {Boy: 43, Weight: 15.2, Range: "স্বাভাবিক"},
        {Boy: 43, Weight: 17.5, Range: "স্বাভাবিক"},
        {Boy: 43, Weight: 20.1, Range: "স্বাভাবিক"},
        {Boy: 43, Weight: 23.4, Range: "বেশি ওজন"},
        {Boy: 44, Weight: 7.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 44, Weight: 10.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 44, Weight: 11.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 44, Weight: 13.5, Range: "সল্প অপুস্টি"},
        {Boy: 44, Weight: 15.3, Range: "স্বাভাবিক"},
        {Boy: 44, Weight: 17.6, Range: "স্বাভাবিক"},
        {Boy: 44, Weight: 20.5, Range: "স্বাভাবিক"},
        {Boy: 44, Weight: 23.7, Range: "বেশি ওজন"},
        {Boy: 45, Weight: 7.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 45, Weight: 10.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 45, Weight: 12, Range: "মাঝারি অপুস্টি"},
        {Boy: 45, Weight: 13.6, Range: "সল্প অপুস্টি"},
        {Boy: 45, Weight: 15.6, Range: "স্বাভাবিক"},
        {Boy: 45, Weight: 17.9, Range: "স্বাভাবিক"},
        {Boy: 45, Weight: 20.6, Range: "স্বাভাবিক"},
        {Boy: 45, Weight: 24, Range: "বেশি ওজন"},
        {Boy: 46, Weight: 7.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 46, Weight: 10.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 46, Weight: 12.2, Range: "মাঝারি অপুস্টি"},
        {Boy: 46, Weight: 13.8, Range: "সল্প অপুস্টি"},
        {Boy: 46, Weight: 15.8, Range: "স্বাভাবিক"},
        {Boy: 46, Weight: 18, Range: "স্বাভাবিক"},
        {Boy: 46, Weight: 21, Range: "স্বাভাবিক"},
        {Boy: 46, Weight: 24.5, Range: "বেশি ওজন"},
        {Boy: 47, Weight: 8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 47, Weight: 10.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 47, Weight: 12.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 47, Weight: 14, Range: "সল্প অপুস্টি"},
        {Boy: 47, Weight: 16, Range: "স্বাভাবিক"},
        {Boy: 47, Weight: 18.4, Range: "স্বাভাবিক"},
        {Boy: 47, Weight: 21.2, Range: "স্বাভাবিক"},
        {Boy: 47, Weight: 24.8, Range: "বেশি ওজন"},
        {Boy: 48, Weight: 8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 48, Weight: 11, Range: "মারাত্মক অপুস্টি"},
        {Boy: 48, Weight: 12.4, Range: "মাঝারি অপুস্টি"},
        {Boy: 48, Weight: 14, Range: "সল্প অপুস্টি"},
        {Boy: 48, Weight: 16.1, Range: "স্বাভাবিক"},
        {Boy: 48, Weight: 18.5, Range: "স্বাভাবিক"},
        {Boy: 48, Weight: 21.5, Range: "স্বাভাবিক"},
        {Boy: 48, Weight: 25, Range: "বেশি ওজন"},
        {Boy: 49, Weight: 8.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 49, Weight: 11, Range: "মারাত্মক অপুস্টি"},
        {Boy: 49, Weight: 12.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 49, Weight: 14.2, Range: "সল্প অপুস্টি"},
        {Boy: 49, Weight: 16.3, Range: "স্বাভাবিক"},
        {Boy: 49, Weight: 18.7, Range: "স্বাভাবিক"},
        {Boy: 49, Weight: 21.8, Range: "স্বাভাবিক"},
        {Boy: 49, Weight: 25.5, Range: "বেশি ওজন"},
        {Boy: 50, Weight: 8.2, Range: "মারাত্মক অপুস্টি"},
        {Boy: 50, Weight: 11.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 50, Weight: 12.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 50, Weight: 14.4, Range: "সল্প অপুস্টি"},
        {Boy: 50, Weight: 16.5, Range: "স্বাভাবিক"},
        {Boy: 50, Weight: 19, Range: "স্বাভাবিক"},
        {Boy: 50, Weight: 22.2, Range: "স্বাভাবিক"},
        {Boy: 50, Weight: 25.9, Range: "বেশি ওজন"},
        {Boy: 51, Weight: 8.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 51, Weight: 11.1, Range: "মারাত্মক অপুস্টি"},
        {Boy: 51, Weight: 12.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 51, Weight: 14.5, Range: "সল্প অপুস্টি"},
        {Boy: 51, Weight: 16.7, Range: "স্বাভাবিক"},
        {Boy: 51, Weight: 19.3, Range: "স্বাভাবিক"},
        {Boy: 51, Weight: 22.5, Range: "স্বাভাবিক"},
        {Boy: 51, Weight: 26.2, Range: "বেশি ওজন"},
        {Boy: 52, Weight: 8.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 52, Weight: 11.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 52, Weight: 12.8, Range: "মাঝারি অপুস্টি"},
        {Boy: 52, Weight: 14.7, Range: "সল্প অপুস্টি"},
        {Boy: 52, Weight: 16.8, Range: "স্বাভাবিক"},
        {Boy: 52, Weight: 19.5, Range: "স্বাভাবিক"},
        {Boy: 52, Weight: 22.7, Range: "স্বাভাবিক"},
        {Boy: 52, Weight: 26.5, Range: "বেশি ওজন"},
        {Boy: 53, Weight: 8.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 53, Weight: 11.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 53, Weight: 12.9, Range: "মাঝারি অপুস্টি"},
        {Boy: 53, Weight: 14.9, Range: "সল্প অপুস্টি"},
        {Boy: 53, Weight: 17, Range: "স্বাভাবিক"},
        {Boy: 53, Weight: 19.8, Range: "স্বাভাবিক"},
        {Boy: 53, Weight: 23, Range: "স্বাভাবিক"},
        {Boy: 53, Weight: 27, Range: "বেশি ওজন"},
        {Boy: 54, Weight: 8.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 54, Weight: 11.4, Range: "মারাত্মক অপুস্টি"},
        {Boy: 54, Weight: 13, Range: "মাঝারি অপুস্টি"},
        {Boy: 54, Weight: 15, Range: "সল্প অপুস্টি"},
        {Boy: 54, Weight: 17.3, Range: "স্বাভাবিক"},
        {Boy: 54, Weight: 19.9, Range: "স্বাভাবিক"},
        {Boy: 54, Weight: 23.3, Range: "স্বাভাবিক"},
        {Boy: 54, Weight: 27.4, Range: "বেশি ওজন"},
        {Boy: 55, Weight: 8.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 55, Weight: 11.5, Range: "মারাত্মক অপুস্টি"},
        {Boy: 55, Weight: 13.2, Range: "মাঝারি অপুস্টি"},
        {Boy: 55, Weight: 15.1, Range: "সল্প অপুস্টি"},
        {Boy: 55, Weight: 17.4, Range: "স্বাভাবিক"},
        {Boy: 55, Weight: 20.2, Range: "স্বাভাবিক"},
        {Boy: 55, Weight: 23.6, Range: "স্বাভাবিক"},
        {Boy: 55, Weight: 27.7, Range: "বেশি ওজন"},
        {Boy: 56, Weight: 8.7, Range: "মারাত্মক অপুস্টি"},
        {Boy: 56, Weight: 11.6, Range: "মারাত্মক অপুস্টি"},
        {Boy: 56, Weight: 13.3, Range: "মাঝারি অপুস্টি"},
        {Boy: 56, Weight: 15.2, Range: "সল্প অপুস্টি"},
        {Boy: 56, Weight: 17.5, Range: "স্বাভাবিক"},
        {Boy: 56, Weight: 20.4, Range: "স্বাভাবিক"},
        {Boy: 56, Weight: 23.9, Range: "স্বাভাবিক"},
        {Boy: 56, Weight: 28, Range: "বেশি ওজন"},
        {Boy: 57, Weight: 8.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 57, Weight: 11.8, Range: "মারাত্মক অপুস্টি"},
        {Boy: 57, Weight: 13.4, Range: "মাঝারি অপুস্টি"},
        {Boy: 57, Weight: 15.4, Range: "সল্প অপুস্টি"},
        {Boy: 57, Weight: 17.7, Range: "স্বাভাবিক"},
        {Boy: 57, Weight: 20.7, Range: "স্বাভাবিক"},
        {Boy: 57, Weight: 24.1, Range: "স্বাভাবিক"},
        {Boy: 57, Weight: 28.5, Range: "বেশি ওজন"},
        {Boy: 58, Weight: 8.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 58, Weight: 11.9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 58, Weight: 13.5, Range: "মাঝারি অপুস্টি"},
        {Boy: 58, Weight: 15.5, Range: "সল্প অপুস্টি"},
        {Boy: 58, Weight: 17.9, Range: "স্বাভাবিক"},
        {Boy: 58, Weight: 21, Range: "স্বাভাবিক"},
        {Boy: 58, Weight: 24.5, Range: "স্বাভাবিক"},
        {Boy: 58, Weight: 28.8, Range: "বেশি ওজন"},
        {Boy: 59, Weight: 9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 59, Weight: 12, Range: "মারাত্মক অপুস্টি"},
        {Boy: 59, Weight: 13.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 59, Weight: 15.7, Range: "সল্প অপুস্টি"},
        {Boy: 59, Weight: 18, Range: "স্বাভাবিক"},
        {Boy: 59, Weight: 21, Range: "স্বাভাবিক"},
        {Boy: 59, Weight: 24.6, Range: "স্বাভাবিক"},
        {Boy: 59, Weight: 29.3, Range: "বেশি ওজন"},
        {Boy: 60, Weight: 9, Range: "মারাত্মক অপুস্টি"},
        {Boy: 60, Weight: 12.3, Range: "মারাত্মক অপুস্টি"},
        {Boy: 60, Weight: 13.7, Range: "মাঝারি অপুস্টি"},
        {Boy: 60, Weight: 15.8, Range: "সল্প অপুস্টি"},
        {Boy: 60, Weight: 18.2, Range: "স্বাভাবিক"},
        {Boy: 60, Weight: 21.2, Range: "স্বাভাবিক"},
        {Boy: 60, Weight: 25, Range: "স্বাভাবিক"},
        {Boy: 60, Weight: 29.5, Range: "বেশি ওজন"}
    ];


    const genderOptions = [
        {value: '1', label: 'ছেলে'},
        {value: '2', label: 'মেয়ে'},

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
                <path id="Path_8289" data-name="Path 8289"
                      d="M16.139,1.65h-.746V.9a.781.781,0,1,0-1.562,0V1.65H6.169V.9A.781.781,0,1,0,4.607.9V1.65H3.861A3.867,3.867,0,0,0,0,5.513V16.251a3.867,3.867,0,0,0,3.861,3.863H16.139A3.867,3.867,0,0,0,20,16.251V5.513A3.867,3.867,0,0,0,16.139,1.65ZM3.861,3.213h.746V4.736a.781.781,0,1,0,1.562,0V3.213h7.662V4.736a.781.781,0,1,0,1.562,0V3.213h.746a2.3,2.3,0,0,1,2.3,2.3V6.26H1.562V5.513a2.3,2.3,0,0,1,2.3-2.3ZM16.139,18.551H3.861a2.3,2.3,0,0,1-2.3-2.3V7.822H18.438v8.429a2.3,2.3,0,0,1-2.3,2.3ZM6.937,10.9a.781.781,0,0,1-.781.781H4.62a.781.781,0,0,1,0-1.562H6.156A.781.781,0,0,1,6.937,10.9Zm9.224,0a.781.781,0,0,1-.781.781H13.844a.781.781,0,0,1,0-1.562H15.38A.781.781,0,0,1,16.161,10.9Zm-4.616,0a.781.781,0,0,1-.781.781H9.228a.781.781,0,0,1,0-1.562h1.536A.781.781,0,0,1,11.544,10.9ZM6.937,15.5a.781.781,0,0,1-.781.781H4.62a.781.781,0,0,1,0-1.562H6.156A.781.781,0,0,1,6.937,15.5Zm9.224,0a.781.781,0,0,1-.781.781H13.844a.781.781,0,0,1,0-1.562H15.38A.781.781,0,0,1,16.161,15.5Zm-4.616,0a.781.781,0,0,1-.781.781H9.228a.781.781,0,0,1,0-1.562h1.536A.781.781,0,0,1,11.544,15.5Z"
                      transform="translate(0)" fill="#fff"/>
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


    const [ageMonths, setAgeMonths] = useState('');
    const [gender, setGender] = useState();
    const [weightKg, setWeightKg] = useState('');
    const [heightCm, setHeightCm] = useState('');
    const [bmi, setBMI] = useState(null);
    const [weightPercentile, setWeightPercentile] = useState(null);
    const [heightPercentile, setHeightPercentile] = useState(null);
    const [weightCategory, setWeightCategory] = useState(null);


    const [reg, setReg] = useState({
        gender: "",
        weightKg: "",
        heightCm: "",
        ageMonths: "",
    });

    const [validGender, setValidGender] = useState(true)
    const [validWeight, setValidWeight] = useState(true)
    const [validHeight, setValidHeight] = useState(true)
    const [validMonth, setValidMonth] = useState(true)



    const handleGenderChange = (e) => {

        setGender(e?.value);
    };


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


    const selectRef = useRef(null);

    let name, value;

    const handleInput = (e) => {
        name = e?.target?.name;
        value = e?.target?.value;



        if(name === 'ageMonths' && e.target.value == null)  {
            setValidMonth(false)
        }
        else if(name === 'weightKg' && e.target.value == null)  {
            setValidWeight(false)
        }
        if(name === 'heightCm' && e.target.value == null)  {
            setValidHeight(false)
        }else {
            setValidMonth(true)
            setValidWeight(true)
            setValidHeight(true)

        }


    }


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!gender) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Gender')
            setValidGender(false)
            // return;
        }
        if (!ageMonths) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Age')
            setValidMonth(false)
            // return;
        }
        if (!weightKg) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Weight')
            setValidWeight(false)
            // return;
        }
        if (!heightCm) {
            // If any required field is missing, show an error message or handle validation
            error('Please fill out Height')
            setValidHeight(false)
            // return;
        }



        const ageInMonths = parseInt(ageMonths);
        const weightInKg = parseFloat(weightKg);
        const heightInCm = parseFloat(heightCm);
        const bmiResult = babyGrowthCalculator(ageInMonths, gender, weightInKg, heightInCm);
        const result2 = findWeightRange(ageInMonths, weightInKg, gender);
        let bmiResultElement = document.getElementById('bmi');
        let bmiHtmlContent = '';

        for (let property in bmiResult) {
            bmiHtmlContent += `<h3> BMI : ${bmiResult[property]}</h3>`;
        }


        if (result2 != false || bmiResult === 'NaN') {
            bmiResultElement.innerHTML = bmiHtmlContent;
            let resultElement = document.getElementById('result');
            resultElement.innerHTML = ` <h3> Health Status :  ${result2} </h3> `;

            selectRef.current.select.clearValue();
            setHeightCm('')
            setWeightKg('')
            setAgeMonths('')
            setValidGender(true)
            setValidMonth(true)
            setValidWeight(true)
            setValidHeight(true)
        }


    };


    const percentile = (value, median, lower, upper) => {
        const calculatedPercentile = (value - lower) / (upper - lower) * 100;
        return Math.round(calculatedPercentile);
    };

    function babyGrowthCalculator(age, gender, weight, height) {
        const dataArray = gender === 'boy' ? boyData : girlData;

        const weightInPounds = weight * 2.20462262185;
        const bmi = weightInPounds / (height * height / 703);
        setBMI(bmi);

        return {
            bmi: bmi,
        };

    }


    const findWeightRange = (age, weight, gender) => {
        const dataArray = gender == 1 ? boyData : girlData;

        let closestEntry = null;
        let minDifference = Number.POSITIVE_INFINITY;

        for (const entry of dataArray) {
            if (entry.Boy === age) {
                const difference = Math.abs(weight - entry.Weight);
                if (difference < minDifference) {
                    minDifference = difference;
                    closestEntry = entry;
                }
            }
        }

        if (closestEntry) {
            return closestEntry.Range;
        } else {
            return false;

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
                className="gph_modal size_calculator pregnancy_calculator  duedate_calculator"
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
                                           text={'শিশুর গ্রোথ ক্যালকুলেটর'}
                                           margin={'0px 0 20px 0'}
                                           fontSize={'30px'} fontWeight={'bold'} lineHeight={'60px'}/>
                                </Col>


                            </Row>
                            <SimpleBar className="custombar" style={{height: '73vh'}}>
                                <Row>
                                    <Col className="left_col p-0" md={6}>

                                        <div className="left_col__content">

                                            <div className="content">
                                                <p>আপনার শিশু সঠিকভাবে বেড়ে উঠছে কিনা যাচাই করুন</p>

                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicPhone">
                                                        <span>লিঙ্গ</span>
                                                        <Select
                                                            classNamePrefix="filter"
                                                            // value={gender}
                                                            ref={selectRef}
                                                            // value={genderOptions.find(option => option.label === gender)}
                                                            onChange={handleGenderChange}
                                                            name={'gender'}
                                                            placeholder="সিলেক্ট"
                                                            options={genderOptions}
                                                            style={customStyles}

                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicEmail">
                                                        <Form.Control
                                                            type="text"
                                                            name={'ageMonths'}
                                                            placeholder="বয়স (মাস)"
                                                            value={ageMonths}
                                                            onBlur={handleInput}
                                                            onChange={(e) => {
                                                                setAgeMonths(e.target.value)
                                                                handleInput()
                                                            }}
                                                            className={validMonth == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicEmail">
                                                        <Form.Control
                                                            type="number"
                                                            name={'weightKg'}
                                                            placeholder="ওজন (কেজি)"
                                                            value={weightKg}
                                                            onBlur={handleInput}
                                                            onChange={(e) => {
                                                                setWeightKg(e.target.value)
                                                                handleInput()

                                                            }}
                                                            className={validWeight == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group controlId="formBasicEmail">
                                                        <Form.Control
                                                            type="number"
                                                            name={'heightCm'}
                                                            onBlur={handleInput}
                                                            placeholder="উচ্চতা (ইঞ্চি)"
                                                            value={heightCm}
                                                            onChange={(e) => {
                                                                setHeightCm(e.target.value)
                                                                handleInput()

                                                            }}
                                                            className={validHeight == false ? 'has-error form-control-lg' : 'form-control-lg'}

                                                        />
                                                    </Form.Group>
                                                </div>
                                                <div className="form-group">
                                                    <Form.Group>
                                                        <div onClick={handleSubmit}>
                                                            <Button
                                                                width="auto"
                                                                margin="40px 0 0"
                                                                text="ক্লিক করুন"
                                                                hoverBackground="#004195"
                                                                borderColor="#FF6F96"
                                                                color="#FFFFFF"
                                                                background="#FF6F96"
                                                                fontSize="20"
                                                                lineHeight="20px"
                                                                fontWeight="bold"
                                                                letterSpacing="0"
                                                            />
                                                        </div>
                                                    </Form.Group>
                                                </div>



                                                {
                                                    typeof window !== 'undefined' && window.innerWidth < 767 &&
                                                    <div className="result mobile">
                                                        <div>

                                                            <div className={'bmiResult'} id={'bmi'}></div>
                                                            <div className={'bmiResultR'} id={'result'}></div>
                                                        </div>
                                                    </div>
                                                }
                                                <hr/>
                                                <div className="how how_it_work">
                                                    <h3>
                                                        কিছু কথা
                                                    </h3>
                                                    <div className="ques">
                                                        <p>উপরে প্রয়োজনীয় তথ্যের মাধ্যমে আপনি জানতে পারবেন আপনার বাচ্চার
                                                            স্বাভাবিক গ্রোথ হচ্ছে কিনা তবে অবশ্যই জেনে রাখুন, প্রতিটি
                                                            শিশুই ভিন্ন তাই তাদের বেড়ে উঠার ধরনও ভিন্ন হবে, এটাই
                                                            স্বাভাবিক। আমরা এখানে শুধুই একটি গড় তথ্য দিচ্ছি যা WHO ও
                                                            গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের অধীনে জনস্বাস্থ্য পুষ্টি
                                                            প্রতিষ্ঠান, স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় থেকে
                                                            স্বীকৃত। যদি আপনার শিশুর স্বাস্থ্য বিষয়ে আপনার কোন উদ্বেগ
                                                            থেকে থাকে তবে অবশ্যই একজন ডক্টরের পরামর্শ নিবেন।</p>

                                                    </div>
                                                </div>


                                            </div>
                                        </div>
                                    </Col>
                                    <Col className={'right_col p-0'} md={{span: 6}}>

                                        <div className="right_col__content">

                                            {
                                                typeof window !== 'undefined' && window.innerWidth > 767 &&

                                                <div className="result desktop">
                                                    <div>

                                                        <div className={'bmiResult'} id={'bmi'}></div>
                                                        <div className={'bmiResultR'} id={'result'}></div>
                                                    </div>

                                                </div>
                                            }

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
