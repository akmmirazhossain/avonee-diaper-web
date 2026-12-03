import React, {useState} from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "./Img";
import {Col, Container, Row} from "react-bootstrap";
import Title from "./Title";
import SubTitle from "./SubTitle";
import PopupSizeCalculator from "./products/PopupSizeCalculator";
import reactHtmlParser from "react-html-parser";


const ProductBoxListIicon = ({data,title, sub,padding , image }) => {

    const [show_s, setShow_s] = useState(false);
    const handleClose_s = () => setShow_s(false);
    const handleShow_s = () => setShow_s(true);
    return (
        <StyledComponent className={`believe ${padding ? padding : 'pt-160 pb-160'}  `}>

            <Container>
                <Row>
                    <Col md={12} className={''}>
                        <SubTitle small_text_color={'#18AEAE'} margin={'0 0 40px 0'}
                                  small_text={sub ? sub : 'Why Our Products'}/>

                        <Title color={'#32355D'}
                               text={title ? title : 'We use responsibly sourced materials and manufacturing processes to minimize our environmental impact, without compromising the quality of our products.'}
                               margin={'0px 0 40px 0'}
                               fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col md={7} className={'pl-0 position-relative'}>
                        <div className="reveal">
                            <div className="image-wrapper">
                                <Img src={image}/>
                            </div>
                        </div>

                    </Col>


                    <Col md={5}>
                        <div className="list-icon">
                            <ul>

                                {data && data.length > 0 &&
                                    data.map(element => (
                                        <li>
                                            <div className="icon">
                                                <img src={element?.logo} alt=""/>
                                            </div>
                                            <div className="content">
                                                <h3>{element?.title} </h3>
                                                <p>{element?.subtitle}</p>
                                            </div>
                                        </li>
                                    ))}


                            </ul>
                        </div>
                    </Col>
                </Row>
            </Container>
        </StyledComponent>
    );
};

const StyledComponent = styled.section`
  .reveal {
    height: 100%;
  }

  .image-wrapper {
    padding-top: calc(600 / 768 * 100%);
    position: relative;
    height: 100%;

    .global-image {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }

  .list-icon {
    display: flex;
    height: 100%;
    align-items: center;
    position: relative;
    left: -70px;

    li {
      display: flex;
      align-items: center;
      margin-bottom: 40px;

      &:last-child {
        margin-bottom: 0;
      }

      .icon {
        margin-right: 30px;
        height: 80px;
        width: 80px;
        flex: 0 0 80px;
        position: relative;
        img{
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          object-fit: cover;
          width: 100%;
          height: 100%;
        }
      }

      .content {
        h3 {
          font-size: 28px;
          font-weight: bold;
          line-height: 24px;
          color: #18AEAE;
          margin-bottom: 10px;
          font-family: "Baloo Chettan 2";
        }

        p {
          font-size: 16px;
          font-weight: 500;
          color: #32355D;
        }
      }
    }
  }
  
  
  @media(max-width: 992px){
    .pl-0{
      padding-left: 15px !important;
    }
    .col-md-7 , .col-md-5{
      max-width: 100%;
      flex: 0 0 100%;
    }
    .list-icon{
     left: 0; 
      //margin-top: 40px;
      padding-top: 40px;
    }
    .image-wrapper{
      .global-image{
        border-radius: 10px;
      }
    }
  }
  @media(max-width: 767px){
   
    .list-icon{
      padding-bottom: 20px;
      .icon{
        height: 75px !important;
        width: 75px !important;
        margin-right: 15px !important;
        flex: 0 0 75px !important;

        img{
        
        }
      }
      .content{
        h3{
          font-size: 18px !important;
          line-height: 20px !important;
          margin-bottom: 5px !important;
        }
        p{
          font-size: 14px !important;
          line-height: 18px !important;
        }
      }
    }
    
  }
`;

export default ProductBoxListIicon;
