import React, {useEffect, useRef, useState} from 'react';
import styled from "styled-components";
import {Col, Container, Form, Row} from "react-bootstrap";
import BoxImageWithText from "../BoxImageWithText";
import Button from "../Button";
import Router, {useRouter} from "next/router";
import {ApiServices} from "../../pages/api/network/ApiServices";
import {ApiParamKey} from "../../pages/api/network/ApiParamKey";
import {fetchPregnancy} from "../../pages/api/redux/pregnancylist";
import {Loader} from "../Loader";
import {useDispatch, useSelector} from "react-redux";
import Link from "next/link";
import Select from "react-select";
const MyComponent = ({data, search, cat}) => {

    const getDataFilter = useSelector(state => state.pregnancyListReducer?.posts)
    const [fakeLoader, setFakeLoader] = useState(false);
    const [searchInput, setSearchInput] = useState('')
    const router = useRouter();
    const dispatch = useDispatch()

    const getData = {data}


    const handleInput = (e) => {
        setSearchInput(e.target.value)
    }
    const searchSubmit = (e) => {
        e.preventDefault()
        Router.push({
            pathname: '/pregnency/list', query: {keyword: searchInput},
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

        let api_services = ApiServices.PREGNANCY_LIST
        let param = {
            [ApiParamKey.cat]: router?.query?.cat,

        }
        dispatch(fetchPregnancy([api_services, param]))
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

        // window.location.href = `pregnency/list?cat=${e.target.getAttribute('getCat')}`;



        // Make the API call and update the data
        let api_services = ApiServices.PREGNANCY_LIST;
        let param = {
            [ApiParamKey.cat]: e.target.getAttribute('getCat'),
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string

        dispatch(fetchPregnancy([api_services, param]));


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
        label: 'All',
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

        // if(selectedOption === 'all'){
        //     window.location.href = `/pregnency/list`;
        //
        // }else{
        //     window.location.href = `/pregnency/list?cat=${selectedOption}`;
        //
        // }
        setFakeLoader(true)



        // window.location.href = `pregnency/list?cat=${e.target.getAttribute('getCat')}`;



        // Make the API call and update the data
        let api_services = ApiServices.PREGNANCY_LIST;
        let param = {
            [ApiParamKey.cat]: selectedOption,
        };
        // const queryString = new URLSearchParams(param).toString(); // Convert param to query string

        dispatch(fetchPregnancy([api_services, param]));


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
        <StyledComponent id={'got-to-list'} className={'article-list pb-160'}>
            {/*{fakeLoader && <Loader/>}*/}

            <Container>
                <Row className={'filter_wrap'}>
                    <Col md={9}>
                        <div className="filter">
                            <ul>
                                <Link legacyBehavior href={'javascript:void(0)'}>
                                    <a  onClick={e => handleCat(e)} getCat={''} className={`${selectCat ? '' : 'active'}`}> <span>ALL</span></a>
                                </Link>
                                {
                                    cat && cat.length > 0 &&
                                    cat.map((e) => {
                                        return (
                                            <Link legacyBehavior href={`javascript:void(0)`}

                                                >
                                                <a onClick={e => handleCat(e)} getCat={e?.value}                         className={`${selectCat === e?.value ? 'active' : ''}`}><span>{e?.label}</span></a>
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
                            <Form className={'form'} onSubmit={searchSubmit}>
                                <div className="form-group">
                                    <Form.Group className={'flex'} controlId="formBasicEmail">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="29" height="29"
                                             viewBox="0 0 29 29">
                                            <path id="search"
                                                  d="M16.612,16.634a4.081,4.081,0,1,1,1.194-2.885A4.051,4.051,0,0,1,16.612,16.634Zm12.326-2.071a14.5,14.5,0,1,1-14.5-14.5A14.517,14.517,0,0,1,28.938,14.563ZM20.89,19.609l-2.4-2.4a5.91,5.91,0,1,0-1.277,1.285l2.392,2.4a.906.906,0,0,0,1.283-1.279Z"
                                                  transform="translate(0.062 -0.063)" fill="#fff"/>
                                        </svg>

                                        <Form.Control type="text" value={searchInput}
                                                      onChange={e => handleInput(e)}
                                                      placeholder="Search"
                                                      name={'search'}

                                                      className={'form-control-lg'}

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
                                search.map((e) => {
                                    return (
                                        <Col md={4}>
                                            <BoxImageWithText no_modal image={e?.image}
                                                              text={e?.post_title}
                                                              titleColor={'#32355D'}
                                                              paddingTop={'calc(220 / 370 * 100% )'}
                                                              titleMargin={'0 0 50px 0'}
                                                              contentPadding={'0 28px 20px 28px'}
                                                              breadcome= {e?.date}
                                                              sectionBorder={'10px'}
                                                              backGround={'#FFFFFF'}
                                                              singleBorder={'10px'}
                                                              link={`${e?.post_name}`}
                                                              multitext

                                            />
                                        </Col>
                                    );
                                })
                                :
                                <div>No results found for '{router.query.keyword}'</div>
                            :
                            getData?.data && getData?.data.length > 0 &&
                            getData?.data.map((e) => {
                                return (
                                    <Col md={4}>
                                        <BoxImageWithText no_modal image={e?.listing?.thumb}
                                                          text={e?.listing?.title}
                                                          titleColor={'#32355D'}
                                                          paddingTop={'calc(220 / 370 * 100% )'}
                                                          titleMargin={'0 0 50px 0'}
                                                          contentPadding={'0 28px 20px 28px'}
                                                          breadcome={e?.listing?.date}
                                                          sectionBorder={'10px'}
                                                          backGround={'#FFFFFF'}
                                                          singleBorder={'10px'}
                                                          link={`${e?.post_name}`}
                                                          multitext

                                        />
                                    </Col>
                                );
                            })
                    }


                    {/*{*/}
                    {/*    router.query.keyword ?*/}

                    {/*        search && search.length > 0 &&*/}
                    {/*        search.map((e) => {*/}
                    {/*            return (*/}
                    {/*                <Col md={4}>*/}
                    {/*                    <BoxImageWithText no_modal image={e?.image}*/}
                    {/*                                      text={e?.post_title}*/}
                    {/*                                      titleColor={'#32355D'}*/}
                    {/*                                      paddingTop={'calc(220 / 370 * 100% )'}*/}
                    {/*                                      titleMargin={'0 0 50px 0'}*/}
                    {/*                                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                                      breadcome= {e?.date}*/}
                    {/*                                      sectionBorder={'10px'}*/}
                    {/*                                      backGround={'#FFFFFF'}*/}
                    {/*                                      singleBorder={'10px'}*/}
                    {/*                                      link={`${e?.post_name}`}*/}
                    {/*                                      multitext*/}

                    {/*                    />*/}
                    {/*                </Col>*/}
                    {/*            );*/}
                    {/*        })*/}
                    {/*        :*/}
                    {/*        (router.query.keyword && search && search.length === 0) ?*/}
                    {/*            <div>No results found for '{router.query.keyword}'</div>*/}
                    {/*        :*/}
                    {/*        getData?.data && getData?.data.length > 0 &&*/}
                    {/*        getData?.data.map((e) => {*/}
                    {/*            return (*/}
                    {/*                <Col md={4}>*/}
                    {/*                    <BoxImageWithText no_modal image={e?.listing?.thumb}*/}
                    {/*                                      text={e?.listing?.title}*/}
                    {/*                                      titleColor={'#32355D'}*/}
                    {/*                                      paddingTop={'calc(220 / 370 * 100% )'}*/}
                    {/*                                      titleMargin={'0 0 50px 0'}*/}
                    {/*                                      contentPadding={'0 28px 20px 28px'}*/}
                    {/*                                      breadcome={e?.listing?.date}*/}
                    {/*                                      sectionBorder={'10px'}*/}
                    {/*                                      backGround={'#FFFFFF'}*/}
                    {/*                                      singleBorder={'10px'}*/}
                    {/*                                      link={`${e?.post_name}`}*/}
                    {/*                                      multitext*/}

                    {/*                    />*/}
                    {/*                </Col>*/}
                    {/*            );*/}
                    {/*        })*/}
                    {/*}*/}


                    <Col md={12}>
                        <div className="list-loadmore">
                            <Button width={'auto'} src={'#'} margin={'80px 0 0'} text={'Learn More'}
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

  .list-loadmore {
    display: flex;
    justify-content: center;
    display: none;
  }

  .filter_wrap {
    .filter {
      ul {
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
            z-index: 2;
          }

          &:after {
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
            //z-index: 2;
          }

          &:after {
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

  //.css-yk16xz-control{
  //  background-color: #18AEAE;
  //}

  .read-btn {
   position: relative;
  }
  
@media(min-width: 992px){
  .min-height{
    min-height: 490px;
  }
}
  @media(max-width: 767px){
    .filter_wrap{
      margin-bottom: 60px;
      flex-direction: column-reverse;
      .search{
        margin-bottom: 20px;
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
    .css-26l3qy-menu{
      
    }
  }
`;
export default MyComponent;