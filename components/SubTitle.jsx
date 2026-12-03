import React from 'react';
import styled from 'styled-components';
import {text} from "../styles/globalStyleVars";
import ReactHtmlParser from "react-html-parser";

const Title = ({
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
                   small_text_color,
                   titleMargin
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
                     borderColor={borderColor}
                     titleMargin={titleMargin}
        >
            {small_text ? <p className={'small-title fade-up'}>{ReactHtmlParser(small_text)}</p> : "" }

            { text ? <h2 className={'fade-up'}>{ReactHtmlParser(text)} </h2> : '' }

        </StyledTitle>

    )
};


const StyledTitle = styled.div`
  margin: ${props => props.margin || '0px'};
  position: relative;
  width: 100%;

  
  .small-title{
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: ${props => props.small_text_color || text};
    position: relative;
    margin:0;
    padding-bottom: 20px;
    //text-transform: uppercase;
    span{
      display: block;
    }
    &:after{
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 1px;
      background:${props => props.small_text_color || '#18AEAE'} ;
      content: '';
    }
  }

  h2{
    margin: ${props => props.titleMargin || '40px 0 0 0'};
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
      font-size: 45px;
      line-height: 45px;
    }
  }
  

  @media (max-width: 767px) {
    margin-bottom: 30px;
    display: grid;
    grid-auto-flow: row;
   
    h2{
      order: 2;
      font-size: 30px;
      line-height: 30px;
      font-weight: 700;
    }
    .small-title{
      order: 1;
      margin-bottom: 10px;
    }
  }
`;


export default Title;














