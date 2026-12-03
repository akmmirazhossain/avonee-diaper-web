import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import Title from "../Title";

const MyComponent = ({
    data, title, sub
                     }) => {
    const getData = {data}


    return (
        <StyledComponent className={'pb-160'}>
            <Container>
                <Row>
                    <Col sm={12}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={ sub ? sub : 'Month By Month'}/>
                        <Title color={'#32355D'}
                               text={title ? title : 'Keep track of your little one\'s </br> progress with our articles!'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                    </Col>

                    {
                        getData?.data && getData?.data.length > 0 &&
                        getData?.data.map((e) => {
                            return (
                                <Col sm={3}>
                                    <BoxImageWithText
                                        text={e.listing?.title}
                                        image={e.listing?.thumb}
                                        titleColor={'#32355D'}
                                        paddingTop={'calc(220 / 270 * 100%)'}
                                        radius={'10px'}
                                        link={`parenting-tools-baby/${e?.post_name}`}
                                        no_modal



                                    />
                                </Col>

                            );
                        })

                    }



                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section
    `
        padding-top: 80px;
    `;
export default MyComponent;