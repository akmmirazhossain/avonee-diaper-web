import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import Title from "../Title";

const MyComponent = ({data, sub, title}) => {
const getData = {data}
    return (
        <StyledComponent className={'pb-160'}>
            <Container>
                <Row>
                    <Col sm={12}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={sub ? sub : 'Trimester by Trimester'}/>
                        <Title color={'#32355D'}
                               text={title ? title : 'Keep track as you pass through </br> the pregnancy stages'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                        {/*<SubTitle*/}
                        {/*    small_text_color={'#18AEAE'}*/}
                        {/*    margin={'0 0 40px 0'} small_text={ sub ? sub : 'Trimester by Trimester'}*/}
                        {/*    text={ title ? title : 'Keep track as you pass through </br> the pregnancy stages'}*/}
                        {/*    color={'#32355D'}*/}
                        {/*/>*/}
                    </Col>

                    {getData?.data && getData?.data?.length > 0 &&
                        getData?.data?.map(element => (
                            <Col sm={3}>
                                <BoxImageWithText
                                    text={element?.listing?.title}
                                    image={element?.listing?.thumb}
                                    titleColor={'#32355D'}
                                    paddingTop={'calc(220 / 270 * 100%)'}
                                    radius={'10px'}
                                    link={`pregnancy-tools-calendar/${element?.post_name}`}
                                    no_modal

                                />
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