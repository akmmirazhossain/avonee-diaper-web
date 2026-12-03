import React from 'react';
import styled from 'styled-components';
import TickerItem from "./TickerItem";


const TickerItemWrap = () => {


    return (
        <StyledTickerItemWrap className={`ticker-single-item`}>
            <TickerItem img={'images/home/icon1.svg'} title={'Dermatologist-tested '}
                        subtitle={'Designed to be gentle on skin.'}/>
            <TickerItem img={'images/home/icon2.svg'} title={'Pure Protection '}
                        subtitle={'Hypoallergenic, fragrance free diapers.'}/>
            <TickerItem img={'images/home/icon3.svg'} title={'Paraben-free'}
                        subtitle={'Perfectly soft on your baby’s delicate skin.'}/>
            <TickerItem img={'images/home/icon4.svg'} title={'The Best Materials'}
                        subtitle={'A touch of premium cotton'}/>

        </StyledTickerItemWrap>
    )
};

const StyledTickerItemWrap = styled.div`

`;


export default TickerItemWrap;
