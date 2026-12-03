import * as React from "react";
import Document, {Head, Main, NextScript, Html} from 'next/document';
import {ServerStyleSheet as StyledComponentSheets} from "styled-components";

export default class MyDocument extends Document {
    static async getInitialProps(ctx) {
        const styledComponentSheet = new StyledComponentSheets();
        const originalRenderPage = ctx.renderPage;

        try {
            ctx.renderPage = () =>
                originalRenderPage({
                    enhanceApp: (App) => (props) =>
                        styledComponentSheet.collectStyles(<App {...props} />),
                });
            const initialProps = await Document.getInitialProps(ctx);
            return {
                ...initialProps,
                styles: [
                    <React.Fragment key="styles">
                        {initialProps.styles}
                        {styledComponentSheet.getStyleElement()}
                    </React.Fragment>,
                ],
            };
        } finally {
            styledComponentSheet.seal();
        }
    }

    render() {
        return (

            <Html>
                <Head>
                    <link rel="icon" href="/images/static/fav.svg"/>
                    <link rel="preconnect" href="https://fonts.googleapis.com"/>
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin/>
                    <link href="https://fonts.googleapis.com/css2?family=Baloo+Chettan+2:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
                    <meta name="google-site-verification" content="ar3gu_TU1qgc6S92XBAtV5F_ZEyGzHk89uxoO88N7ps"/>

                    {/* Google Tag Manager - Initialize dataLayer first */}
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `
                                window.dataLayer = window.dataLayer || [];
                                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                                })(window,document,'script','dataLayer','GTM-NHZZ2CTF');
                            `,
                        }}
                    />
                    {/* End Google Tag Manager */}
                </Head>
                <body>
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-NHZZ2CTF"
                        height="0"
                        width="0"
                        style={{display:'none',visibility:'hidden'}}
                    />
                </noscript>
                {/* End Google Tag Manager (noscript) */}
                <Main/>
                <NextScript/>
                </body>
            </Html>
        );
    }
}

