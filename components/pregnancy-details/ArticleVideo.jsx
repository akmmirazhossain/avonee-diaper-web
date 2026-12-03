import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Row} from "react-bootstrap";
import {Img} from "../Img";
import ModalVideo from "react-modal-video";
import 'react-modal-video/css/modal-video.min.css'
const MyComponent = ({
                         title,
                         shortdesc,
                         image,
                         link
                     }) => {

    let [open, setOpen] = useState(false);
    let [videoId, setVideo] = useState('');

    let handelOpen = (open, id) => {
        setOpen(open);
        setVideo(id);
    };


    return (



        <StyledComponent className={'details-video'}>
            <ModalVideo channel='youtube' isOpen={open} videoId={videoId} onClose={() => handelOpen(false, link ?link :'')}/>

            <Container>
                <Row>
                    <Col className={'p-0'}>
                        <div className="details-video__content">
                            <h2>{title}</h2>
                            <p>{shortdesc}</p>
                            <div className="details-video__content__image">

                                <a onClick={() => handelOpen(true, link ? link :`dPZvXVhPVSc`) }/>
                                <div className="reveal">
                                    <Img src={image} radius={'20px'}/>
                                </div>
                                <div className="details-video__content__image__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="62" height="63" viewBox="0 0 62 63">
                                        <ellipse id="Ellipse_395" data-name="Ellipse 395" cx="31" cy="31.5" rx="31" ry="31.5" fill="#fff"/>
                                        <ellipse id="Ellipse_396" data-name="Ellipse 395" cx="31" cy="31.5" rx="0" ry="0" fill="#18AEAE"/>
                                        <path id="Polygon_1" data-name="Polygon 1" d="M7.711,2.5a2,2,0,0,1,3.328,0l5.638,8.457a2,2,0,0,1-1.664,3.109H3.737a2,2,0,0,1-1.664-3.109Z" transform="translate(40.063 22.75) rotate(90)" fill="#ff6f96"/>
                                    </svg>
                                </div>


                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
  .details-video {
    &__content {
      h2 {
        margin: 40px 0 40px 0;
        font-size: 36px;
        line-height: 44px;
        font-weight: 600;
        color: #32355D;
        font-family: "Noto Sans";
      }

      p {
        color: #32355D;
      }

      &__image {
        position: relative;
        padding-top: calc(440 / 870 * 100%);
        margin: 40px 0 40px 0;

        img {

        }

        &__icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          svg{
            #Ellipse_396,path{
              transition: 0.7s all ease;
            }
          }
    

        }

        a {
          position: absolute;
          height: 100%;
          width: 100%;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          z-index: 2;
          cursor: pointer;
        }
        &:hover {

          .details-video__content__image__icon {
            svg {
              path {
                fill: white;
              }

              #Ellipse_396 {
                rx: 31px;
                ry: 31.5px;
              }
            }
          }
        }
      }
    }
  
  }
  
`;

export default MyComponent;