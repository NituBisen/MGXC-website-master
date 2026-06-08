// import "../style/S8ExchangeAvailability.css";
// import leftIcon from "../assets/Exchange/Exchange-available.png"; 
// import btc from "../assets/Exchange/1.png";
// import eth from "../assets/Exchange/2.png";
// import ava from "../assets/Exchange/3.png";
// import sol from "../assets/Exchange/4.png";

// const ExchangeAvailability = () => {
//   return (
//     <section className="exchange-section">
//       <div className="exchange-box">
        
//         {/* Left Icon */}
//         <div className="exchange-left">
//           <img src={leftIcon} alt="Main Icon" />
//         </div>

//         {/* Center Content */}
//         <div className="exchange-center">
//           <h3>Exchange Availability</h3>
//           <p>Smart AI to prevent fraud in real-time.</p>
//         </div>

//         {/* Right Icons */}
//         <div className="exchange-right">
//           <span><img src={btc} alt="BTC" /></span>
//           <span><img src={eth} alt="ETH" /></span>
//           <span className="active"><img src={ava} alt="AVA" /></span>
//           <span><img src={sol} alt="SOL" /></span>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default ExchangeAvailability;









import React from 'react';
import '../Style/S8ExchangeAvailability.css';
import exchange from '../assets/Exchange/exchange.png'
import one from '../assets/Exchange/first.png'
import two from '../assets/Exchange/second.png'
import three from '../assets/Exchange/third.png'
import four from '../assets/Exchange/fourth.png'
import five from '../assets/Exchange/fifth.png'

const ExchangeCard = () => {
  return (
    <div className="exg-wrapper">
      <div className="exg-main-container">
        
        {/* Left Visual: Octagon without a surrounding container */}
        <div className="exg-gem-frame">
          <div className="exg-gem-rotator">
            <div className="exg-gem-inner-content">
              <img 
                src={exchange} 
                alt="Binance" 
                className="exg-main-logo-img"
              />
              <div className="exg-sparkle s1"></div>
              <div className="exg-sparkle s2"></div>
            </div>
          </div>
        </div>

        {/* Text Area */}
        <div className="exg-text-area">
          <h2 className="exg-headline-text">Exchange <span className="exg-faded-text">Availability</span></h2>
          <p className="exg-desc-text">Smart AI to prevent fraud in <br></br> real-time.</p>
        </div>

        {/* Overlapping Asset Icons */}
        <div className="exg-asset-row">
          <div className="exg-coin-unit"><img src={one} alt="BTC" /></div>
          <div className="exg-coin-unit"><img src={two} alt="ETH" /></div>
          <div className="exg-coin-unit"><img src={three} alt="AVAX" /></div>
          <div className="exg-coin-unit"><img src={four} alt="BUSD" /></div>
          <div className="exg-coin-unit"><img src={five} alt="AVAX2" /></div>
        </div>

      </div>
    </div>
  );
};

export default ExchangeCard;
