import React from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import Button from "../components/Button";
import Title from "../components/Title";

const MyComponent = () => {
    return (
        <StyledComponent>
            <Container>
                <Row>
                    <Col className={'pt-160 pb-160'}>
                        <p>All Padding: Use pt-160 and pb-160 for all padding</p>
                        <br/><br/>


                        <p>Buttons</p>
                        <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Parenting Tool'}
                                hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                fontWeight={'bold'} letterSpacing={'0'}/>
                        <br/>
                        <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Learn More'}
                                hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                fontWeight={'bold'} letterSpacing={'0'}/>


                        <br/> <br/>
                        <p>Title</p>
                        <Title color={'#18AEAE'} text={'Nurturing little ones </br> with love and care.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'60px'} fontWeight={'bold'} lineHeight={'60px'}/>
                        <Title color={'#32355D'}
                               text={'Dedicated to providing quality care and support for your family.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'40px'} fontWeight={'bold'} lineHeight={'40px'}/>


                        <br/><br/>
                        <p>Text:<br/></p>
                        <p className={'red'}> if font size is 28 use h3 ( when use check the color and line height , font-weight )</p> <br/>
                        <h3>Our diapers aren't just any diapers - they're the ultimate solution for busy parents who
                            want the best for their baby. Our unique selling proposition lies in our commitment to
                            providing the softest, most absorbent, and eco-friendly diapers on the market.</h3>

                        <br/>

                        <p className={'red'}> if font size is 20 use h6 ( when use check the color and line height , font-weight )</p> <br/>
                        <h6>Our diapers aren't just any diapers - they're the ultimate solution for busy parents who
                            want the best for their baby. Our unique selling proposition lies in our commitment to
                            providing the softest, most absorbent, and eco-friendly diapers on the market.</h6>

                        <br/>


                        <p className={'red'}>if font size is 16 use p ( when use check the color and line height , font-weight)</p><br/>
                        <p>
                            We understand that every baby is different, which is why we offer a wide range of sizes and
                            styles to suit your baby's needs. Whether you're dealing with a newborn or an active
                            toddler, our diapers have got you covered.
                            <br/><br/>
                            At our company, we're not just passionate about providing top-quality products - we're also
                            committed to reducing our environmental impact. That's why we use sustainable materials and
                            eco-friendly packaging, so you can feel good about your purchase.
                            <br/><br/>

                            Choose us for your baby's diaper needs and experience the ultimate in comfort, protection,
                            and sustainability. With our diapers, you'll be able to relax and enjoy every moment with
                            your little one, knowing that they're in the best possible hands.
                        </p><br/><br/>
                        <p>শব্দ গুলো দেখে সকলেই অবাক হয়েছে, এটা বলা বাহুল্য। অনেকেই ভাবছেন, এ সব শব্দের বেশিরভাগটাই নিজে
                            থেকে বানানো। তবে সত্যটা হলো, এর একটাও বানানো নয়। সব গুলোই বাংলা ভাষার অংশ। উৎপত্তি অনুসারে
                            বাংলাভাষার যে শ্রেনীবিভাগ রয়েছে, সেই পাঁচটি শ্রেনী বিভাগের ফলেই জন্ম নিয়েছে এই সকল শব্দ, যার
                            অনেকগুলোই আপনি আপনার এই পর্যন্ত জীবনে একবারও শোনেননি। </p>


                        <br/><br/>
                        <p className={'red'}> use 'list' class for default list style ( when use check the color and line height , font-weight )</p> <br/>
                        <ul className="list">
                            <li>
                                Let us be your partner in health and wellness during this special time.
                            </li>
                            <li>
                                Our experienced team is here to help you navigate pregnancy with confidence and peace of mind.
                            </li>
                            <li>
                                From prenatal care to delivery, we're committed to providing you with guidance all the way through.
                            </li>
                            <li>
                                Discover the support and guidance you need to make your pregnancy journey a success.
                            </li>
                        </ul>

                        <br/>
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  .red {
    color: red;
  }
`;

export default MyComponent;
