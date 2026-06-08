// import { useState } from 'react'
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import S1Hero from '../Components/S1Hero'
import S2LogoSlider from "../Components/S2LogoSlider"
import S3Ecosystem from '../Components/S3Ecosystem'
import S4TokenUtility from '../Components/S4TokenUtility'
import S5Pretokensale from '../Components/S5Pretokensale'
import S6Usecase from '../Components/S6Usecase'
import S8ExchangeAvailability from '../Components/S8ExchangeAvailability'
import S9Tokensale from '../Components/S9Tokensale'
import S10Tokenomics from '../Components/S10Tokenomics'
import S11Roadmap from '../Components/S11Roadmap'
import S12Whymox from '../Components/S12Whymox'
import S13Powered from '../Components/S13Powered'



function HomePage() {

  const location1 = useLocation();
  useEffect(() => {
    const scrollToElement = () => {
      const { search } = location1;
      const params = new URLSearchParams(search);
      const scrollToId = params.get('');

      if (scrollToId) {
        const element = document.getElementById(scrollToId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    scrollToElement();
  }, [location1]);

  return (
    <>
      <S1Hero />
      <S2LogoSlider />
      <S3Ecosystem />
      <S4TokenUtility />
      <S5Pretokensale />
      <S6Usecase />
       <S8ExchangeAvailability /> 
      <S9Tokensale />
      <S10Tokenomics />
      <S11Roadmap/>
      <S12Whymox />
      <S13Powered />
    </>
  )
}

export default HomePage;
