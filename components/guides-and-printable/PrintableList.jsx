import React, { useEffect, useState } from 'react';
import styled from "styled-components";
import {Col, Container,Form, Row} from "react-bootstrap";
import BoxImageWithText from "../BoxImageWithText";
import Button from "../Button";
import reactHtmlParser from "react-html-parser";
import Router, {useRouter} from "next/router";
import {useDispatch, useSelector} from "react-redux";
import {ApiServices} from "../../pages/api/network/ApiServices";
import {ApiParamKey} from "../../pages/api/network/ApiParamKey";
import {fetchGuide} from "../../pages/api/redux/guideprintable";
import {Loader} from "../Loader";
import Link from "next/link";
import Select from "react-select";

const MyComponent = ({data,search, cat}) => {

    const router = useRouter();
    const [fakeLoader, setFakeLoader] = useState(false);
    const [searchInput, setSearchInput] = useState('')
    const dispatch = useDispatch()


    const getDataFilter = useSelector(state => state.guidePrintable?.posts)

    const getData = {data}
    const handleInput = (e) => {
        setSearchInput(e.target.value)
    }
    const searchSubmit = (e) => {
        e.preventDefault()
        Router.push({
            pathname: '/guides-and-printable', query: {keyword: searchInput},
        })
        setSearchInput('')
    }
    useEffect(() => {
        const getQuery = router.query.keyword;
        if (getQuery) {
            getData?.data == null;
        }

    }, [router?.query]);


    // category filter
    const [selectCat, setSelectCat] = useState('')

    // api call
    useEffect(() => {

        let api_services = ApiServices.GUIDE_PRINTABLE
        let param = {
            [ApiParamKey.cat]: router?.query?.cat,

        }
        dispatch(fetchGuide([api_services, param]))
    }, [router])

    const handleCat = (e) => {

        setSelectCat(e.target.getAttribute('getCat'))


        setFakeLoader(true)

        const parentElement = e.target.parentElement;

        // Remove the active class from adjacent neighbors of the clicked li
        const siblings = Array.from(parentElement.children);
        siblings.forEach(sibling => {
            if (sibling !== e.target) {
                sibling.classList.remove('active');
            }
        });

        e.target.classList.add('active');

        // window.location.href = `guides-and-printable?cat=${e.target.getAttribute('getCat')}`;



        // Make the API call and update the data
        let api_services = ApiServices.GUIDE_PRINTABLE;
        let param = {
            [ApiParamKey.cat]: e.target.getAttribute('getCat'),
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string

        dispatch(fetchGuide([api_services, param]));


    }


    // useEffect(() => {
    //     setTimeout(() => {
    //         setFakeLoader(false)
    //     }, 900)
    // }, [fakeLoader])

    //dropdown


    const options = getDataFilter?.cat?.map(cat => ({
        label: cat.label,
        value: cat.value
    }));
    options?.unshift({
        label: 'সব একসাথে',
        value: 'all'
    });
    const customStyles = {
        option: (provided, state) => ({
            ...provided,
            borderRadius: 0,
            color: state.isSelected ? '#FFF' : '#221F1F',
            backgroundColor: state.isSelected ? '#FF6F96' : '#FFF',
            margin: 0,
            fontSize: 16,
            cursor: 'pointer',
            fontWeight: 400,
            border: 'none',
            boxShadow: 'none',


        }), menu: (provided, state) => ({
            ...provided,
            color: '#FFF',
            backgroundColor: state.isSelected ? '#FF6F96' : 'rgba(255,255,255,0)',
            margin: 0,
            borderRadius: 5,
            fontSize: 14,
            zIndex :  9999
            // width: 200,
        }), menuList: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected ? '#191818' : '#FFF',
            borderRadius: 0,
            fontWeight: '400',
            color: '#FFF',
            fontSize: 14,

        }),
        placeholder: (provided, state) => ({
            ...provided,
            color: '#32355D',
            fontWeight : '300'
        }),

    };


    const [selectedOption, setSelectedOption] = useState(null);

    const handleSelect = (selectedOption) => {
        setSelectedOption(selectedOption);

        // Make the API call and update the data
        let api_services = ApiServices.GUIDE_PRINTABLE;
        let param = {
            [ApiParamKey.cat]: selectedOption,
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string

        dispatch(fetchGuide([api_services, param]));


    };


    let filtereList = selectedOption ? getData?.data?.filter(data => getDataFilter?.cat.includes(selectedOption)) : getData?.data;


    useEffect(() => {
        // selectedOption
        getDataFilter?.cat?.map((e) => {
            if(router?.query?.cat === e?.value){
                // setSelectedOption(e?.label)
                setSelectedOption(e?.label);

            }
        });

    }, [router?.query])






    return (
        <StyledComponent className={'printable pb-160'}>
            {/*{fakeLoader && <Loader/>}*/}

            <Container>
                <Row className={'filter_wrap'}>
                    <Col md={9}>
                        <div className="filter">
                            <ul>
                                <Link legacyBehavior href={'javascript:void(0)'}>
                                    <a onClick={e => handleCat(e)} getCat={''} className={`${selectCat ? '' : 'active'}`}> <span>সব একসাথে</span></a>
                                </Link>
                                {
                                    cat && cat.length > 0 &&
                                    cat.map((e) => {
                                        return (
                                            <Link legacyBehavior href={`javascript:void(0)`}>
                                                <a       getCat={e?.value}

                                                         onClick={e => handleCat(e)}                    className={`${selectCat === e?.value ? 'active' : ''}`}><span>{e?.label}</span></a>
                                            </Link>
                                        )
                                    })
                                }
                            </ul>
                        </div>

                        {/*    filter for mobile*/}

                        <div className="filter-mobile">
                            <Select
                                options={options}
                                placehold={selectedOption}
                                styles={customStyles}
                                onChange={op => handleSelect(op.value)}
                                placeholder={selectedOption ? selectedOption : 'Select Category'}

                            />

                        </div>

                    </Col>
                    <Col md={{span: 3}}>
                        <div className="search">
                            <Form onSubmit={searchSubmit} className={'form'} >
                                <div className="form-group">
                                    <Form.Group className={'flex'} controlId="formBasicEmail">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29" viewBox="0 0 29 29">
                                            <path id="search" d="M16.612,16.634a4.081,4.081,0,1,1,1.194-2.885A4.051,4.051,0,0,1,16.612,16.634Zm12.326-2.071a14.5,14.5,0,1,1-14.5-14.5A14.517,14.517,0,0,1,28.938,14.563ZM20.89,19.609l-2.4-2.4a5.91,5.91,0,1,0-1.277,1.285l2.392,2.4a.906.906,0,0,0,1.283-1.279Z" transform="translate(0.062 -0.063)" fill="#fff"/>
                                        </svg>

                                        <Form.Control type="text"  value={searchInput} onChange={e => handleInput(e)} placeholder="Search"
                                                      name={'search'}

                                                      className={ 'form-control-lg'}

                                        />
                                    </Form.Group>
                                </div>
                            </Form>
                        </div>
                    </Col>
                </Row>

                <Row className={'min-height'}>

                    {
                        router.query.keyword ?
                            search && search.length > 0 ?
                                search.map((element) => {
                                    return (
                                        <Col sm={4}>
                                            <BoxImageWithText image={element?.thumb}
                                                              text={element?.post_title}
                                                              titleColor={'#32355D'}
                                                              breadcome={element?.date}
                                                              link={element?.link}
                                                              radius={'10px'}
                                                              download
                                                              no_modal
                                                              target
                                            />
                                        </Col>
                                    );
                                })
                                :
                                <div className={'col-md-12'}>No results found for '{router.query.keyword}'</div>
                            :
                            getData?.data && getData?.data.length > 0 &&
                            getData?.data.map((element) => {
                                return (
                                    <Col sm={4}>
                                        <BoxImageWithText image={element?.thumb}
                                                          text={element?.title}
                                                          titleColor={'#32355D'}
                                                          breadcome={element?.date}
                                                          link={element?.link}
                                                          radius={'10px'}
                                                          download
                                                          no_modal
                                                          target
                                        />
                                    </Col>
                                );
                            })

                    }
                    {/*
                    old

                    */}
                    {/*{*/}
                    {/*    router?.query.keyword ?*/}

                    {/*        search && search.length > 0 &&*/}
                    {/*        search.map(element => (*/}
                    {/*            <Col sm={4} >*/}
                    {/*                <BoxImageWithText image={element?.thumb}*/}
                    {/*                                  text={element?.post_title}*/}
                    {/*                                  titleColor={'#32355D'}*/}
                    {/*                                  breadcome={element?.date}*/}
                    {/*                                  link={element?.link}*/}
                    {/*                                  radius={'10px'}*/}
                    {/*                                  download*/}
                    {/*                                  no_modal*/}
                    {/*                                  target*/}
                    {/*                />*/}
                    {/*            </Col>*/}
                    {/*        ))*/}
                    {/*        :*/}
                    {/*        data && data.length > 0 &&*/}
                    {/*        data.map(element => (*/}
                    {/*            <Col sm={4} >*/}
                    {/*                <BoxImageWithText image={element?.thumb}*/}
                    {/*                                  text={element?.title}*/}
                    {/*                                  titleColor={'#32355D'}*/}
                    {/*                                  breadcome={element?.date}*/}
                    {/*                                  link={element?.link}*/}
                    {/*                                  radius={'10px'}*/}
                    {/*                                  download*/}
                    {/*                                  no_modal*/}
                    {/*                                  target*/}
                    {/*                />*/}
                    {/*            </Col>*/}
                    {/*        ))*/}

                    {/*}*/}



                    <Col md={12}>
                        <div className="printable-btn">
                            <Button width={'auto'} src={'#'} margin={'40px 0 0'} text={'Load More'}
                                    hoverBackground={'#004195'} borderColor={'#FF6F96'}
                                    color={'#FFFFFF'} background={'#FF6F96'} fontSize={'20'} lineHeight={'20px'}
                                    fontWeight={'bold'} letterSpacing={'0'}/>
                        </div>

                    </Col>

                </Row>
            </Container>

        </StyledComponent>
    );
};
const StyledComponent = styled.section`
    padding-top: 80px;
  
  .printable-btn{
    display: flex;
    justify-content: center;
    display: none;
  }
  .filter_wrap{
    .filter{
      ul{
        display: -webkit-box;
        display: -webkit-flex;
        display: -ms-flexbox;
        display: flex;
        -webkit-flex-wrap: wrap;
        -ms-flex-wrap: wrap;
        flex-wrap: wrap;
        row-gap: 15px;
        li{
          display: inline-block;
          border-radius: 21px;
          height: 40px;
          padding: 0px 16px;
          color: #18AEAE;
          font-size: 12px;
          font-weight: 500;
          line-height: 40px;
          border: 1px solid #18AEAE;
          margin-right: 20px;
          position: relative;
          cursor: pointer;
          transition: 0.7s all ease;

          &:after{
            position: absolute;
            background: #18aeae;
            width: 100%;
            height: 100%;
            content: '';
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            transition: 0.7s all ease;
            transform: scale(0);
            border-radius: 21px;
            z-index: 0;
          }
          span{
            position: relative;
            z-index: 1;
          }
          &:last-child{
            margin-right: 0;
          }
          &.active{
            background: #18aeae;
            color: white;
          }
          &:hover{
            color: white;
            &:after{
              transform: scale(1);

            }
          }
        }
        a{
          display: inline-block;
          border-radius: 21px;
          height: 40px;
          padding: 0px 16px;
          color: #18AEAE;
          font-size: 12px;
          font-weight: 500;
          line-height: 40px;
          border: 1px solid #18AEAE;
          margin-right: 20px;
          position: relative;
          cursor: pointer;
          transition: 0.7s all ease;
          &:before {
            position: absolute;
            background: transparent;
            width: 100%;
            height: 100%;
            content: '';
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            transition: 0.7s all ease;
            transform: scale(1);
            border-radius: 21px;
            z-index: 5;
          }
          &:after{
            position: absolute;
            background: #18aeae;
            width: 100%;
            height: 100%;
            content: '';
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            transition: 0.7s all ease;
            transform: scale(0);
            border-radius: 21px;
            z-index: 0;
          }
          span{
            position: relative;
            z-index: 1;
            transition: 0.7s all ease;

          }
          &:last-child{
            margin-right: 0;
          }
          &.active{
            background: #18aeae;
            color: white;
          }
          &:hover{
            color: white;
            span{
              color: white;

            }
            &:after{
              transform: scale(1);

            }
          }
        }
      }
    }
    .search{
      .form-group{
        position: relative;
        svg{
          position: absolute;
          height: 30px;
          width: 30px;
          top: 5px;
          left: 5px;
        }
        .form-control{
          border: 1px solid #FF6F96;
          background: #FF6F96;
          border-radius: 21px;
          height: 40px;
          padding: 0 15px 0 42px;
          font-size: 12px;
          font-weight: 500;
          color: #FFFFFF;
          &::placeholder{
            font-size: 12px;
            font-weight: 500;
            color: #FFFFFF;
          }
        }
      }
    }
  }

  .filter-mobile{
    display: none;
  }
  .css-1wa3eu0-placeholder, .css-1uccc91-singleValue{
    color: white !important;
    font-size: 10px;
    font-weight: 600 !important;
    font-family: 'Noto Sans';
  }
  @media(min-width: 992px){
    .min-height{
      min-height: 490px;
    }
  }
  @media(max-width: 767px){
    .filter_wrap{
      margin-bottom: 80px;
      flex-direction: column-reverse;
      .search{
        margin-bottom: 40px;
      }
    }

    .filter-mobile{
      display: block;
    }
    .filter{
      display: none;
    }

    .css-yk16xz-control, .css-1pahdxg-control{
      background-color: #FF6F96;
      height: 41px;
      border: none;
      border-radius: 25px !important;
    }
    .css-tlfecz-indicatorContainer , .css-1pahdxg-control .css-1gtu0rj-indicatorContainer{
      margin-right: 5px !important;
      svg{
        path{

          stroke: white;
          fill: white;
          stroke-width: 0;

        }
      }
    }
    .css-1b4jmly-placeholder{
      color: white !important;
      font-family: 'Noto Sans' !important;
      font-size: 12px;
      font-weight: 500;
      color: #FFFFFF;
    }
    
  }

    
`

export default MyComponent;