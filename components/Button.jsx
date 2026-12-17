// avonee/components/Button.jsx
import React from "react";
import { hover } from "../styles/globalStyleVars";
import styled from "styled-components";
import Link from "next/link";

const Button = ({
  onSubmit,
  text,
  src,
  img,
  hoverImg,
  fontSize,
  fontWeight,
  color,
  letterSpacing,
  lineHeight,
  margin,
  background,
  borderRadius,
  border,
  width,
  height,
  hoverBackground,
  target,
  borderColor,
  icon,
  padding,
  innerWidth,
}) => {
  return (
    <StyledBtn
      className={`dc-btn`}
      fontSize={fontSize}
      fontWeight={fontWeight}
      color={color}
      background={background}
      lineHeight={lineHeight}
      letterSpacing={letterSpacing}
      margin={margin}
      border={border}
      img={img}
      borderRadius={borderRadius}
      width={width}
      hoverImg={hoverImg}
      hoverBackground={hoverBackground}
      height={height}
      borderColor={borderColor}
      target={target}
      padding={padding}
      innerWidth={innerWidth}
    >
      <svg height={"0"} width={"0"} className="svg ">
        <clipPath id="my-clip-path" clipPathUnits="objectBoundingBox">
          <path d="M0.003,1 c0.006,-0.002,0.003,-0.401,0.001,-0.639 v0 C0.003,0.289,0.003,0.225,0.003,0.204 c0,-0.038,0,-0.076,0,-0.113 h0 C0.003,0.067,0.003,0.042,0.003,0.017 C0.003,0.015,0.016,0.014,0.044,0.014 c0.044,0,0.116,0.002,0.181,0.004 l0.022,0.001 h0 c0.06,0.002,0.111,0.004,0.136,0.004 c0.005,0,0.009,0,0.011,0 c0.007,0,0.015,-0.001,0.022,-0.001 h0 c0.031,-0.002,0.062,-0.004,0.094,-0.004 c0.014,0,0.027,0,0.039,0.001 c0.018,0.001,0.037,0.002,0.056,0.002 c0.041,0,0.084,-0.003,0.132,-0.008 C0.754,0.01,0.774,0.009,0.797,0.009 c0.021,0,0.043,0.001,0.064,0.002 l0.013,0.001 c0.002,0,0.004,0,0.006,0 c0.008,0,0.017,0,0.025,-0.001 l0,0 c0.008,0,0.018,-0.001,0.027,-0.001 a0.366,1,0,0,1,0.042,0.007 a0.032,0.119,0,0,0,0.004,0.001 c0.001,0,0.002,0,0.004,0 h0 c0.001,0,0.002,0,0.003,0 a0.02,0.075,0,0,1,0.007,0.004 c0.003,0.004,0.005,0.015,0.005,0.033 a0.066,0.243,0,0,1,-0.001,0.048 a0.033,0.124,0,0,0,-0.001,0.026 c0.001,0.019,0.001,0.039,0.002,0.058 v0 a0.294,1,0,0,1,0.004,0.166 c0,0.024,-0.002,0.183,-0.004,0.342 c-0.003,0.193,-0.005,0.304,-0.006,0.304 c-0.003,0,-0.343,0.004,-0.616,0.008 l-0.008,0,-0.063,0.001,0,0 q-0.021,0,-0.042,0 c-0.06,0,-0.105,0.002,-0.114,0.002 l0,0"></path>
        </clipPath>
        <use clip-path="url(#my-clip-path)" />
      </svg>

      {src ? (
        <Link href={src} target={target || "_self"}>
          {icon ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="41"
              height="17.414"
              viewBox="0 0 41 17.414"
            >
              <g
                id="Icon_feather-arrow-right"
                data-name="Icon feather-arrow-right"
                transform="translate(14.5 -6.793)"
              >
                <path
                  id="Path_576"
                  data-name="Path 576"
                  d="M7.5,18h40"
                  transform="translate(-21.5 -2.5)"
                  fill="none"
                  stroke="#222"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                />
                <path
                  id="Path_577"
                  data-name="Path 577"
                  d="M18,7.5l8,8-8,8"
                  fill="none"
                  stroke="#222"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                />
              </g>
            </svg>
          ) : (
            ""
          )}
          <span> {text} </span>
        </Link>
      ) : (
        <a className={"clipped"} target={target || "_self"}>
          <svg className="svg" width="0" height="0">
            <clipPath id="my-clip-path" clipPathUnits="objectBoundingBox">
              <path d="M0.003,1 c0.006,-0.002,0.003,-0.401,0.001,-0.639 v0 c-0.001,-0.081,-0.001,-0.145,-0.001,-0.165 c0,-0.038,0,-0.076,0,-0.113 h0 C0.003,0.067,0.003,0.042,0.003,0.017 A0.342,1,0,0,1,0.044,0.014 C0.088,0.014,0.161,0.017,0.226,0.019 l0.022,0.001 h0 c0.06,0.002,0.111,0.004,0.136,0.004 c0.005,0,0.009,0,0.011,0 c0.007,0,0.015,-0.001,0.022,-0.001 h0 C0.448,0.02,0.479,0.018,0.511,0.018 c0.014,0,0.027,0,0.039,0.001 c0.018,0.001,0.037,0.002,0.056,0.002 c0.041,0,0.084,-0.003,0.132,-0.008 C0.755,0.01,0.775,0.009,0.798,0.009 c0.021,0,0.043,0.001,0.064,0.002 l0.013,0.001 c0.002,0,0.004,0,0.006,0 c0.008,0,0.017,0,0.025,-0.001 l0,0 c0.008,0,0.018,-0.001,0.027,-0.001 a0.296,0.881,0,0,1,0.042,0.007 a0.026,0.077,0,0,0,0.004,0.001 c0.001,0,0.002,0,0.004,0 h0 c0.001,0,0.002,0,0.003,0 a0.017,0.05,0,0,1,0.007,0.004 c0.003,0.004,0.005,0.015,0.005,0.033 a0.101,0.3,0,0,1,-0.001,0.048 a0.051,0.153,0,0,0,-0.001,0.026 c0.001,0.019,0.001,0.039,0.002,0.058 v0 a0.451,1,0,0,1,0.004,0.166 c0,0.024,-0.002,0.183,-0.004,0.342 c-0.003,0.193,-0.005,0.304,-0.006,0.304 c-0.003,0,-0.343,0.004,-0.616,0.008 l-0.008,0,-0.063,0.001,0,0 q-0.021,0,-0.042,0 c-0.06,0,-0.105,0.002,-0.114,0.002 l0,0"></path>
            </clipPath>
          </svg>
          {icon ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="41"
              height="17.414"
              viewBox="0 0 41 17.414"
            >
              <g
                id="Icon_feather-arrow-right"
                data-name="Icon feather-arrow-right"
                transform="translate(14.5 -6.793)"
              >
                <path
                  id="Path_576"
                  data-name="Path 576"
                  d="M7.5,18h40"
                  transform="translate(-21.5 -2.5)"
                  fill="none"
                  stroke="#222"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                />
                <path
                  id="Path_577"
                  data-name="Path 577"
                  d="M18,7.5l8,8-8,8"
                  fill="none"
                  stroke="#222"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1"
                />
              </g>
            </svg>
          ) : (
            ""
          )}
          <span>{text}</span>
        </a>
      )}
    </StyledBtn>
  );
};

