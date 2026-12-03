import React, {useEffect, useState} from 'react';
import styled from "styled-components";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {Img} from "../Img";
import {hover} from '../../styles/globalStyleVars'
import {Col, Container, Row} from "react-bootstrap";
import Button from "../Button";
import Title from "../Title";
import ReactHtmlParser from "react-html-parser";
import reactHtmlParser from "react-html-parser";
import SubTitle from "../SubTitle";
import {useRouter} from "next/router";


const MissionVision = ({
                           data,
                           img,
                           title,
                           des,
                           margin,
                           missionTitle,
                           missionSubtitle,
                           visionSubtitle,
                           visionTitle,
                           promisetitle,
                           promisesubtitle
                       }) => {

    const getData = {data}
    const router = useRouter();


    const [overflow, setOverflow] = useState(0)
    useEffect(() => {
        if (window.innerWidth > 776) {
            if (document.querySelector('.mission-vision__single')) {
                setOverflow(document.querySelector('.mission-vision__single')?.clientHeight)
                window.addEventListener('load', () => {
                    if (window.innerWidth > 900) {
                        setOverflow(document.querySelector('.mission-vision__single')?.clientHeight)
                    }
                })
                window.addEventListener('resize', () => {
                    if (window.innerWidth > 900) {
                        setOverflow(document.querySelector('.mission-vision__single')?.clientHeight)
                    }
                })
            }
        }

    })
    return (
        <StyledComponent className={`believe  pb-160 ${margin ? margin : ''}`}>

            <div className='mission-vision' style={{height: overflow + 'px', marginTop: overflow + 'px'}}>
                <Container>
                    <Row className='anim-parent' style={{marginTop: -(overflow / 2) + 'px'}}>

                        <Col className={` fade-up`}
                             md={4}>
                            <div className="mission-vision__single">
                                <div className="fixed">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="242.194" height="164.439"
                                         viewBox="0 0 242.194 164.439">
                                        <g id="Group_17475" data-name="Group 17475"
                                           transform="translate(10412 -2006.999)">
                                            <path id="Path_8091" data-name="Path 8091"
                                                  d="M204.448,107.16c-14.219,10-27.477,19.189-44.386,24.2a123.461,123.461,0,0,1-16.455,3.671c5.152-5.657,10.17-11.42,15.131-17.249C171.485,102.8,183.779,87.485,195.8,71.919c4.683-6.065.922-15.881-5.087-19.4-7.252-4.242-14.781-1.054-19.4,5.087q-16.477,21.923-33.627,43.338-8.468,10.531-16.908,21.082c-.106.133-.221.27-.329.4.764-4.6,1.4-9.218,2.158-13.691,1.723-10.115,3.528-20.213,5.255-30.326,3.453-20.229,7.789-40.371,10.858-60.654,1.134-7.5-1.889-15.122-9.824-17.3-7.035-1.934-15.671,2.37-17.3,9.824-4.493,20.526-7.351,41.555-10.635,62.305-1.519,9.6-2.864,19.224-4.2,28.85-1.643-5.323-3.328-10.634-4.874-15.987C86.92,68.245,83.637,50.378,78.307,33.332a13.936,13.936,0,0,0-15.249-9.954c-6.106.918-12.948,6.711-12.05,13.649,2.431,18.8,8.462,37.782,14.738,55.634,3.021,8.592,6.192,17.124,9.9,25.443.44.984.892,2.01,1.365,3.055a56.622,56.622,0,0,1-9.022-9.208C57.876,98.916,52.54,83.091,41.554,70.666c-4.591-5.193-11.775-.56-12.386,5.131-2.135,19.929,7.233,40.243,19.3,55.68C62.1,148.927,81.616,158.934,103.3,162.525c39.95,6.62,88.736-3.8,118.124-33.362,10.858-10.92-3.6-31.408-16.976-22"
                                                  transform="translate(-10395.04 2007)" fill="#cfeffb"/>
                                            <path id="Path_8092" data-name="Path 8092"
                                                  d="M123.232,49.449c-1.019-9-15.263-9.1-14.233,0a121.486,121.486,0,0,1,.491,22.868C100.269,66.7,91,61.18,81.615,55.831a7.188,7.188,0,0,0-10.707,6.146q-.131,9.149-.262,18.3c-.017,1.234.259,5.9.325,9.5a230.366,230.366,0,0,0-25.189-13.63c-5.188-2.4-10.107.54-10.708,6.146-.716,6.663-1.67,13.279-2.81,19.869L10.564,89.6A7.078,7.078,0,0,0,.014,95.656c-.1,10.651.319,21.442,2.275,31.931.821,4.394,7.871,4.285,8.773,0a138.29,138.29,0,0,0,2.553-19.959L33.8,119.423c3.736,2.185,9.468.3,10.4-4.231,1.513-7.341,2.748-14.719,3.767-22.131A230.065,230.065,0,0,1,70.7,106.528a6.94,6.94,0,0,0,7.182,0c5.6-3.9,6.682-9.01,6.847-15.574.141-5.555.213-11.115.273-16.673,8.922,5.215,17.8,10.508,26.578,15.968,3.6,2.24,9.689.271,10.454-4.253a129.716,129.716,0,0,0,1.2-36.547"
                                                  transform="translate(-10412 2032.069)" fill="#5ed3ff"/>
                                        </g>
                                    </svg>

                                </div>
                                <h4>{reactHtmlParser(promisetitle)}</h4>
                                <p>{reactHtmlParser(promisesubtitle)}</p></div>
                        </Col>

                        <Col className={` fade-up`}
                             md={4}>
                            <div className="mission-vision__single">
                                <div className="fixed">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="247.14" height="216.295"
                                         viewBox="0 0 247.14 216.295">
                                        <g id="Group_16692" data-name="Group 16692" transform="translate(10591 -1737)">
                                            <path id="Path_8093" data-name="Path 8093"
                                                  d="M242.922,203.62q1.5-53.319,3.1-106.639c.275-8.727.614-17.457.792-26.188.155-7.595,1.265-15.973-1.7-23.163-6.26-15.167-27.991-17.826-41.971-21.742A739.514,739.514,0,0,0,110.029,5.965C93.888,3.617,77.645,1.757,61.372.607,53.64.059,45.012-1.181,38.03,2.976,30.292,7.584,27.863,15.945,25.255,24.024,13.87,59.279,3.1,96.653.051,133.72c-.588,7.129,3.963,12.789,10.928,14.134,8.761,1.694,16.347-.307,25.211-.358a4.041,4.041,0,0,0,3.654-2.346,15.8,15.8,0,0,0,6.129-6.394c5.111-9.9,7.568-20.719,13.548-30.36a122.868,122.868,0,0,1,21.5-26.352C97.919,66.758,117.4,60.986,138.982,69.9c43.03,17.773,56.695,69.775,36.345,109.234-2.912,5.648-1.061,12.545,3,17.294a12.823,12.823,0,0,0,7.012,5.74c12.491,4.382,24.987,8.735,37.425,13.263,8.149,2.966,19.882-1.892,20.161-11.812"
                                                  transform="translate(-10591 1737)" fill="#e56d27"/>
                                            <g id="Group_16691" data-name="Group 16691"
                                               transform="translate(-10521.427 1764.448)">
                                                <path id="Path_8094" data-name="Path 8094"
                                                      d="M69.5,67.576a14.413,14.413,0,0,0-9.641-8.614,17.256,17.256,0,0,0-8.571-.111,25.072,25.072,0,0,0-4.779,2.037,14.358,14.358,0,0,0-6,6.389,13.583,13.583,0,0,0-1.9,3.015,12.243,12.243,0,0,0-1.681,6.215,9.259,9.259,0,0,0,1.061,4.745,12.135,12.135,0,0,0,7.979,7.129,22.821,22.821,0,0,0,5.989.71c.085.013.162.041.249.053a7.684,7.684,0,0,0,4.069,0,11.383,11.383,0,0,0,5.693-1.817,16.057,16.057,0,0,0,8.818-14.019A11.213,11.213,0,0,0,69.5,67.576"
                                                      transform="translate(-36.918 24.175)" fill="#e6aa87"/>
                                                <path id="Path_8095" data-name="Path 8095"
                                                      d="M87.627,53.815a12.418,12.418,0,0,0-1.981-6.2,16.744,16.744,0,0,0-5.985-5.985A20.589,20.589,0,0,0,75.1,39.709l-4.423-.594a1.822,1.822,0,0,0-.631.017,12.477,12.477,0,0,0-6.383,1.427,12.408,12.408,0,0,0-5.333,3.428,12.429,12.429,0,0,0-2.947,4.125A17.88,17.88,0,0,0,53.686,68.6,17.646,17.646,0,0,0,77.8,74.454a18.912,18.912,0,0,0,7.832-9.984,16.926,16.926,0,0,0,1.7-4,12.627,12.627,0,0,0,.3-6.652"
                                                      transform="translate(-24.26 7.134)" fill="#e6aa87"/>
                                                <path id="Path_8096" data-name="Path 8096"
                                                      d="M61.677,39.705c-.075-.156-.149-.313-.224-.469a12.557,12.557,0,0,0-7.523-5.786,12.914,12.914,0,0,0-9.7,1.268c-.156.1-.311.192-.465.288-3.773,2.331-6.758,6.694-6.487,11.305.288,4.889-.876,9.509,1.734,14.078a11.483,11.483,0,0,0,12.668,5.629c3.837-1,7.953-4.809,7.793-9.136a29.7,29.7,0,0,1,2.2-3.961c2.8-3.956,1.924-9.193,0-13.216"
                                                      transform="translate(-36.616 1.785)" fill="#e6aa87"/>
                                                <path id="Path_8097" data-name="Path 8097"
                                                      d="M73.08,18.419c-3.643-3.234-7.947-4.683-12.768-3.375a13.267,13.267,0,0,0-8.707,17.425c.279,1.724.5,3.49.918,5.179a9.654,9.654,0,0,0,11.524,7.419c4.082-.778,6.677-4.736,9.006-8.2a12.588,12.588,0,0,0,3.635-7.421c.526-3.909-.53-8.29-3.609-11.025"
                                                      transform="translate(-24.679 -14.565)" fill="#e6aa87"/>
                                                <path id="Path_8098" data-name="Path 8098"
                                                      d="M103.471,34.638a19.148,19.148,0,0,1-5.456,13.725c-7.6,7.706-19.974,6.4-26.608-1.342a11.837,11.837,0,0,1-1.474-1.983c-.211-.332-.437-.646-.633-1a17.066,17.066,0,0,1-1.76-4.8,16.575,16.575,0,0,1-.443-4.359,18.647,18.647,0,0,1,5.2-12.453c4.3-4.632,11.944-6.831,18-4.93a18.378,18.378,0,0,1,13.175,17.136"
                                                      transform="translate(-10.227 -12.571)" fill="#e6aa87"/>
                                                <path id="Path_8099" data-name="Path 8099"
                                                      d="M119.426,37.978q-.8-1.9-1.6-3.8a15.988,15.988,0,0,0-5.7-5.7l-.367-.247a14.853,14.853,0,0,0-15.314,0c-.122.083-.247.166-.369.247a12.024,12.024,0,0,0-4.461,4.1,7.956,7.956,0,0,0-2.045,3.509,12,12,0,0,0-1.37,6.127q.286,2.112.569,4.227.8,1.9,1.6,3.8a12.02,12.02,0,0,0,4.1,4.463,7.939,7.939,0,0,0,3.507,2.045,11.978,11.978,0,0,0,6.127,1.368q2.114-.283,4.227-.567,1.9-.8,3.8-1.6a12,12,0,0,0,4.463-4.1,7.95,7.95,0,0,0,2.045-3.507,11.982,11.982,0,0,0,1.368-6.127Z"
                                                      transform="translate(8.428 -4.359)" fill="#e6aa87"/>
                                                <path id="Path_8100" data-name="Path 8100"
                                                      d="M113.22,53.82c-4.144-8.183-14.258-11.537-22.812-9.264A22.843,22.843,0,0,0,74.7,60.076c-2.6,8.731,1.408,18.045,8.92,22.833a21.145,21.145,0,0,0,21.113.567A20.019,20.019,0,0,0,114.767,66.9,18.406,18.406,0,0,0,113.22,53.82"
                                                      transform="translate(-4.202 11.348)" fill="#e6aa87"/>
                                                <path id="Path_8101" data-name="Path 8101"
                                                      d="M85.778,67.75a14.552,14.552,0,0,0-20.581,0,10.929,10.929,0,0,0-3.01,4.683,10.974,10.974,0,0,0-1.253,5.607C61.1,81.8,62.34,85.708,65.2,88.331a14.552,14.552,0,0,0,20.581,0,10.918,10.918,0,0,0,3.01-4.683,10.972,10.972,0,0,0,1.253-5.608c-.17-3.763-1.406-7.666-4.263-10.29"
                                                      transform="translate(-15.682 28.709)" fill="#e6aa87"/>
                                            </g>
                                        </g>
                                    </svg>

                                </div>
                                <h4>{reactHtmlParser(visionTitle)}</h4>
                                <p>{reactHtmlParser(visionSubtitle)}</p>
                            </div>
                        </Col>


                        <Col className={` fade-up`}
                             md={4}>
                            <div className="mission-vision__single">
                                <div className="fixed">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="219.152" height="237.506"
                                         viewBox="0 0 219.152 237.506">
                                        <g id="Group_16693" data-name="Group 16693"
                                           transform="translate(-3.317 -1617.402)">
                                            <path id="Path_8102" data-name="Path 8102"
                                                  d="M219.083,162.293c-.9-16.243-9.751-27.215-21.785-34.4,16.041-20.534,27.422-46.877,13.065-68.832-17.248-26.375-51.315-24.838-77.858-13.627a50.524,50.524,0,0,0,1.6-17.152C131.347-1.816,97.229-6.688,76.077,7.979,40.267,32.813,14.968,74.466,5.255,116.525.381,137.634-2.612,161.972,3.171,183.21c6.588,24.2,26.108,37.559,48.871,44.944,40.829,13.246,89.233,13.879,127.409-7.615,20.655-11.631,41.044-32.746,39.632-58.245"
                                                  transform="translate(3.316 1617.402)" fill="#6f5db1"/>
                                            <path id="Path_8103" data-name="Path 8103"
                                                  d="M114.574,67.4c-8.315,27.4-45.148-15.672-55.565-20.965-17.5-8.89-34.665,5.891-43.744,19.839-2.437,3.744,2.629,9.323,6.421,6.421,9.861-7.542,21.6-19.085,33.487-8.285,8.91,8.1,15.539,16.816,26.468,22.616,19.014,10.094,43.91,9.342,50.671-14.736,3.208-11.433-14.305-16.2-17.737-4.89"
                                                  transform="translate(20.183 1667.837)" fill="#d5ccf6"/>
                                        </g>
                                    </svg>
                                </div>
                                <h4>{reactHtmlParser(missionTitle)}</h4>
                                <p>{reactHtmlParser(missionSubtitle)}</p></div>
                        </Col>


                    </Row>
                </Container>

            </div>
            <div className="texts-section">
                <Container>
                    <Row>
                        <Col>

                            <SubTitle small_text_color={'#FFFFFF'} margin={'0 0 40px 0'} small_text={getData?.data?.subtitle ? getData?.data?.subtitle : ' '}/>

                            <Title color={'#32355D'}
                                   text={getData?.data?.title ? getData?.data?.title : '' }
                                   margin={'0px 0 40px 0'}
                                   fontSize={'30px'} fontWeight={'bold'} lineHeight={'40px'}/>

                        </Col>

                    </Row>


                    <Row className='texts-section__repeat-text anim-parent'>

                        {getData?.data?.list && getData?.data?.list.length > 0 &&
                            getData?.data?.list.map(element => (
                                <Col className={` fade-up`} key={element?.id} md={4}>
                                    <h4>{element?.title}</h4>
                                    <p>{reactHtmlParser(element?.subtitle)}</p>
                                </Col>
                            ))}
                    </Row>
                </Container>

            </div>


        </StyledComponent>
    );
};

