import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import reactHtmlParser from "react-html-parser";
import Title from "../Title";

const MyComponent = ({ title , subtitle ,  data}) => {
    const getData = {data}

    return (
        <StyledComponent className={'pb-160 pt-160'}>
            <Container>
                <Row>
                    <Col sm={12}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'} small_text={subtitle ?subtitle : 'Pregnancy Tools'}/>
                        <Title color={'#32355D'}
                               text={title ? title : `Let us help you make the most </br> of this incredible experience.` }
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>
                        {/*Fontsize decreased 40px to 30px - Arif*/}

                    </Col>


                    {getData?.data?.list && getData?.data?.list.length > 0 &&
                        getData?.data?.list.map(element => (
                            <Col sm={3}>
                                <BoxImageWithText
                                    text={element?.text}
                                    image={element?.image}
                                    titleColor={'#32355D'}
                                    paddingTop={'calc(220 / 270 * 100%)'}
                                    radius={'10px'}
                                    link={element?.link}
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
        @media(max-width: 992px) and (min-width: 768px){
          .col-sm-3{
            max-width: 50%;
            flex: 0 0 50%;
          }
        }
    `;
export default MyComponent;