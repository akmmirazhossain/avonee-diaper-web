import React from "react";
import styled from "styled-components";
import Ticker from "react-ticker";
import TickerItem from "../TickerItem";

const NewsTicker = (data) => {

   const state = {
        move: true,
    }
    return (
        <StyledNewsTicker className={'news-ticker'}>

            {/*wave background*/}
            <div className={'fixed-bg'} >
                <img src="images/static/svgexport-1.svg" alt=""/>
            </div>

            <div className="news-ticker-wrapper">
                <Ticker  offset="100%"
                         speed={8}
                         move={state?.move} >
                    {({index}) => (
                        <>
                            <TickerItem data={data}/>
                        </>
                    )}
                </Ticker>
         </div>
        </StyledNewsTicker>
    );
};

const StyledNewsTicker = styled.section`
  background: #fbf9f3;
  position: relative;
  overflow: hidden;
  margin-top: -1px;
  padding-bottom: 1px;
  overflow: hidden;

  //wave bg
  .fixed-bg {
    position: absolute;
    left: 0;
    top: 0px;
    width: 100%;
    right: 0;
    img {
      width: calc(100% + 400px);
      max-width: calc(100% + 400px);
      position: absolute;
      left: 0;
      top: 0px;
      right: 0;
      object-fit: cover;
    }
  }

  
  
  
  .news-ticker-wrapper {
    height: 100%;
    background: #18aeae;
    display: flex;
    flex-direction: column;
    justify-content: center;
    object-fit: cover;
    padding-bottom: 25px;
    padding-top: 50px;
    .svg {
      position: absolute;
      width: 0;
      height: 0;
    }
    .ticker__element{
      &:last-child{
        .ticker-single-item{
          padding-right: 0 !important;
        }
      }
    }
  }
  
  @media(min-width: 1550px){
    .news-ticker-wrapper{
      padding-top: 60px;
    }
  }
  @media(max-width: 767px){
    .news-ticker-wrapper{
      padding: 25px 0 15px 0;
      height: 100px;
      display: flex;
      justify-content: center;
    }
  }
`;

export default NewsTicker;
