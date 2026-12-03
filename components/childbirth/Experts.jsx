import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import reactHtmlParser from "react-html-parser";
import Title from "../Title";

const MyComponent = ({title, sub , data, des}) => {

    const getData = {data}


    return (
        <StyledComponent className={'pt-160 '}>
            <Container>
                <Row>
                    <Col sm={12}>

                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={sub ? sub : 'Our Childbirth Experts'}/>
                        <Title color={'#32355D'}
                               text={title ? title : 'Certified doctors </br> who can guide you'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                    </Col>

                    {getData?.data?.experts && getData?.data?.experts.length > 0 &&
                        getData?.data?.experts.map(element => (
                            <Col sm={4}>
                                <BoxImageWithText des={element?.description}
                                    contentMargin={'10px 0 0 0'}
                                    text={element?.title}
                                    designation={element?.subtitle}
                                    image={element?.image}
                                    paddingTop={'calc(370 / 370 * 100%)'}
                                    radius={'10px'}
                                    expert />
                            </Col>
                        ))}

                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section
    `
    `;
export default MyComponent;