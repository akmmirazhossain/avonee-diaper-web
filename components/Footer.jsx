import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { ApiServices } from "../pages/api/network/ApiServices";
import { wrapper } from "../pages/api/store";
import { Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import { hover } from "../styles/globalStyleVars";
import PopupSizeGuide from "./products/PopupSizeGuide";
import PopupSizeCalculator from "./products/PopupSizeCalculator";
import PopupPCalender from "./PopupPCalender";
import PopupWeightGain from "./PopupWeightGain";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../pages/api/redux/diapersize";
import { useRouter } from "next/router";
import PopupBabyGrowth from "./PopupBabyGrowth";

const MyComponent = (props) => {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const handleClose = () => {
    setShow(false);
    // setShow_s(true);
  };
  const handleCalcOpen = () => {
    setShow(false);
    setShow_s(true);
  };
  const handleShow = () => setShow(true);
  const [show_s, setShow_s] = useState(false);
  const handleClose_s = () => setShow_s(false);
  const handleShow_s = () => setShow_s(true);
  const [showCal, setShowCal] = useState(false);
  const handleCloseCal = () => setShowCal(false);
  const handleShowCal = () => setShowCal(true);

  const [show_w, setShow_w] = useState(false);
  const handleCloseWGT = () => setShow_w(false);
  const handleShowWGT = () => setShow_w(true);
  const [showbaby, setShowbaby] = useState(false);
  const handleClosebaby = () => setShowbaby(false);
  const handleShowbaby = () => setShowbaby(true);

  const dispatch = useDispatch();
  const getPost = useSelector((state) => state.diaperReducer);

  // api call
  useEffect(() => {
    if (!props.isServer) {
      let api_services = ApiServices.DIAPER_SIZE;
      dispatch(fetchData([api_services]));
    }
  }, [props.isServer, router]);

  const diaperSize = getPost?.posts?.[0]?.diaper_size;
  const diaperFilter = getPost?.posts?.[0]?.filter;
  const diaperList = getPost?.posts?.[0]?.list;

  return (
    <>
      <Footer className={"footer"}>
        <PopupSizeGuide
          show={show}
          handleClose={handleClose}
          handleCalcOpen={handleCalcOpen}
          data={diaperSize}
        />
        <PopupSizeCalculator
          show={show_s}
          handleClose={handleClose_s}
          weightFilter={diaperFilter}
          list={diaperList}
        />
        <PopupPCalender show={showCal} handleClose={handleCloseCal} />
        <PopupWeightGain show={show_w} handleClose={handleCloseWGT} />
        <PopupBabyGrowth show={showbaby} handleClose={handleClosebaby} />

        {/*re-use footer that's why similiar*/}
        <img
          className={"fixed-bg-1 desktop"}
          src="images/static/footer-bg.svg"
          alt=""
        />
        <img
          className={"fixed-bg-1 mobile"}
          src="images/static/fixed-bg-1-mobile.svg"
          alt=""
        />

        <div className="footer-top-bar">
          <Container>
            <Row>
              <Col md={{ span: 8, offset: 4 }}>
                <div className="flex">
                  <p className="text">আমাদের সম্পর্কে আরও জানুন</p>
                  <ul className="social">
                    <li>
                      <Link
                        legacyBehavior
                        href={"https://www.facebook.com/AvoneeBangladesh"}
                      >
                        <a target={"_blank"}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="40"
                            height="40"
                            viewBox="0 0 40 40"
                          >
                            <circle
                              id="Ellipse_93"
                              data-name="Ellipse 93"
                              cx="20"
                              cy="20"
                              r="20"
                              fill="#fff"
                            />
                            <circle
                              id="Ellipse_101"
                              data-name="Ellipse 93"
                              cx="20"
                              cy="20"
                              r="0"
                              fill="#FF6F96"
                            />
                            <path
                              id="Path_2112"
                              data-name="Path 2112"
                              d="M1208.509,107.025l.54-3.516h-3.373v-2.281a1.756,1.756,0,0,1,1.98-1.9h1.535V96.337a18.7,18.7,0,0,0-2.723-.238c-2.778,0-4.594,1.684-4.594,4.732v2.679h-3.088v3.516h3.088v8.5h3.8v-8.5Z"
                              transform="translate(-1184.388 -85.7)"
                              fill="#18aeae"
                            />
                          </svg>
                        </a>
                      </Link>
                    </li>
                    <li>
                      <Link
                        legacyBehavior
                        href={"https://www.instagram.com/avoneebangladesh/"}
                      >
                        <a target={"_blank"}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="40"
                            height="40"
                            viewBox="0 0 40 40"
                          >
                            <circle
                              id="Ellipse_92"
                              data-name="Ellipse 92"
                              cx="20"
                              cy="20"
                              r="20"
                              fill="#fff"
                            />
                            <circle
                              id="Ellipse_101"
                              data-name="Ellipse 93"
                              cx="20"
                              cy="20"
                              r="0"
                              fill="#FF6F96"
                            />
                            <g
                              id="Group_1420"
                              data-name="Group 1420"
                              transform="translate(9.795 10.61)"
                            >
                              <g
                                id="Group_1419"
                                data-name="Group 1419"
                                transform="translate(0 0)"
                              >
                                <path
                                  id="Path_2109"
                                  data-name="Path 2109"
                                  d="M1096.07,105.945a1.155,1.155,0,1,0,1.155,1.155A1.155,1.155,0,0,0,1096.07,105.945Z"
                                  transform="translate(-1081.007 -102.428)"
                                  fill="#18aeae"
                                />
                                <path
                                  id="Path_2110"
                                  data-name="Path 2110"
                                  d="M1083.906,108.605a4.851,4.851,0,1,0,4.852,4.851A4.857,4.857,0,0,0,1083.906,108.605Zm0,7.958a3.107,3.107,0,1,1,3.106-3.107A3.11,3.11,0,0,1,1083.906,116.563Z"
                                  transform="translate(-1073.975 -103.608)"
                                  fill="#18aeae"
                                />
                                <path
                                  id="Path_2111"
                                  data-name="Path 2111"
                                  d="M1083.713,119.325h-7.864a5.924,5.924,0,0,1-5.917-5.917v-7.865a5.924,5.924,0,0,1,5.917-5.916h7.864a5.922,5.922,0,0,1,5.916,5.916v7.865A5.923,5.923,0,0,1,1083.713,119.325Zm-7.864-17.844a4.069,4.069,0,0,0-4.063,4.063v7.865a4.069,4.069,0,0,0,4.063,4.063h7.864a4.068,4.068,0,0,0,4.063-4.063v-7.865a4.068,4.068,0,0,0-4.063-4.063Z"
                                  transform="translate(-1069.932 -99.628)"
                                  fill="#18aeae"
                                />
                              </g>
                            </g>
                          </svg>
                        </a>
                      </Link>
                    </li>
                    <li>
                      <Link
                        legacyBehavior
                        href={"https://www.linkedin.com/company/avonee-pants/"}
                      >
                        <a target={"_blank"}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="40"
                            height="40"
                            viewBox="0 0 40 40"
                          >
                            <circle
                              id="Ellipse_94"
                              data-name="Ellipse 94"
                              cx="20"
                              cy="20"
                              r="20"
                              fill="#fff"
                            />
                            <circle
                              id="Ellipse_101"
                              data-name="Ellipse 93"
                              cx="20"
                              cy="20"
                              r="0"
                              fill="#FF6F96"
                            />
                            <g id="Group_17484" data-name="Group 17484">
                              <path
                                id="Path_8290"
                                data-name="Path 8290"
                                className="cls-2"
                                d="M20.5,18.65a3.67,3.67,0,0,1,.27-.34,5.29,5.29,0,0,1,3.85-1.75,5,5,0,0,1,3.45,1.19,4.07,4.07,0,0,1,1.1,1.55,5.39,5.39,0,0,1,.51,2.38c0,2.62,0,5.25,0,7.87,0,.14,0,.16-.16.16H25.94c-.13,0-.18,0-.18-.17,0-2.21,0-4.43,0-6.64a3.84,3.84,0,0,0-.17-1.31,2.12,2.12,0,0,0-1.68-1.37,3,3,0,0,0-1.42.07,2.3,2.3,0,0,0-1.6,1.56,3.25,3.25,0,0,0-.18,1.07q0,3.31,0,6.63c0,.13,0,.16-.17.16-1.2,0-2.39,0-3.59,0-.11,0-.16,0-.15-.15s0-.21,0-.32V17c0-.24,0-.2.2-.2h3.31c.13,0,.17,0,.17.16,0,.5,0,1,0,1.51Z"
                                fill="#18aeae"
                              />
                              <path
                                id="Path_8291"
                                data-name="Path 8291"
                                className="cls-2"
                                d="M14.6,23.26v6.31c0,.12,0,.14-.15.14H10.76c-.12,0-.17,0-.16-.16V16.94c0-.11,0-.15.14-.15h3.7c.12,0,.16,0,.16.15Z"
                                fill="#18aeae"
                              />
                              <path
                                id="Path_8292"
                                data-name="Path 8292"
                                className="cls-2"
                                d="M10.32,12.57a2.29,2.29,0,1,1,2.3,2.3,2.28,2.28,0,0,1-2.3-2.3Z"
                                fill="#18aeae"
                              />
                            </g>
                          </svg>
                        </a>
                      </Link>
                    </li>

                    <li>
                      <Link
                        legacyBehavior
                        href={"https://www.youtube.com/@avoneepants"}
                      >
                        <a target={"_blank"}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="40"
                            height="40"
                            viewBox="0 0 40 40"
                          >
                            <circle
                              id="Ellipse_91"
                              data-name="Ellipse 91"
                              cx="20"
                              cy="20"
                              r="20"
                              fill="#fff"
                            />
                            <circle
                              id="Ellipse_101"
                              data-name="Ellipse 93"
                              cx="20"
                              cy="20"
                              r="0"
                              fill="#FF6F96"
                            />
                            <path
                              id="Path_2114"
                              data-name="Path 2114"
                              d="M1151.074,114.047a3.731,3.731,0,0,0-3.73-3.73h-9.538a3.73,3.73,0,0,0-3.73,3.73v4.439a3.73,3.73,0,0,0,3.73,3.73h9.538a3.731,3.731,0,0,0,3.73-3.73Zm-5.61,2.552-4.277,2.116c-.167.091-.737-.031-.737-.221V114.15c0-.193.575-.314.742-.218l4.095,2.227C1145.458,116.257,1145.639,116.505,1145.464,116.6Z"
                              transform="translate(-1122.876 -95.917)"
                              fill="#18aeae"
                            />
                          </svg>
                        </a>
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
        <div className="footer__top">
          <Container>
            <Row>
              <Col md={4}>
                <div className="footer__top__info">
                  <p className="phone">
                    <Link legacyBehavior href={"tel:+880 1977 416 666"}>
                      <a>+880 1977 416 666</a>
                    </Link>
                  </p>
                  <p className="email">
                    <Link
                      legacyBehavior
                      href={"mailto:avoneepantdiaper@gmail.com"}
                    >
                      <a>avoneepantdiaper@gmail.com</a>
                    </Link>
                  </p>
                  <p>
                    <Link
                      legacyBehavior
                      href={"https://goo.gl/maps/3v5AB9Yw5Sh4Ns8J8"}
                    >
                      <a target={"_blank"}>
                        ইউনিমেক্স ইন্ডাস্ট্রিজ লিমিটেড, <br />
                        ভবানীপুর, গাজীপুর সদর, <br />
                        গাজীপুর, বাংলাদেশ
                      </a>
                    </Link>
                  </p>
                </div>
              </Col>
              <Col md={2} className={"footer__top_col"}>
                <div className="footer__top__menu">
                  <p>এভোনী প্যান্টস</p>
                  <ul>
                    <li>
                      <Link legacyBehavior href={"/about"}>
                        <a>আমরা </a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href={"/products"}>
                        <a>আমাদের পণ্য</a>
                      </Link>
                    </li>
                    <li show={show} onClick={handleShow}>
                      <Link legacyBehavior href={"javascript:void(0)"}>
                        <a>ডায়াপার সাইজ গাইড</a>
                      </Link>
                    </li>
                    <li show={show} onClick={handleShow_s}>
                      <Link legacyBehavior href={"javascript:void(0)"}>
                        <a>ডায়াপার সাইজ ক্যালকুলেটর</a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href={"/contact"}>
                        <a>যোগাযোগ </a>
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
              <Col md={3} className={"footer__top_col"}>
                <div className="footer__top__menu">
                  <p>প্রেগ্নেন্সি টুলস্‌</p>
                  <ul>
                    <li>
                      <Link
                        legacyBehavior
                        href={"/pregnency-tools-child-birth"}
                      >
                        <a>প্রসব শিক্ষা বিষয়ক ক্লাস</a>
                      </Link>
                    </li>
                    <li show={showCal} onClick={handleShowCal}>
                      <Link legacyBehavior href={"javascript:void(0)"}>
                        <a>প্রসবের তারিখ গণনা</a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href={"/pregnancy-tools-calendar"}>
                        <a>গর্ভাবস্থার ক্যালেন্ডার </a>
                      </Link>
                    </li>
                    {/*<li><Link legacyBehavior href={'/pregnency-tools-hospital-checklist'}><a>Hospital Bag Checklist</a></Link></li>*/}
                    <li show={show_w} onClick={handleShowWGT}>
                      <Link legacyBehavior href={"javascript:void(0)"}>
                        <a>গর্ভাবস্থা ওজন বৃদ্ধি ক্যালকুলেটর</a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href={"/guides-and-printable"}>
                        <a>গাইড ও পিডিএফ</a>
                      </Link>
                    </li>
                    <li>
                      <Link legacyBehavior href={"/pregnancy-tools-high-risk"}>
                        <a>উচ্চ ঝুঁকিসম্পন্ন গর্ভাবস্থা</a>
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
              <Col md={3} className={"footer__top_col"}>
                <div className="footer__top__menu">
                  <p>প্যারেন্টিং টুলস </p>
                  <ul>
                    <li>
                      <Link legacyBehavior href={"/parenting-tools-baby"}>
                        <a>শিশুর বয়স অনুযায়ী ডেভেলপমেন্ট</a>
                      </Link>
                    </li>
                    <li show={showbaby} onClick={handleShowbaby}>
                      <Link legacyBehavior href={"javascript:void(0)"}>
                        <a>শিশুর গ্রোথ ক্যালকুলেটর</a>
                      </Link>
                    </li>
                    <li>
                      <Link
                        legacyBehavior
                        href={"/parenting-tools-sleep-traning"}
                      >
                        <a>শিশুর ঘুম নিয়মিতকরন</a>
                      </Link>
                    </li>
                    <li>
                      <Link
                        legacyBehavior
                        href={"/parenting-tools-babies-under-spectrum"}
                      >
                        <a>স্পেকট্রামের অন্তর্ভুক্ত শিশুদের যত্ন</a>
                      </Link>
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
        <div className="footer__bottom">
          <Container>
            <Row>
              <Col md={4}>
                <img
                  className={"footer-logo"}
                  src="/images/static/logo.svg"
                  alt=""
                />
              </Col>
              <Col md={6} className={""}>
                <p>
                  © {new Date().getFullYear()} Avonee Pants. All Rights
                  Reserved.
                </p>

                <p>
                  <Link legacyBehavior href={"https://dcastalia.com"}>
                    <a target={"_blank"}>Design & Developed by Dcastalia</a>
                  </Link>
                </p>
              </Col>
            </Row>
          </Container>
        </div>
      </Footer>
    </>
  );
};

const Footer = styled.section`
  background: #fbf9f3;
  position: relative;
  overflow: hidden;

  .footer-logo {
    height: 60px;
  }

  .fixed-bg-1 {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: auto;

    &.mobile {
      display: none;
      top: unset;
      bottom: 0;

      object-fit: cover;
    }
  }

  .footer-top-bar {
    background: #18aeae;
    padding: 20px 0;

    .flex {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .text {
        font-size: 28px;
        font-weight: bold;
        line-height: 36px;
        font-family: "Baloo Chettan 2";
        color: #ffffff;
        margin-right: 0;
      }

      .social {
        display: flex;

        svg {
          #Ellipse_101,
          path {
            transition: 0.7s all ease;
          }
        }

        li {
          margin-left: 30px;

          &:first-child {
            margin-left: 0;
          }

          a {
            &:hover {
              svg {
                #Ellipse_101 {
                  r: 20px;
                }

                path {
                  fill: white;
                }
              }
            }
          }
        }
      }
    }
  }

  .footer {
    &__top {
      .container {
        position: relative;
        padding: 80px 15px 40px;

        &:before {
          position: absolute;
          left: 0;
          bottom: 0;
          right: 0;
          width: calc(100% - 30px);
          margin: 0 auto;
          height: 1px;
          background: #e9e9e9;
        }
      }

      &__info {
        .phone {
          font-size: 28px;
          font-weight: bold;
          line-height: 26px;
          color: #32355d;
          margin: 0 0 20px;
          font-family: "Baloo Chettan 2";

          a {
            font-size: 28px;
            font-weight: bold;
            line-height: 26px;
            color: #32355d;
            margin: 0 0 10px;
            font-family: "Baloo Chettan 2";
          }
        }

        .email {
          margin-bottom: 30px;
        }

        p {
          font-size: 16px;
          font-weight: 400;
          color: #32355d;
          line-height: 24px;

          a {
            font-size: 16px;
            font-weight: 400;
            color: #32355d;
            line-height: 24px;
          }
        }
      }

      &__menu {
        p {
          font-size: 16px;
          font-weight: 500;
          line-height: 24px;
          color: #18aeae;
          margin-bottom: 15px;
        }

        ul {
          li {
            margin-bottom: 15px;

            &:last-child {
              margin-bottom: 0;
            }

            a {
              display: inline-flex;
              align-items: flex-start;
              font-size: 16px;
              font-weight: 500;
              line-height: 24px;
              color: #32355d;

              &:hover {
                color: ${hover} !important;

                p {
                  color: ${hover} !important;
                }

                svg {
                  path {
                    fill: ${hover};
                  }
                }
              }
            }
          }
        }
      }
    }

    &__bottom {
      padding: 40px 0;
      background: #fbf9f3;

      p {
        color: #32355d;
        font-size: 12px;
        line-height: 21px;
        font-weight: 500;
      }

      a {
        color: #32355d;
        font-size: 12px;
        line-height: 21px;
        font-weight: 500;
      }
    }
  }

  //responsive
  @media (min-width: 1550px) {
    .fixed-bg-1 {
      top: 100px;
    }

    .footer {
      &__top {
        h2 {
          font-size: 24px;
          font-weight: 500;
          line-height: 30px;
          color: #222222;
          text-transform: uppercase;
          margin: 0 0 20px;
          width: 80%;

          br {
            display: none;
          }
        }

        &__info {
          ul {
            li {
              a {
                font-size: 18px;
              }

              p {
                font-size: 18px;
              }
            }
          }
        }

        &__menu {
          ul {
            li {
              a {
                font-size: 18px;
              }
            }
          }
        }
      }
    }
  }
  @media (min-width: 768px) and (max-width: 992px) {
    .footer-top-bar .flex {
      flex-direction: column;
      align-items: flex-start;

      .text {
        margin-bottom: 25px;
      }
    }
  }
  @media (max-width: 767px) {
    .fixed-bg-1 {
      bottom: 0;

      &.desktop {
        display: none;
      }

      &.mobile {
        display: block;
      }
    }

    .footer {
      &__top {
        .container {
          padding: 40px 15px 0px;
        }

        .footer__top_col {
          margin-bottom: 40px;

          &:last-child {
            margin-bottom: 0;
          }
        }

        h2 {
          br {
            display: none;
          }
        }

        &__info {
          margin-bottom: 40px;
        }

        &__menu {
        }
      }

      &__bottom {
        svg {
          margin-bottom: 40px;
        }

        .text-right {
          margin-top: 10px;
          text-align: left !important;
        }
      }
    }

    .footer-top-bar {
      .flex {
        flex-direction: column;
        align-items: flex-start;

        .text {
          margin: 0 0 10px;
          font-size: 16px;
          line-height: 18px;
        }
      }
    }
  }
`;

MyComponent.getInitialProps = wrapper.getInitialPageProps(
  (store) => async () => {
    let api_settings = ApiServices.SETTINGS;

    await store.dispatch(fetchDataSettings([api_settings]));
  },
);
export default MyComponent;
