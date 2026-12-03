import React from 'react';
import styled from 'styled-components';


const TickerItem = (data) => {

    const ticker  = data?.data?.data


    return (
        <StyledTickerItem className={``}>
           <div className="d-flex">

               {
                   ticker &&  ticker?.length > 0 &&
                   ticker?.map((e) => {
                       return(
                           <div className="ticker-single-item">
                               <img src={e?.image ? e?.image :'images/home/icon1.svg'}/>
                               <div className="text">
                                   <h3>{e?.title ? e?.title : 'Dermatologist-tested'}</h3>
                                   <p>{e?.subtitle ? e?.subtitle : 'Designed to be gentle on skin.'}</p>
                               </div>
                           </div>
                       )
                   })
               }


           </div>
        </StyledTickerItem>
    )
};

const StyledTickerItem = styled.div`
 
  margin-right: 60px;

  .d-flex{
    flex-direction: row;
    justify-content: space-around;
  }
  .ticker-single-item {
    display: inline-flex;
    align-items: center;
    margin-right: 160px;
    
    
    .text{
    }
    svg {
      width: 80px;
      height: 80px;
      margin-right: 20px;
    }

    img {
      margin-right: 20px;
      width: 80px;
      height: 80px;
      position: relative !important;
      top: unset !important;
      left: unset !important;
      right: unset !important;
      bottom: unset !important;
    }

    h3 {
      font-size: 28px;
      font-weight: bold;
      color: #FFFFFF;
      line-height: 24px;
      margin-bottom: 10px;
      white-space: nowrap;
      font-family: "Baloo Chettan 2";

    }

    p {
      color: rgba(255, 255, 255, 0.75);
      white-space: nowrap;
    }
  }

  //responsive
  @media(max-width: 767px){
    .ticker-single-item {
      display: inline-flex;
      align-items: center;
      //min-width: 333px;
      //max-width: 420px;
      margin-right: 160px;


      .text{
      }
      svg {
        width: 80px;
        height: 80px;
        margin-right: 20px;
      }

      img {
        margin-right: 20px;
        width: 50px;
        height: 50px;
     
      }

      h3 {
        font-size: 20px;
        color: #FFFFFF;
        margin-bottom: 5px;
      }

      p {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.75);
        white-space: nowrap;
      }
    }

  }
  
  
`;


export default TickerItem;
