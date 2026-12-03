import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import BoxImageWithText from "../BoxImageWithText";
import Button from "../Button";

const MyComponent = ({data}) => {

    const getData = {data}


    return (
        <StyledComponent className={'stories pb-160'}>
            <Container>
                <Row>

                    {
                        getData?.data && getData?.data.length > 0 &&
                        getData?.data.map((e) => {
                            return (

                                <Col md={4}>
                                    <BoxImageWithText text={e?.listing?.title}
                                                      image={e?.listing?.thumb}
                                                      titleColor={'#32355D'}
                                                      paddingTop={'calc(330 / 555 * 100% )'}
                                                      titleMargin={'0 0 50px 0'}
                                                      contentPadding={'0 28px 20px 28px'}
                                                      breadcome={e?.listing?.date}
                                                      sectionBorder={'10px'}
                                                      backGround={'#FFFFFF'}
                                                      singleBorder={'10px'}
                                                      link={`parent-stories/${e?.post_name}`}
                                                      no_modal
                                                      multitext
                                    />
                                </Col>

                            );
                        })

                    }
                    {/*<Col md={4}>*/}
                    {/*    <BoxImageWithText image={'/images/home/stories.jpg'}*/}
                    {/*                      text={'One of the best days I spent with the apple of my eyes'}*/}
                    {/*                      titleColor={'#32355D'}*/}
                    {/*                      paddingTop={'calc(330 / 555 * 100% )'}*/}
                    {/*                      titleMargin={'0 0 50px 0'}*/}
                    {/*                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                      breadcome={'Parent\'s Story / 3rd November, 2022'}*/}
                    {/*                      sectionBorder={'10px'}*/}
                    {/*                      backGround={'#FFFFFF'}*/}
                    {/*                      singleBorder={'15px'}*/}
                    {/*                      multitext*/}
                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col md={4}>*/}
                    {/*    <BoxImageWithText image={'/images/home/stories.jpg'}*/}
                    {/*                      text={'One of the best days I spent with the apple of my eyes'}*/}
                    {/*                      titleColor={'#32355D'}*/}
                    {/*                      paddingTop={'calc(330 / 555 * 100% )'}*/}
                    {/*                      titleMargin={'0 0 50px 0'}*/}
                    {/*                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                      breadcome={'Parent\'s Story / 3rd November, 2022'}*/}
                    {/*                      sectionBorder={'10px'}*/}
                    {/*                      backGround={'#FFFFFF'}*/}
                    {/*                      singleBorder={'15px'}*/}
                    {/*                      multitext*/}
                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col md={4}>*/}
                    {/*    <BoxImageWithText image={'/images/home/stories.jpg'}*/}
                    {/*                      text={'One of the best days I spent with the apple of my eyes'}*/}
                    {/*                      titleColor={'#32355D'}*/}
                    {/*                      paddingTop={'calc(330 / 555 * 100% )'}*/}
                    {/*                      titleMargin={'0 0 50px 0'}*/}
                    {/*                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                      breadcome={'Parent\'s Story / 3rd November, 2022'}*/}
                    {/*                      sectionBorder={'10px'}*/}
                    {/*                      backGround={'#FFFFFF'}*/}
                    {/*                      singleBorder={'15px'}*/}
                    {/*                      multitext*/}
                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col md={4}>*/}
                    {/*    <BoxImageWithText image={'/images/home/stories.jpg'}*/}
                    {/*                      text={'One of the best days I spent with the apple of my eyes'}*/}
                    {/*                      titleColor={'#32355D'}*/}
                    {/*                      paddingTop={'calc(330 / 555 * 100% )'}*/}
                    {/*                      titleMargin={'0 0 50px 0'}*/}
                    {/*                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                      breadcome={'Parent\'s Story / 3rd November, 2022'}*/}
                    {/*                      sectionBorder={'10px'}*/}
                    {/*                      backGround={'#FFFFFF'}*/}
                    {/*                      singleBorder={'15px'}*/}
                    {/*                      multitext*/}
                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col md={4}>*/}
                    {/*    <BoxImageWithText image={'/images/home/stories.jpg'}*/}
                    {/*                      text={'One of the best days I spent with the apple of my eyes'}*/}
                    {/*                      titleColor={'#32355D'}*/}
                    {/*                      paddingTop={'calc(330 / 555 * 100% )'}*/}
                    {/*                      titleMargin={'0 0 50px 0'}*/}
                    {/*                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                      breadcome={'Parent\'s Story / 3rd November, 2022'}*/}
                    {/*                      sectionBorder={'10px'}*/}
                    {/*                      backGround={'#FFFFFF'}*/}
                    {/*                      singleBorder={'15px'}*/}
                    {/*                      multitext*/}
                    {/*    />*/}
                    {/*</Col>*/}

                    {/*<Col md={12} className={'stories-btn'}>*/}
                    {/*    <Button width={'auto'} src={'#'} margin={'80px 0 0'} text={'Load More'}*/}
                    {/*            hoverBackground={'#004195'} borderColor={'#FF6F96'}*/}
                    {/*            color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}*/}
                    {/*            fontWeight={'bold'} letterSpacing={'0'}/>*/}
                    {/*</Col>*/}
                </Row>
            </Container>
        </StyledComponent>
    );
};
const StyledComponent = styled.section
    `
      .stories-btn {
        display: flex;
        justify-content: center;
      }

      padding-top: 120px;
      @media (max-width: 767px) {
        padding-top: 80px;
      }


    `;
export default MyComponent;