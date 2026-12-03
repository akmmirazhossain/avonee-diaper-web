import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";

const MyComponent = ({data, title}) => {

    const getData ={data}

    return (
        <StyledComponent className={'pb-160'}>
            <Container>
                <Row>
                    <Col sm={12}>
                        <SubTitle small_text={ title ? title : 'Well-Child Checkups'}
                                  small_text_color={'#18AEAE'}/>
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
                                    link={`parenting-tools-babies-under-spectrum/${element?.post_name}`}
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
      padding-top: 80px;

    
    `
export default MyComponent;