const StyledComponent = styled.section`

  position: relative;
  background: url("images/about/mission.jpg");
  background-color: #18AEAE;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: bottom right;

  .mission-vision {
    //background-color: #221F1F;
    position: relative;

    .container {
      position: relative;
    }

    .row {
      //margin: -320px auto 0 auto;
      position: absolute;
      margin-right: 0;
      //left: 0;
      //right: 0;
    }

    &__single {
      padding: 30px;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
      background-color: #FFFFFF;
      min-height: 100%;
      position: relative;
      border-radius: 16px;

      overflow: hidden;

      .fixed {
        position: absolute;

        svg {
          opacity: 0.3;
        }
      }

      h4 {
        font-size: 28px;
        font-weight: bold;
        line-height: 36px;
        margin-bottom: 40px;
        font-family: "Baloo Chettan 2";
      }

      p {
        font-size: 16px;
        line-height: 22px;
        color: #32355D;
      }


    }

    .col-md-4 {
      &:first-child {
        .fixed {
          bottom: 0;
          right: -90px;
          transform: rotate(-47deg);
        }
      }

      &:nth-of-type(2) {
        .fixed {
          top: -60px;
          right: -7px;
        }
      }

      &:last-child {
        .fixed {
          bottom: -100px;
          left: -78px;
        }
      }
    }
  }


  .texts-section {
    //background-color: #221F1F;
    position: relative;

    h2 {
      font-size: 32px;
      line-height: 36px;
      color: #ffffff;

      span {
        color: ${hover};
      }
    }

    &__repeat-text {
      .col-md-4 {
        margin-bottom: 40px;

        &:nth-last-child(1) {
          margin-bottom: 0;
        }

        &:nth-last-child(2) {
          margin-bottom: 0;
        }

        &:nth-last-child(3) {
          margin-bottom: 0;
        }
      }

      h4 {
        font-size: 28px;
        font-weight: bold;
        color: #ffffff;
        line-height: 36px;
        margin-bottom: 20px;
        font-family: "Baloo Chettan 2";
      }

      p {
        font-size: 16px;
        color: #ffffff;
      }
    }

  }


  @media(min-width: 1550px){
    .mission-vision__single{
      min-height: 250px;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
    }
  }
  @media(min-width: 992px){
    .mission-vision{
      height: 230px;
    }
  }
  @media (max-width: 767px) {
    padding-top: 80px;
    .texts-section__repeat-text{
      .col-md-4{
        margin-bottom: 20px !important;
        &:last-child{
          margin-bottom: 0;
        }
      }
    }
    .mission-vision {
      position: relative;
      height: auto !important;
      margin-bottom: 80px;

      .col-md-4 {
        margin-bottom: 20px;

        &:last-child {
          margin-bottom: 0;
        }
      }

      .container {
        position: relative;
      }

      .row {
        //margin: -320px auto 0 auto;
        position: relative;
        left: unset;
        right: unset;
      }

      &__single {
        padding: 30px;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
        background-color: #FFFFFF;
        min-height: 100%;
        position: relative;
        border-radius: 16px;

        overflow: hidden;

        .fixed {
          position: absolute;

          svg {
            opacity: 0.3;
          }
        }

        h4 {
          font-size: 28px;
          font-weight: bold;
          line-height: 36px;
          margin-bottom: 40px;
        }

        p {
          font-size: 16px;
          line-height: 22px;
          color: #32355D;
        }


      }

      .col-sm-4 {
        &:first-child {
          .fixed {
            bottom: 0;
            right: -90px;
            transform: rotate(-47deg);
          }
        }

        &:nth-of-type(2) {
          .fixed {
            top: -60px;
            right: -7px;
          }
        }

        &:last-child {
          .fixed {
            bottom: -100px;
            left: -78px;
          }
        }
      }
    }

    .texts-section {
      //background-color: #221F1F;
      position: relative;

      h2 {
        font-size: 32px;
        line-height: 36px;
        color: #ffffff;

        span {
          color: ${hover};
        }
      }

      &__repeat-text {
        .col-sm-4 {
          margin-bottom: 20px;

          &:nth-last-child(1) {
            margin-bottom: 0px;

          }

          &:nth-last-child(2) {
            margin-bottom: 20px;

          }

          &:nth-last-child(3) {
            margin-bottom: 20px;
          }

        }

        h4 {
          font-size: 28px;
          font-weight: bold;
          color: #ffffff;
          line-height: 36px;
          margin-bottom: 20px;
        }

        p {
          font-size: 16px;
          color: #ffffff;
        }
      }

    }
  }
`;

export default MissionVision;
