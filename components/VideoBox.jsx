import React, {useEffect, useState} from 'react';
import styled from "styled-components";
import {Img} from "./Img";
import ModalVideo from "react-modal-video";
import Link from "next/link";

const MyComponent = ({
                         link,
                         image,
                         duration,
                         title,
                         subtitle
                     }
) => {
    let [open, setOpen] = useState(false);
    let [videoId, setVideo] = useState('');

    let handelOpen = (open, id) => {
        setOpen(open);
        setVideo(id);
    };

    return (
        <StyledComponent className={'box-image'}>
            <ModalVideo channel='youtube' isOpen={open} videoId={videoId} onClose={() => handelOpen(false, '')}/>

            <div className="box-image__single" onClick={() => handelOpen(true, `dPZvXVhPVSc`) }>
                <Link legacyBehavior href={link ? link : 'javascript:void(0)'}><a></a></Link>
                <div className="box-image__single__image">
                    <Img src={image}/>

                    <div className="box-image__single__image__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="62" height="63" viewBox="0 0 62 63">
                            <ellipse id="Ellipse_395" data-name="Ellipse 395" cx="31" cy="31.5" rx="31" ry="31.5" fill="#fff"/>
                            <ellipse id="Ellipse_396" data-name="Ellipse 395" cx="31" cy="31.5" rx="0" ry="0" fill="#18AEAE"/>
                            <path id="Polygon_1" data-name="Polygon 1" d="M7.711,2.5a2,2,0,0,1,3.328,0l5.638,8.457a2,2,0,0,1-1.664,3.109H3.737a2,2,0,0,1-1.664-3.109Z" transform="translate(40.063 22.75) rotate(90)" fill="#ff6f96"/>
                        </svg>


                    </div>

                </div>

                <div className="box-image__single__content">
                    <p className={'duration'}>
                        {duration}
                    </p>
                    <h6>{title}</h6>
                    <p>{subtitle}.</p>
                </div>


            </div>
        </StyledComponent>
    );
};
const StyledComponent = styled.div`
  .box-image__single {
    position: relative;
    margin-bottom: 40px;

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

    &__image {
      position: relative;
      padding-top: calc(220 / 370 * 100%);
      border-radius: 10px;
      overflow: hidden;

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

    }

    &:hover {

      .box-image__single__image__icon {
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


      &__content {
      margin: 20px 0 0 0;

      .duration {
        font-size: 12px;
        line-height: 20px;
        color: #FFFFFF;
        font-weight: 500;

      }

      h6 {
        color: #ffffff;
        margin: 10px 0 10px 0;
      }

      p {
        color: #ffffff;
      }

    }


  }
`;

export default MyComponent;