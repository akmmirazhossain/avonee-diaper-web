import React from 'react';
import styled from 'styled-components';
import {text} from "../styles/globalStyleVars";
import ReactHtmlParser from "react-html-parser";
const Title = ({ noanim,
                   text,
                   fontSize,
                   fontWeight,
                   color,
                   letterSpacing,
                   lineHeight,
                   textTransform,
                   margin,
                   padding,
                   borderColor,
                   varient,
                   small_text,
                   small_text_color
               }) => {


    return (

        <StyledTitle className={`title `}
                     fontSize={fontSize}
                     fontWeight={fontWeight}
                     color={color}
                     lineHeight={lineHeight}
                     LetterSpacing={letterSpacing}
                     textTransform={textTransform}
                     margin={margin}
                     padding={padding}
                     varient={varient}
                     small_text_color ={small_text_color}
                     borderColor={borderColor} noanim={noanim}>
            {small_text ? <p className={'small-title fade-up'}>{ReactHtmlParser(small_text)}</p> : "" }

            { text ?  noanim ?
                <h2  className={''}>{ReactHtmlParser(text)}</h2> :

                <h2 className={'fade-up'}>{ReactHtmlParser(text)}</h2> : '' }

        </StyledTitle>

    )
};


const StyledTitle = styled.div`
  margin: ${props => props.margin || '0px'};
  position: relative;
  width: 100%;

  
  .small-title{
    font-size: 14px;
    font-weight: 300;
    letter-spacing: 1.5px;
    line-height: 20px;
    color: ${props => props.small_text_color || text};
    position: relative;
    margin:0 0 10px;
    text-transform: uppercase;
    span{
      display: block;
    }
  }

  h2{
    margin: 0;
    color: ${props => props.color || text};
    font-weight: ${props => props.fontWeight || '500'};
    font-size: ${props => props.fontSize || '40px'};
    line-height: ${props => props.lineHeight || '50px'};

  }

  
  @media(min-width: 1550px){
    .small-title{
      font-size: 16px !important;
    }
    h2{
      font-size: 40px;
      line-height: 60px;
    }
  }
  

  @media (max-width: 767px) {
    //margin-bottom: 30px;
    display: grid;
    grid-auto-flow: row;
   
    h2{
      order: 2;
      font-size: 30px;
      line-height: 40px;
    }
    .small-title{
      order: 1;
      margin-bottom: 10px;
    }
  }
`;


export default Title;














