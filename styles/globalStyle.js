import {createGlobalStyle, css} from 'styled-components';
import {hover, text, title} from './globalStyleVars';

function createCSS() {
    let styles = '';

    for (let i = 2; i < 20; i += 1) {
        styles += `
        .anim-active.fade-up:nth-child(${i}) {
          transition-delay: ${i * .12}s;
        }
     `
    }

    for (let a = 2; a < 100; a += 1) {
        styles += `
        .anim-active.fade-right span:nth-child(${a}) {
          transition-delay: ${a * .03}s;
        }
     `
    }

    return css`${styles}`;
}

export default createGlobalStyle`

  ${createCSS()}
  #root {
    min-height: 100vh;
    overflow-x: hidden;
  }

  //font-family
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Black.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Black.woff') format('woff');
  //  font-weight: 900;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-ExtraBold.woff2') format('woff2'),
  //  url('/fonts/NotoSans-ExtraBold.woff') format('woff');
  //  font-weight: bold;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Bold.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Bold.woff') format('woff');
  //  font-weight: bold;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Medium.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Medium.woff') format('woff');
  //  font-weight: 500;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-ExtraLight.woff2') format('woff2'),
  //  url('/fonts/NotoSans-ExtraLight.woff') format('woff');
  //  font-weight: 200;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Thin.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Thin.woff') format('woff');
  //  font-weight: 100;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-SemiBold.woff2') format('woff2'),
  //  url('/fonts/NotoSans-SemiBold.woff') format('woff');
  //  font-weight: 600;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Regular.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Regular.woff') format('woff');
  //  font-weight: normal;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Noto Sans';
  //  src: url('/fonts/NotoSans-Light.woff2') format('woff2'),
  //  url('/fonts/NotoSans-Light.woff') format('woff');
  //  font-weight: 300;
  //  font-style: normal;
  //  font-display: swap;
  //}

  //@font-face {
  //  font-family: 'Baloo Chettan 2';
  //  src: url('/fonts/BalooChettan2-ExtraBold.woff2') format('woff2'),
  //  url('/fonts/BalooChettan2-ExtraBold.woff') format('woff');
  //  font-weight: bold;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Baloo Chettan 2';
  //  src: url('/fonts/BalooChettan2-Regular.woff2') format('woff2'),
  //  url('/fonts/BalooChettan2-Regular.woff') format('woff');
  //  font-weight: normal;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //
  //
  //@font-face {
  //  font-family: 'Baloo Chettan 2';
  //  src: url('/fonts/BalooChettan2-Bold.woff2') format('woff2'),
  //  url('/fonts/BalooChettan2-Bold.woff') format('woff');
  //  font-weight: bold;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Baloo Chettan 2';
  //  src: url('/fonts/BalooChettan2-SemiBold.woff2') format('woff2'),
  //  url('/fonts/BalooChettan2-SemiBold.woff') format('woff');
  //  font-weight: 600;
  //  font-style: normal;
  //  font-display: swap;
  //}
  //
  //@font-face {
  //  font-family: 'Baloo Chettan 2';
  //  src: url('/fonts/BalooChettan2-Medium.woff2') format('woff2'),
  //  url('/fonts/BalooChettan2-Medium.woff') format('woff');
  //  font-weight: 500;
  //  font-style: normal;
  //  font-display: swap;
  //}

  html {

  }

  html, body {
    scroll-snap-type: y proximity;
  }

  body {
    font-family: 'Noto Sans', Arial, Helvetica, freesans, sans-serif !important;
    font-style: normal;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    background-color: #FBF9F3;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;

    //-ms-overflow-style: none; /* IE and Edge */
    //scrollbar-width: none;
    //will-change: inherit;

    font-size: 16px;
    font-weight: 500;
    line-height: 24px;

    //&::-webkit-scrollbar {
    //  display: none;
    //}
    //
    //&::-moz-scrollbar {
    //  display: none;
    //
    //}
    //
    //-ms-overflow-style: none; /* IE 11 */
    //scrollbar-width: none;

    /* width */

    ::-webkit-scrollbar {
      width: 5px;
    }

    /* Track */

    ::-webkit-scrollbar-track {
      background: transparent;

    }

    /* Handle */

    ::-webkit-scrollbar-thumb {
      background: #FF6F96;
    }

    /* Handle on hover */

    ::-webkit-scrollbar-thumb:hover {
      background: transparent;
    }
  }

  a {
    transition: color .3s ease;
    text-decoration: none;

    &:hover {
      color: ${hover} !important;
      text-decoration: none;
      outline: none;
      box-shadow: none;
    }

    &:focus {
      text-decoration: none;
      outline: none;
      box-shadow: none;
      color: ${hover};
    }
  }

  ::selection {
    background: ${hover};
    color: #FFF;
  }


  h3 {
    font-size: 28px;
    font-weight: bold;
    line-height: 36px;
  }

  h6 {
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
  }


  .list {
    li {
      position: relative;
      padding-left: 25px;
      margin-bottom: 20px;

      &:after {
        content: '';
        position: absolute;
        left: 0;
        top: 6px;
        height: 12px;
        width: 12px;
        border-radius: 50%;
        background: ${hover};
      }

      &:last-child {
        margin-bottom: 0;
      }
    }
  }


  p, a, h4, h3, h5, h6, ul {
    color: ${text};
    margin: 0;
  }

  h1, h2 {
    font-family: '${title}';
    margin: 0;
  }

  ul {
    margin: 0;
    padding: 0
  }

  li {
    list-style: none;
  }

  img {
    max-width: 100%;
    object-fit: contain;
  }


  .btn:focus, button:focus, button:active:focus, .btn.active.focus, .btn.active:focus, .btn.focus, .btn:active.focus, .btn:active:focus, .btn:focus {
    outline: none;
    box-shadow: none;
  }

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  textarea:-webkit-autofill,
  textarea:-webkit-autofill:hover,
  textarea:-webkit-autofill:focus,
  select:-webkit-autofill,
  select:-webkit-autofill:hover,
  select:-webkit-autofill:focus {
    border: 1px solid rgba(0, 0, 0, 0);
    -webkit-text-fill-color: #000;
    -webkit-box-shadow: 0 0 0px 1000px rgba(0, 0, 0, 0) inset;
    transition: background-color 5000s ease-in-out 0s;
  }


  table {
    width: 100%;
  }

  form div {
    position: relative;
  }

  .form-control {
    box-shadow: none;
    outline: 0;
    border-radius: 0;

    &:focus {
      box-shadow: none;
    }
  }

  .p-0 {
    padding: 0 !important;
  }

  .pl-0 {
    padding-left: 0;
  }

  .pr-0 {
    padding-right: 0;
  }

  .pt-160 {
    padding-top: 160px;
    @media (max-width: 767px) {
      padding-top: 80px;
    }
  }

  .pb-160 {
    padding-bottom: 160px;
    @media (max-width: 767px) {
      padding-bottom: 80px;
    }
  }

  .pt-80 {
    padding-top: 80px;
    @media (max-width: 767px) {
      padding-top: 80px;
    }
  }

  .pb-80 {
    padding-bottom: 80px;
    @media (max-width: 767px) {
      padding-bottom: 80px;
    }
  }


  .mt-160 {
    margin-top: 160px;
    @media (max-width: 767px) {
      margin-top: 80px;
    }
  }

  .mb-160 {
    margin-bottom: 160px;
    @media (max-width: 767px) {
      margin-bottom: 80px;
    }
  }

  .pb-130 {
    padding-bottom: 130px;
    @media (max-width: 767px) {
      padding-bottom: 60px;
    }
  }

  .pt-100 {
    padding-top: 100px;
    @media (max-width: 767px) {
      padding-top: 60px;
    }
  }

  .pb-100 {
    padding-bottom: 100px;
    @media (max-width: 767px) {
      padding-bottom: 60px;
    }
  }


  .MuiDrawer-paper {
    width: 500px !important;
    padding: 20px;
    @media (max-width: 767px) {
      width: 100% !important;
    }
  }

  .swiper-button-disabled {
    opacity: 0.8 !important;
    pointer-events: none;
  }

  @media (min-width: 1550px) {
    .container {
      //min-width: 1366px;
      min-width: 85%;
      margin: auto;
    }
  }

  @media (max-width: 1199px) and (min-width: 768px) {
    .container, .container-lg, .container-md, .container-sm {
      max-width: 90%;
      margin: auto;
    }
  }


  @media (max-width: 767px) {
    .container, .container-sm {
      max-width: 100%;
    }
  }

  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  input[type=number] {
    -moz-appearance: textfield;
  }


  //react select
  .css-yk16xz-control, .css-1pahdxg-control {
    height: 50px;
    border-radius: 0 !important;
    padding-left: 5px;
    font-size: 16px;
    outline: none !important;
    border-color: #D9D9D9 !important;
    box-shadow: none !important;

    .css-1wa3eu0-placeholder {
      font-weight: 300;
      line-height: 21px;
      color: rgba(0, 0, 0, 0.5);
      outline: none;
    }

    .css-1okebmr-indicatorSeparator {
      display: none;
    }

    .css-tlfecz-indicatorContainer, .css-1gtu0rj-indicatorContainer {
      margin-right: 10px;
    }
  }

  //.css-2613qy-menu {
  //  border-radius: 0 !important;
  //  margin-top: 0 !important;
  //}

  //animation class


  .info-window {
    max-width: 200px;
  }

  .gm-style-iw {
    border-radius: 0 !important;
  }

  .swiper-pagination-bullet {
    outline: none;
  }

  .css-nmuc1a-menu {
    z-index: 5 !important;
  }


  .map-info__img {
    img {
      height: 100px;
      margin-bottom: 12px;
      object-fit: cover;
    }
  }

  .map-info__content {
    h4 {
      font-size: 20px;
    }

    p {
      margin-bottom: 5px;
    }
  }

  .overlay {
    position: fixed;
    height: 100vh;
    width: 100%;
    //background-color: rgba(0,0,0,0.5);
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 9;
    display: none;

    &.show {
      display: block;
    }
  }

  .form-control.has-error {
    border-color: #dc004e !important;
  }

  .has-error .find-retainer-filter__control {
    border-color: #dc004e !important;
  }

  //preloader
  .content-loader {
    position: absolute;
    height: 70%;
    width: 70%;
    display: -webkit-box;
    display: -webkit-flex;
    display: -ms-flexbox;
    display: flex;
    justify-content: center;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
  }

  .loading-before-submit {
    position: fixed;
    height: 100vh;
    width: 100%;
    bottom: 0;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.65);
    z-index: 9;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      height: 40px;
    }
  }


  .swiper-slide {
    height: auto;
  }

  .slick-slide {
    div {
      outline: none !important
    }
  }

  button, button:active, button:focus, button:focus-visible {
    outline: none !important;
    box-shadow: none !important;
  }


  .hover {
    position: relative;
    overflow: hidden;

    span {
      z-index: 2;
    }

    &:after {
      content: '';
      position: absolute;
      height: 0;
      width: 0;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      margin: auto;
      background-color: ${hover};
      transition: all .5s ease;
      border-radius: 19px;
    }

    &:hover {
      &:after {
        height: 100%;
        width: 100%;
      }
    }
  }


  .modal-backdrop {
    background-color: rgb(34 31 31 / 90%);
    min-width: 100%;
    //z-index: 9999;

    &.show {
      opacity: 1;
    }
  }


  .valid {
    color: ${hover};
    position: absolute;
    font-size: 12px;
    top: 44px;
  }

  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
  }


  //menu fixed
  .scroll-down .menu-desktop {
    transform: translate3d(0, -100%, 0);
  }

  .scroll-up .menu-desktop {
    background-color: #fff;

    .menu-desktop__hamburger__lines {
      &__inner .line {
        background-color: #191818;
      }

      p {
        color: #191818;
      }
    }

    .menu-desktop__hamburger .controller svg {
      path {
        fill: #191818;
      }

      line {
        stroke: #191818;
      }
    }

    .dc-btn a {
      color: #191818;

      &:hover {
        color: #191818 !important;
      }

      &:after, &:before {
        box-shadow: 0 0 0 1px #191818;
      }
    }
  }

  .form-control:disabled {
    background-color: transparent;
  }

  @media (max-width: 600px) {
    .prevent-overflow {
      overflow: hidden;
      height: 100vh;
    }
  }

  .Toastify__toast-container {
    z-index: 99999999;
  }

  .mobile-menu {
    #fb-root, .fb_reset {
      display: none !important;
      opacity: 0 !important;
      visibility: hidden !important;
    }
  }

  .slick-slide {
    -webkit-transform: translate3d(0, 0, 0);
  }


  //menu scroll 
  .scroll-down .desktop-menu {
    transform: translate3d(0, -100%, 0);

    .desktop-menu-logo {
      svg {
        height: 50px !important;
        box-shadow: none;
      }
    }

  }

  .scroll-up .desktop-menu {
    .desktop-menu-logo-sticky {
      display: none;

      svg {
        height: 50px;
      }
    }

    .desktop-menu-logo {


      svg {
        height: 50px !important;
        box-shadow: none;
      }
    }
  }


  .desktop {

  }

  .tab-mobile {
    display: none;
  }

  .mobile {
    display: none;
  }

  @media (max-width: 992px) {
    .desktop {
      display: none !important;

    }

    .tab-mobile {
      display: block;
    }
  }

  @media (max-width: 767px) {
    .desktop {
      display: none;
    }

    .mobile {
      display: block !important;
    }

  }


  //modal
  .modal {
    background: #FBF9F3;
    z-index: 999999;

    .modal-dialog {
      background: #FBF9F3;

    }

    .modal-header {
      padding: 20px 0 0px;
      margin-bottom: 10px;
      border: none;

      .btn-close {
        display: none;
      }

      .container {
        padding: 0;
        margin: 0;
        width: 100%;
        max-width: 100% !important;

        .row {
          margin: 0;
          width: 100%;

          .header_wrap {
            padding: 0;
            display: flex;
            justify-content: flex-end;

            h4 {
              letter-spacing: 0.5px;
            }

          }
        }
      }

      .close_button {
        svg {
          #hover_circle {
            transition: all .3s ease;

          }

          line {
            transition: all .3s ease;

          }
        }

        cursor: pointer;

        &:hover {
          svg {
            #hover_circle {
              r: 24px;
            }

            line {
              stroke: white;
            }
          }
        }
      }
    }

    .modal-dialog {
      margin: 0;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      max-width: 100%;
    }

    .modal-content {
      border-radius: 0;
      padding: 0px 70px;
      background: #fbf9f3;
      border: none !important;

      .close {
        height: 50px;
        width: 50px;

        background-size: 25px;
        background-position: center;
        padding: 0;
        background-repeat: no-repeat;
        position: absolute;
        right: -34px;

        opacity: 1;
        top: 16px;
        transition: all .3s ease;


        span {
          display: none;
        }

      }
    }

    .modal-body {
      padding: 0;

      .swiper-button-prev, .swiper-button-next {
        display: none;
      }

      .container {
        padding: 0;
        margin: 0;
        width: 100%;
        max-width: 100% !important;

        .row {
          margin: 0;
          width: 100%;

          .left_col {
            &__content {
              padding-bottom: 70px;

              &.sizeLeft {
                .content {
                  padding-bottom: 0 !important;
                }
              }

              p {
                margin-bottom: 24px;
                color: #32355D;

                &:last-child {
                  margin-bottom: 0;
                }
              }

              .content {
                position: relative;
                padding-bottom: 40px;

                &:after {
                  position: absolute;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  width: 100%;
                  height: 2px;
                  //content: '';
                  display: none !important;
                  background: #32355D;
                }
              }


              .update_content {
                .single_item {
                  display: flex;
                  margin-bottom: 40px;
                  margin-top: 35px;

                  &:last-child {
                  }

                  .icon {
                    margin-right: 20px;
                  }

                  .text {
                    p {
                      color: #32355D;
                      font-size: 12px;
                      font-weight: 500;
                      line-height: 20px;
                      margin: 0;
                    }

                    h5 {
                      font-family: 'Baloo Chettan 2';
                      font-size: 16px;
                      font-weight: bold;
                      line-height: 20px;
                      color: #18AEAE;
                    }

                    h6 {
                      font-family: 'Baloo Chettan 2';
                      font-size: 16px;
                      font-weight: bold;
                      line-height: 20px;
                      color: #18AEAE;

                    }
                  }
                }
              }


              .note {
                p {
                  color: #32355D !important;
                  font-size: 12px !important;
                  font-weight: 500 !important;
                  line-height: 20px !important;
                  margin: 0;
                }
              }
            }

            .size {
              position: relative;
              padding-bottom: 20px;
              padding-top: 20px;

              &:after {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                width: 100%;
                height: 2px;
                //content: '';
                background: #32355D;
              }

              p {
                font-weight: 600;
                font-size: 20px;
                line-height: 28px;
                color: #32355D;
                margin-bottom: 10px;

              }

              ul {
                display: flex;
                flex-wrap: wrap;
                row-gap: 15px;

                li {
                  margin-bottom: 0px;
                  background: #18AEAE;
                  border-radius: 21px;
                  padding: 12px 16px;
                  font-size: 12px;
                  font-weight: 600;
                  color: #FFFFFF;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  height: 41px;
                  min-width: 41px;
                  margin-right: 20px;

                  &:last-child {
                    margin-right: 0;
                  }
                }
              }
            }

            .button_wrapper {
              display: flex;

              .dc-btn {
                &:first-child {
                  margin-right: 30px;
                }
              }
            }
          }

          .right_col {
            .custombar {

            }

            position: relative;

            .navigation {


              li {
                cursor: pointer;

                &:first-child {
                  position: absolute;
                  left: 0;
                  top: 50%;
                  transform: translateY(-50%);
                  z-index: 99;
                }

                &:last-child {
                  position: absolute;
                  right: 0;
                  top: 50%;
                  transform: translateY(-50%);
                  z-index: 99;
                }


                svg {
                  #Ellipse_605 {
                    transition: 0.7s all ease;
                  }

                  #Ellipse_607 {
                    transition: 0.7s all ease;
                  }
                }

                &:hover {
                  svg {
                    #Ellipse_605, #Ellipse_607 {
                      r: 25px;
                      //stroke: #FF6F96;
                    }
                  }
                }

              }
            }

            &__content {


              table {
                border-collapse: collapse;

                tr {
                  border-bottom: 1px solid rgba(50, 53, 93, 0.3);

                  td {
                    font-size: 20px;
                    font-weight: bold;
                    color: #32355D;
                    line-height: 28px;
                    padding: 15px 0;
                    width: 50%;

                  }

                  &:first-child {
                    border-bottom: 2px solid rgba(50, 53, 93, 1);

                    td {
                      font-weight: 500;
                      padding-top: 0;
                    }
                  }
                }
              }
            }

            .footer {
              p {
                font-size: 12px;
                font-weight: 500;
                line-height: 20px;
                color: #32355D;
              }

              .flex {
                display: flex;
                justify-content: space-between;
                align-items: center;

                .text {
                  width: 65%;

                  h3 {
                    font-size: 28px;
                    font-weight: bold;
                    line-height: 30px;
                    color: #18AEAE;

                  }

                  p {
                    font-familty: 'Baloo Chettan 2';
                    font-size: 16px;
                    font-weight: bold;
                    line-height: 20px;
                    color: #18AEAE;
                    margin-top: 5px;
                  }
                }
              }
            }

            .image-wrapper {
              position: relative;
              padding-top: calc(504 / 570 * 100%);

              &.size {
                padding-top: 75%;

                img {
                  object-fit: contain !important;
                }
              }
            }
          }
        }
      }

      tbody {
        tr {
          &:nth-of-type(1) td {
            border-top: 0;
          }

          td {
            padding: 20px;
            font-size: 14px;
            font-weight: 300;
            border-color: #DFE6E5;

            &:nth-of-type(1) {
              padding-left: 0;
              font-size: 16px;
              font-weight: 400;
              color: rgba(0, 0, 0, 0.51);
            }

            p {
              font-size: 14px;
              font-weight: 300;
              margin-bottom: 10px;
            }
          }

          &:nth-last-of-type(1) {
            td p:last-child {
              margin-bottom: 0;
            }

            border-bottom: 1px solid #DFE6E5;
          }
        }
      }
    }


    .simplebar-offset, .main_scroll, .custombar, .simplebar-mask, .simplebar-content-wrapper, .simplebar-height-auto-observer-wrapper, .simplebar-scrollbar, simplebar-visible {
      &::-webkit-scrollbar, &::-webkit-scrollbar-track, &::-webkit-scrollbar-thumb, &::-webkit-scrollbar-thumb:hover {
        display: none;
        width: 0;
      }


    }

    .simplebar-scrollbar {
      display: none !important;
    }
  }

  //size calculator
  .size_calculator {

    .form-group {
      .form-control {
        background: transparent;
        border-bottom: 1px solid #32355D;
        border-left: none;
        border-right: none;
        border-top: none;
        padding: 0;
        font-size: 16px;
        font-weight: 500;
        line-height: 24px;
        padding-bottom: 15px;
        margin-bottom: 40px;
        color: #32355D;
      }
    }

    .css-2b097c-container{
      margin-bottom: 30px;
    }
    
    .filter__menu {
      padding: 0;
      margin: 5px 0 0;
      border: none;
      box-shadow: 0 5px 10px rgba(0, 0, 0, 0.2) !important;
      //border-radius: 25px;
      //background: #18AEAE;
      z-index: 999;
      ul {
        padding: 0;
        margin: 0;

        li {
          padding: 0;
          margin: 0;
        }
      }

    }

    .filter__control {
      border-radius: 25px !important;
      background: #18AEAE;
      padding: 0 20px;

      
      .filter__value-container {
        padding: 0;
      }

      .filter__indicator {
        padding-right: 0;
        margin-right: 0;
        svg{
          fill: white;
        }
      }

      .filter__placeholder, .filter__single-value {
        font-size: 12px;
        font-weight: 500;
        color: #FFFFFF;
        border: none !important;
      }
    }
  }


  //experter
  .experter {
    .right_col {
      .image-wrapper {
        padding-top: 100% !important;
        margin-bottom: 10px;
      }

      .experth3 {
        color: #18AEAE;
        font-weight: 700;
      }

      .expertp {
        color: #32355D;
        line-height: 20px;
      }
    }

    .left_col {
      padding-left: 70px !important;
    }

    .left_col__content {
      .content {
        p {
          font-size: 16px !important;
          font-weight: 500 !important;
        }
      }
    }
  }

  @media (max-width: 767px) {


    .experter {
      .main_scroll {
        margin-top: 105px !important;
      }

      .left_col {
        padding-left: 0px !important;
      }

    }


    .modal.size_calculator .modal-body {
      .left_col__content {
        padding-bottom: 0 !important;

        .content {
          padding-bottom: 0 !important;
        }
      }

      .right_col {
        .navigation {
          &.mobile {
            display: flex;
            margin-bottom: 40px;

            li {
              display: inline-block;
              position: relative !important;
              left: unset !important;
              top: unset !important;
              transform: unset !important;

              &:first-child {
                margin-right: 20px;
              }
            }
          }
        }

        .note {
          margin-top: 80px;

          p {
            color: #32355D;
            font-size: 12px;
            font-weight: 500;
            line-height: 20px;
            margin: 0;
          }
        }
      }

      .right_col__content {
        .image-wrapper {
          //padding-top: calc(238 / 345 * 100%)  !important;
        }


        .footer {
          margin-top: 20px;

          p {
            font-size: 12px;
            font-weight: 500;
            line-height: 20px;
            color: #32355D;
          }

          .flex {
            display: flex;
            justify-content: unset;
            align-items: flex-start !important;
            flex-direction: column;

            .text {
              width: 100% !important;
              margin-bottom: 40px;
            }
          }
        }
      }
    }

    .modal {
      .modal-header {
        padding: 0;
        margin-bottom: 0px;
        position: absolute;
        right: 15px;
        top: 15px;
        z-index: 999;

        h4 {
          padding-right: 30px;
        }
      }

      .modal-content {
        padding: 0 15px;
      }

      .modal-body {
        .left_col__content {
          padding-bottom: 40px !important;
        }


        .left_col {
          margin-top: 30px;
        }

        .container .row {
          margin: 0;
          width: 100%;
          //flex-direction: column-reverse;

        }
      }

      .simplebar-offset {
        &::-webkit-scrollbar, &::-webkit-scrollbar-track, &::-webkit-scrollbar-thumb, &::-webkit-scrollbar-thumb:hover {
          display: none;
          width: 0;
        }


      }

      .main_scroll {
        height: calc(100vh - 100px);
        margin-top: 30px;
        padding-bottom: 80px;

        &::-webkit-scrollbar, &::-webkit-scrollbar-track, &::-webkit-scrollbar-thumb, &::-webkit-scrollbar-thumb:hover {
          display: none;
          width: 0;
        }
      }

      .simplebar-mask, .simplebar-content-wrapper {
        height: auto;
        overflow: visible;
      }

      .custombar {
        padding-bottom: 0px;
        height: auto !important;

        &::-webkit-scrollbar, &::-webkit-scrollbar-track, &::-webkit-scrollbar-thumb, &::-webkit-scrollbar-thumb:hover {
          display: none;
          width: 0;
        }
      }
    }
  }


  .pregnancy_calculator {
    .left_col__content {
      .form-group {
        max-width: 65%;
      }

      .react-datepicker__input-container {
        border-radius: 25px !important;
        background: #18AEAE;
        padding: 0 30px;
        box-shadow: none;
        border: none;
        height: 50px;
        display: flex;
        position: relative;

        &:after {
          height: 20px;
          width: 20px;
          background-repeat: no-repeat;
          background-size: contain;
          position: absolute;
          right: 30px;
          top: 14.5px;
          content: '';
          background: url('images/static/calendar.svg');
        }

        input {
          background: transparent;
          box-shadow: none;
          border: none;
          font-size: 12px;
          font-weight: 500;
          color: #FFFFFF;
          border: none !important;
          width: 100%;

          &::placeholder {
            border: none;
            outline: none;
            color: #FFFFFF;

          }

          &:focus {
            border: none;
            outline: none;
            color: #FFFFFF;

          }
        }
      }

      hr {
        margin-top: 80px;
        margin-bottom: 40px;
        border: 1px solid #32355D;
      }

      .result {
        margin-top: 80px;
        padding-left: 0px;

        p {
          color: #32355D;
          font-size: 12px;
          font-weight: 500;
          line-height: 20px;
        }

        h3 {
          color: #18AEAE;
          font-size: 28px;
          font-weight: bold;
          line-height: 35px;
        }
      }

      .how_it_work {
        h3 {
          font-size: 36px;
          font-weight: 600;
          line-height: 44px;
          margin-bottom: 40px;
          color: #32355D;
        }

        .ques {
          margin-bottom: 40px;

          &:last-child {
            margin-bottom: 0;
          }

          h4 {
            font-size: 20px;
            font-weight: 600;
            line-height: 28px;
            margin-bottom: 10px;
            color: #18AEAE;
          }

          p {
            color: #32355D;
          }

          ul {
            color: #32355D;
            margin-bottom: 24px;

            li {
            }
          }
        }

      }
    }

    .right_col__content {
      .result {
        margin-top: 95px;
        padding-left: 30px;

        p {
          color: #32355D;
          font-size: 12px;
          font-weight: 500;
          line-height: 20px;
        }

        h3 {
          color: #18AEAE;
          font-size: 28px;
          font-weight: bold;
          line-height: 35px;
        }
      }
    }
  }


  .react-datepicker__day-name, .react-datepicker__day, .react-datepicker__time-name{
    color: #32355D !important;
  }
  
  @media (max-width: 767px) {
    .pregnancy_calculator .left_col__content .form-group {
      max-width: 100%;
    }
  }


  .pregnancy_calculator_weight {

    &.growth {

    }

    .css-yk16xz-control {
      padding: 0;
      border-left: 0;
      border-right: 0;
      border-top: 0;
      border-bottom: 0;
      background: transparent;
      opacity: 1;
    }

    .css-yk16xz-control .css-1wa3eu0-placeholder, .css-1pahdxg-control .css-1wa3eu0-placeholder {
      padding: 0;
      font-size: 16px;
      font-weight: 500;
      line-height: 40px;
      margin-bottom: 0;
      color: rgba(50, 53, 93, 0.5);
    }

    .css-g1d714-ValueContainer {
      padding: 0;
      font-size: 16px;
      font-weight: 500;
      line-height: 40px;
      margin-bottom: 0;
      color: #32355D;
    }

    .css-yk16xz-control .css-tlfecz-indicatorContainer, .css-1pahdxg-control .css-tlfecz-indicatorContainer, .css-yk16xz-control .css-1gtu0rj-indicatorContainer, .css-1pahdxg-control .css-1gtu0rj-indicatorContainer {
      margin-right: 0;
      padding-right: 0;
    }

  .css-2b097c-container{
    border-bottom: 1px solid #32355D;  
    margin-bottom: 40px;
  }


    .left_col {
      .left_col__content {
        display: flex;
        padding-bottom: 0 !important;

        flex-wrap: wrap;
        justify-content: space-between;

        .content, .result_wrp {
          flex: 0 0 calc(50% - 15px);
          width: calc(50% - 15px);
          padding-bottom: 0 !important;
        }

        .result_wrp {
          display: flex;
          align-items: flex-start;
          justify-content: center;

          h3 {
            color: #18AEAE;
            margin-bottom: 10px;
          }

          p {
            font-size: 20px;
            font-weight: bold;
            line-height: 28px;
            color: #32355D;
          }
        }

        .form-group {
          .flex {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;

            .form-group {
              flex: 0 0 calc(50% - 15px);
              width: calc(50% - 15px);
            }
          }

          .form-control {
            background: transparent;
            border-bottom: 1px solid #32355D;
            border-left: none;
            border-right: none;
            border-top: none;
            padding: 0;
            font-size: 16px;
            font-weight: 500;
            line-height: 24px;
            padding-bottom: 15px;
            margin-bottom: 40px;
            color: #32355D;

            &::placeholder {
              color: rgba(50, 53, 93, 0.5);
            }
          }

        }

        label {
          display: inline-flex;
          align-items: center;
          height: 30px;
          position: relative;
          padding-left: 50px;
          margin-bottom: 0px;
          cursor: pointer;
          font-size: 18px;
        }

        //label input[type="checkbox"] {
        //  display: none;
        //}

        .label-text {

          color: #323;
          font-size: 16px;
          font-weight: 500;
          line-height: 24px;

        }


        label {
          display: inline-block;
          position: relative;
          padding-left: 50px;
          margin-bottom: 0px;
          cursor: pointer;
          font-size: 18px;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
        }

        /* Hide the browser's default checkbox */

        label input {
          position: absolute;
          opacity: 0;
          cursor: pointer;
          height: 0;
          width: 0;
        }

        /* Create a custom checkbox */

        label input:checked {

        }

        .checkmark {
          position: absolute;
          top: 0;
          left: 0;
          height: 30px;
          width: 30px;
          background-color: transparent;
          border: 1px solid #32355D;
          border-radius: 50%;
        }

        /* On mouse-over, add a grey background color */

        label:hover input ~ .checkmark {
          background-color: transparent;

        }

        /* When the checkbox is checked, add a blue background */

        label input:checked ~ .checkmark {
          background-color: #18AEAE;
          border: 1px solid #18AEAE;

        }

        /* Create the checkmark/indicator (hidden when not checked) */

        .checkmark:after {
          content: "";
          position: absolute;
          display: none;
        }

        /* Show the checkmark when checked */

        label input:checked ~ .checkmark:after {
          display: block;
        }

        /* Style the checkmark/indicator */

        label .checkmark:after {
          left: 0 !important;
          top: 0 !important;
          background-image: url(/images/static/tik.svg);
          background-repeat: no-repeat;
          background-size: 15px;
          background-position: center !important;
          width: 100%;
          height: 100%;
          bottom: 0 !important;
          right: 0 !important;
          transform: none !important;
          border: none !important;
          border-width: none !important;
        }


        //.checkbox {
        //  display: inline-block;
        //  width: 30px;
        //  height: 30px;
        //  margin-right: 10px;
        //  background-color: transparent;
        //  border: 1px solid #32355D;
        //  border-radius: 50%;
        //  vertical-align: middle;
        //  position: absolute;
        //  left: 0;
        //  top: 50%;
        //  transform: translateY(-50%);
        //}
        //
        //.checkbox:before {
        //  position: absolute;
        //  display: block;
        //  background: #18AEAE;
        //  border: 1px solid #18AEAE;
        //  background-image: url(/images/static/tik.svg);
        //  -webkit-transition: all 0.2s ease;
        //  transition: all 0.2s ease;
        //  position: absolute;
        //  opacity: 1;
        //  content: '';
        //  width: 30px;
        //  height: 30px;
        //  background-size: 15px;
        //  background-repeat: no-repeat;
        //  opacity: 1;
        //  border-radius: 50%;
        //  background-position: center !important;
        //  transform: translate(-50%, -50%) !important;
        //  top: 50%;
        //  left: 50%;
        //}

        //label input[type="checkbox"]:checked + .checkbox:before {
        //  opacity: 0;
        //}
      }

    }

    .right_col__content {
      hr {
        margin-top: 40px;
        margin-bottom: 40px;
        border: 1px solid #32355D;
      }

      .flex {
        display: flex;
        padding-bottom: 0 !important;

        flex-wrap: wrap;
        justify-content: space-between;

        tr {
          td {
            width: auto;

            &:first-child {
              width: 80% !important;
            }

          }

          &:last-child {
            border-bottom: none !important;
          }
        }

        .content, .result_wrp {
          flex: 0 0 calc(33.333333% - 30px);
          width: calc(33.333333% - 30px);
          padding-bottom: 0 !important;
        }
      }

      .how_it_work {
        h3 {
          font-size: 36px;
          font-weight: 600;
          line-height: 44px;
          margin-bottom: 40px;
          color: #32355D;
        }

        .ques {
          margin-bottom: 40px;

          &:last-child {
            margin-bottom: 0;
          }

          h4 {
            font-size: 20px;
            font-weight: 600;
            line-height: 28px;
            margin-bottom: 10px;
            color: #18AEAE;
          }

          p {
            color: #32355D;
          }

          ul {
            color: #32355D;
            margin-bottom: 24px;

            li {
            }
          }
        }

      }

      .note {
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
        color: #32355D;
        margin: 40px 0;

        a {
          color: #18AEAE;
          text-decoration: underline;
        }
      }
    }

    .modal-content {
      border: none !important;
    }
  }

  @media (max-width: 767px) {
    .modal.pregnancy_calculator_weight {
      .left_col__content {
        flex-direction: column;

        .content, .result_wrp {
          flex: 0 0 calc(100% - 0px);
          width: calc(100% - 0px);
          padding-bottom: 0 !important;
        }

        .result_wrp {
          margin: 80px 0;
          text-align: center;
        }
      }
    }

    .right_col__content {
      .note {
        margin: 0;
      }

      .flex {
        overflow-y: scroll;

        .content {
          flex: 0 0 calc(100% - 30px) !important;
          width: calc(100% - 30px) !important;
          margin: 0 30px 0 0;
        }
      }


    }


  }


  //right to us
  .gph_modal.experter.write-to-us-modal {
    position: relative;

    .modal-header {
      padding: 0;
      margin: 0;
    }

    .modal-content {
      padding-left: 0 !important;
    }

    .header_wrap {
      position: absolute;
      top: 20px;
      right: 70px;
      z-index: 9;
    }

    .left_col {
      padding-left: 100px !important;
      padding-top: 80px !important;
    }

    .right_col__content {
      .image-wrapper {
        //padding-top: calc(768 / 598 * 100%) !important;
        padding-top: 100vh !important;
      }
    }


    .contact-map {

      &__form {
        background: transparent;
        //box-shadow: 0 0 15px rgba(0, 0, 0, 0.08);
        height: 100%;


        .form {
          .flex {
            display: flex;
          }

          .form-group {
            margin-bottom: 40px;

            &:last-child {
              margin-bottom: 0;
            }

            &.width-fit {
              margin-top: 30px;
            }

            .filter__control {
              border-style: none;
              border-bottom-style: solid;
              border-width: 1px;
              border-color: #32355D !important;
              padding: 0;
              background: transparent;
              border-bottom: 1px solid #32355D;
              border-left: none;
              border-right: none;
              border-top: none;

              .filter__value-container {
                padding: 0;
              }
            }

            .form-control {
              background: transparent;
              border-bottom: 1px solid #32355D;
              border-left: none;
              border-right: none;
              border-top: none;
              padding: 0;
              padding-bottom: 15px;
              margin-bottom: 40px;
              color: #32355D;
              font-size: 16px;
              font-weight: 500;
              line-height: 24px;

              &::placeholder {
                color: rgba(50, 53, 93, 0.5);
              }
            }


            &.clipped {
              //object-fit: cover;
              -webkit-clip-path: url(#my-clip-path);
              clip-path: url(#my-clip-path);
              top: -25px;
            }

            &.upload {

              input {
                width: 260px;
                text-align: center;
                position: relative;
                margin: 0;
                padding: 0;
                height: 50px;
                border: none;

                &:after {
                  padding: 0 15px;
                  text-overflow: ellipsis;
                  overflow: hidden;
                  content: attr(selectedfile);
                  position: absolute;
                  height: 100%;
                  width: 100%;
                  left: 0;
                  right: 0;
                  top: 0;
                  color: #FF6F96;
                  text-align: center;
                  background: #FBF9F3;
                  line-height: 50px;
                  font-size: 20px;
                  font-family: 'Baloo Chettan 2';
                  font-weight: bold;
                  cursor: pointer;
                  background-image: url('/images/static/button_border.png');
                  background-size: 100% 50px;
                  background-repeat: no-repeat;
                  background-repeat: no-repeat;
                }


                &:hover {
                  &:after {
                    background: #18AEAE !important;
                    color: white;

                    //width: calc(100% - 10px);
                    //-webkit-transition: left 0.25s ease-in-out, right 0.25s ease-in-out, width 0.25s ease-in-out;
                    //transition: left 0.25s ease-in-out, right 0.25s ease-in-out, width 0.25s ease-in-out;


                  }
                }

                &.nexttext:after {
                  content: attr(selectedfilename);


                }
              }
            }

            &.second-upload {
              margin-left: 30px;

              input {
                width: 200px !important;
                text-align: center;
                position: relative;
                margin: 0;
                padding: 0;
                height: 50px;
                border: none;

                &:after {
                  padding: 0 15px;
                  text-overflow: ellipsis;
                  overflow: hidden;
                  content: attr(selectedfilename);
                  position: absolute;
                  height: 100%;
                  width: 100%;
                  left: 0;
                  right: 0;
                  top: 0;
                  color: #FF6F96;
                  text-align: center;
                  background: #FBF9F3;
                  line-height: 50px;
                  font-size: 20px;
                  font-family: 'Baloo Chettan 2';
                  font-weight: bold;
                  cursor: pointer;
                  background-image: url('/images/static/button_border.png');
                  background-size: 100% 50px;
                  background-repeat: no-repeat;
                  trantision: 0.7s all ease;

                }

                &:hover {
                  &:after {
                    background: #18AEAE !important;
                    color: white;
                    trantision: 0.7s all ease;


                    //width: calc(100% - 10px);
                    //-webkit-transition: left 0.25s ease-in-out, right 0.25s ease-in-out, width 0.25s ease-in-out;
                    //transition: left 0.25s ease-in-out, right 0.25s ease-in-out, width 0.25s ease-in-out;


                  }
                }


              }
            }


            .filter__placeholder {
              color: rgba(50, 53, 93, 0.5);
              font-weight: 500;
            }

            .filter__indicator {
              padding-right: 0;
              margin-right: 0;
            }

            textarea {
              min-height: 85px;
              resize: none;
            }
          }
        }
      }


      &__image {
        padding-top: calc(840 / 942 * 100%);
        position: relative;
        height: 100%;

        a {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: 0;
          z-index: 1;
        }
      }
    }

    @media (max-width: 767px) {
      .contact-map {

        &__left {
          padding: 0 15px !important;
        }

        &__right {
          padding: 0 15px !important;

        }

        &__form {
        }
      }
    }
  }

  @media (max-width: 767px) {
    .gph_modal.experter.write-to-us-modal {
      .right_col__content .image-wrapper {
        padding-top: 70vh !important;
      }

      .left_col {
        padding-left: 15px !important;
        padding-right: 15px !important;
        padding-top: 40px !important;
        padding-bottom: 40px !important;
      }

      .contact-map__form .form .flex {
        flex-direction: column;

        .second-upload {
          margin-left: 0;
        }
      }

      .modal-content {
        padding: 0;
      }

      .header_wrap {
        position: absolute;
        top: 15px;
        right: 15px;
        z-index: 9;
      }

      .custombar {
        height: 100vh !important;
      }
    }
  }

  //page loader
  .page-loader {
    position: fixed;
    background-color: ${hover};
    width: 100vw;
    z-index: 999999999;
    overflow: hidden;
    //opacity: 0;
    //height: 100vh;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    //left: 0; //width: 0;
    //transition: all 2.6s ease;
    //.anim-logo {
    //  width: 130px;
    //  overflow: hidden;
    //  height: fit-content;
    //  position: absolute;
    //  left: 0;
    //  right: 0;
    //  top: 0;
    //  bottom: 0;
    //  opacity: 0;
    //  margin: auto;
    //  z-index: 2;
    //
    //  img {
    //    height: 55px;
    //  }
    //}

    //.hide-logo {
    //  background-color: #010A1A;
    //  width: 50%;
    //  height: 100vh;
    //  top: 0;
    //  left: 0;
    //  right: 0;
    //  margin: auto;
    //  position: absolute;
    //  z-index: 999;
    //}

    .pre-loader__img {
      //position: fixed;
      height: 100px;
      width: 100px;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 99999999;

      //flex: 1;
      margin: auto;
      opacity: 0;

      img {
        display: block;
        height: 60px;
      }

      .top {
      }

      .bottom {
        height: 30px;
        margin-top: 5px;
        animation: flip 1s linear infinite;
      }

      @keyframes flip {
        0% {
          transform: rotateY(0deg)
        }
        100% {
          transform: rotateY(180deg)
        }
      }
    }

  }

  //loader 
  .loading-before-content {
    position: fixed;
    height: 100%;
    width: 100%;
    bottom: 0;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.55);
    z-index: 9999999;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: auto;

    img {
      height: 40px;
    }

    @keyframes ldio-2p01d405ya4 {
      0% {
        transform: translate(-50%, -50%) rotate(0deg);
      }
      100% {
        transform: translate(-50%, -50%) rotate(360deg);
      }
    }

    .ldio-2p01d405ya4 div {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 5px solid #18AEAE;
      border-top-color: #FF6F96;

      border-radius: 50%;
    }

    .ldio-2p01d405ya4 div {
      animation: ldio-2p01d405ya4 1s linear infinite;
      top: 100px;
      left: 100px
    }

    .loadingio-spinner-rolling-qx6ynrq7t2 {
      width: 200px;
      height: 200px;
      display: inline-block;
      overflow: hidden;
      background: none;
    }

    .ldio-2p01d405ya4 {
      width: 100%;
      height: 100%;
      position: relative;
      transform: translateZ(0) scale(1);
      backface-visibility: hidden;
      transform-origin: 0 0; /* see note above */
    }

    .ldio-2p01d405ya4 div {
      box-sizing: content-box;
    }


  }

  .react-datepicker-popper[data-placement^=bottom] .react-datepicker__triangle::before, .react-datepicker-popper[data-placement^=bottom] .react-datepicker__triangle::after {
    border-bottom-color: #18AEAE;
  }

  .react-datepicker__year-read-view--down-arrow, .react-datepicker__month-read-view--down-arrow, .react-datepicker__month-year-read-view--down-arrow, .react-datepicker__navigation-icon::before {
    border-color: #fff !important;

  }

  .react-datepicker__day--today, .react-datepicker__day--selected, .react-datepicker__day:hover, .react-datepicker__month-text:hover, .react-datepicker__quarter-text:hover, .react-datepicker__year-text:hover {
    background: #18AEAE;
    color: #fff !important;;

  }

  .react-datepicker__day-name, .react-datepicker__day, .react-datepicker__time-name {
    color: #FF6F96;
  }

  .react-datepicker__current-month, .react-datepicker-time__header, .react-datepicker-year-header, .react-datepicker__day-name {
    color: #fff !important;

  }

  .react-datepicker__header {
    border-radius: 0 !important;
    background: #18AEAE;
    border-color: #18AEAE !important;
  }

  .react-datepicker {
    border-radius: 0 !important;
    border-color: #18AEAE !important;

  }


  .lg-backdrop {
    z-index: 999999;
  }

  .lg-outer {
    z-index: 999999999;
  }
  
  
  .duedate_calculator{
   .filter__indicator-separator{
      display: none !important;
    }
    .form-group{
      span{
        font-size: 12px;
    color: gray;
    margin: 0 0 5px;
    display: block;
      }
    }
  }

  .filter__menu{
    z-index: 999;
  }
  
`;



