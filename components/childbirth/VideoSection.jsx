import React from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "../Img";
import {Col, Container, Row} from "react-bootstrap";
import Button from "../Button";
import Title from "../Title";
import SubTitle from "../SubTitle";
import BoxImageWithText from "../BoxImageWithText";
import VideoBox from "../VideoBox";


const ParentingTools = ({title, sub , data}) => {

    const getData = {data};

    return (
        <StyledComponent  className={`parenting-tools pt-160 pb-160 `}>
            <Container>
                <Row>
                    <Col md={12}>
                        <SubTitle small_text_color={'#FFFFFF'}
                                  margin={'0 0 40px 0'}
                                  small_text={sub ? sub : 'Parenting Tools'}
                        />
                        <Title color={'#FFFFFF'}
                               text={title ? title: 'Give our parenting tools a try!'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'} />

                    </Col>

                    {getData?.data?.videos && getData?.data?.videos.length > 0 &&
                        getData?.data?.videos.map(element => (
                            <Col sm={4}>
                                <VideoBox
                                    image={element?.thumb}
                                    duration={element?.duration}
                                    title={element?.title}
                                    subtitle={element?.short_desc}
                                />
                            </Col>
                        ))}




                    <Col sm={12}>
                        <div className="video-btn">
                            <Button width={'auto'} src={'#'} margin={'40px 0 0 0'} text={'Learn More'}
                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'} />
                        </div>

                    </Col>




                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  background: url("images/static/greenbg.svg");
  background-repeat: no-repeat;
  background-size: cover;

  .video-btn{
    display: flex;
    justify-content: center;
    display: none;
  }

`;

export default ParentingTools;