const StyledBtn = styled.div`
  &.dc-btn {
    margin: ${(props) => props.margin || "0"};
    width: ${(props) => props.width || "content-width"};
    display: inline-block;
    height: ${(props) => props.height || "55"}px;
    cursor: pointer;
    position: relative;

    .hide {
      display: none;
    }

    .clipped {
      //object-fit: cover;
      -webkit-clip-path: url(#my-clip-path);
      clip-path: url(#my-clip-path);
      top: -25px;
    }

    a {
      display: flex;
      height: 100%;
      width: ${(props) => props.innerWidth || "100%"};
      align-items: center;
      justify-content: center;
      font-size: ${(props) => props.fontSize || "14"}px;
      font-weight: ${(props) => props.fontWeight || 500};
      margin: 0;
      line-height: ${(props) => props.lineHeight || "18"}px;
      text-transform: none;
      border: 1px solid ${(props) => props.borderColor || "#010A1A"};
      background-color: ${(props) => props.background || `transparent`};
      letter-spacing: ${(props) => props.letterSpacing || `2px`};
      position: relative;
      border-radius: ${(props) => props.borderRadius || "0"};
      overflow: hidden;
      z-index: 0;
      transition: border 0.3s ease;
      padding: ${(props) => props.padding || `0 40px`};
      box-sizing: border-box;
      font-family: "Baloo Chettan 2" !important;

      span {
        transition: color 0.3s ease;
        color: ${(props) => props.color || `#010A1A`};
      }

      &:before {
        bottom: 0;
        content: "";
        display: block;
        left: auto;
        position: absolute;
        right: 0;
        top: 0;
        -webkit-transition: left 0.25s ease-in-out, right 0.25s ease-in-out,
          width 0.25s ease-in-out;
        transition: left 0.25s ease-in-out, right 0.25s ease-in-out,
          width 0.25s ease-in-out;
        width: 0;
        z-index: -1;
        background-color: ${hover};
      }

      &:hover {
        border-color: ${(props) => hover || `transparent`};

        span {
          color: #fff;
        }

        svg line {
          stroke: #fff;
        }

        &:before {
          left: 0;
          right: auto;
          width: 100%;
        }
      }

      &:focus {
        color: #222222;
      }
    }
  }
`;

export default Button;
