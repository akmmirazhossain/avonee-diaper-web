import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import Title from "../Title";

const MyComponent = ({sub , title , data}) => {

    const getData = {data}

    return (
        <StyledComponent className={'pb-160'}>
            <Container>
                <Row>
                    <Col sm={12}>

                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={ sub ? sub : 'Nutrition'}/>
                        <Title color={'#32355D'}
                               text={ title ? title : 'Track your pregnancy as the </br> months progress'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>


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
                                    link={`pregnancy-tools-high-risk/${element?.post_name}`}
                                    no_modal

                                />
                            </Col>
                        ))}

                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'1 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/1.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'2 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/2.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'3 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/3.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'4 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/4.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'5 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/4.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}
                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'6 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/5.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}
                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'7 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/6.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}
                    {/*<Col sm={3}>*/}
                    {/*    <BoxImageWithText*/}
                    {/*        text={'8 Month Pregnant: Symptoms and Fetal Development'}*/}
                    {/*        image={'/images/spectrum/7.jpg'}*/}
                    {/*        titleColor={'#32355D'}*/}
                    {/*        paddingTop={'calc(220 / 270 * 100%)'}*/}
                    {/*        radius={'10px'}*/}
                    {/*        link={'pregnancy-tools-high-risk/1'}*/}


                    {/*    />*/}
                    {/*</Col>*/}


                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section
    `
    `;
export default MyComponent;