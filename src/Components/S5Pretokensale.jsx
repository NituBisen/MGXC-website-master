// import React from "react";
// import "../Style/S5Pretokensale.css";
// import copyIcon from "../assets/copy.png";

// const TokenSalepre = () => {
//   const contractAddress =
//     "0xb1651E542d200BFc9DD3d041Ce8baB96b2949945";

//   const handleCopy = () => {
//     navigator.clipboard.writeText(contractAddress);
//   };

//   return (
//     <section className="token-pre">
//       <div className="token-pre-wrapper">

//         {/* LEFT */}
//         <div className="pre-left">
//           <span className="pre-badge">
//             BUILT FOR EVERYONE. READY FOR THE FUTURE.
//           </span>

//           <h2 className="pre-title">
//             FAST, SMART WEB3 
//             TRADING WITH 
//             MGXCOIN.
//           </h2>

//           <p className="pre-desc">
//             With MGXCOIN, you stay ahead of every market move.
//             Built for speed, security, and real-world performance,
//             MGXCOIN positions you one step ahead when the market
//             jumps—giving you the advantage from day one.
//           </p>

//           <button className="pre-btn">PURCHASE NOW</button>
//         </div>

//         {/* RIGHT */}
//         <div className="pre-right">
//           <h3 className="sale-title">Token sale ends in:</h3>

//           <div className="timer">
//             {[
//               { value: "99", label: "Days" },
//               { value: "20", label: "Hours" },
//               { value: "39", label: "Minutes" },
//               { value: "00", label: "Seconds" },
//             ].map((item, i) => (
//               <div className="time-box" key={i}>
//                 <div className="time-circle">{item.value}</div>
//                 <span>{item.label}</span>
//               </div>
//             ))}
//           </div>

//           <div className="contribution-row">
//             <div className="connectleft-c"></div>
//             <div className="contribution-box">
//                 <span className="contribution-amount">$49,222,300</span>
//                 <span className="contribution-text">contribution received</span>
//             </div>
//             <div className="connectright-c"></div>
//         </div>

//           <div className="progress-wrapper">
//             <div className="progress-labels">
//               <span>$7M</span>
//               <span>$99M</span>
//             </div>

//             <div className="progress-bar">
//               <div className="progress-fill"></div>
//             </div>
//           </div>

//             <div className="contract-row">
//                 <div className="connectleft">Contract Address</div>
//                 <div className="contract-box">
//                     <span className="contract-text">{contractAddress}</span>
//                     <button className="copy-btn" onClick={handleCopy}>
//                     <img src={copyIcon} alt="Copy Address" />
//                     </button>
//                 </div>
//                 <div className="connectright"></div>
//             </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default TokenSalepre;






import React, { useEffect, useState } from "react";
import "../Style/S5Pretokensale.css";
import copyIcon from "../assets/copy.png";

const TokenSalepre = () => {
  const contractAddress =
    "0xb758f2D1BCe87d4032deA2E3bb0128baB17765E9";

  const [copied, setCopied] = useState(false);

  const [timer, setTimer] = useState({
    days: "30",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const endTime = Date.now() + 30 * 24 * 60 * 60 * 1000;

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = endTime - now;

      if (diff <= 0) {
        clearInterval(interval);
        return;
      }

      setTimer({
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
        seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="token-pre" id="presale">
      <div className="token-pre-wrapper">

        {/* LEFT */}
        <div className="pre-left">
          <span className="pre-badge">
            BUILT FOR EVERYONE. READY FOR THE FUTURE.
          </span>

          <h2 className="pre-title">
            FAST, SMART WEB3 
            TRADING WITH 
            MGXCOIN.
          </h2>

          <p className="pre-desc">
            With MGXCOIN, you stay ahead of every market move.
            Built for speed, security, and real-world performance,
            MGXCOIN positions you one step ahead when the market
            jumps—giving you the advantage from day one.
          </p>

          <a href="https://buy.mgxverse.io/"><button className="pre-btn">PURCHASE NOW</button></a>
        </div>

        {/* RIGHT */}
        <div className="pre-right">
          <h3 className="sale-title">Token sale ends in:</h3>

          <div className="timer">
            {[
              { value: timer.days, label: "Days" },
              { value: timer.hours, label: "Hours" },
              { value: timer.minutes, label: "Minutes" },
              { value: timer.seconds, label: "Seconds" },
            ].map((item, i) => (
              <div className="time-box" key={i}>
                <div className="time-circle">{item.value}</div>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="contribution-row">
            <div className="connectleft-c"></div>
            <div className="contribution-box">
              <span className="contribution-amount">Series Round Allocation</span>
              <span className="contribution-text">30,000,000 Tokens</span>
            </div>
            <div className="connectright-c"></div>
          </div>

          <div className="progress-wrapper">
            <div className="progress-labels">
              <span>$0M</span>
              <span>Target Raise: $90,000.00</span>
            </div>

          <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>

          {/* HEADING ADDED */}
          <h4 className="contract-title">CONTRACT ADDRESS</h4>

          <div className="contract-row">
            <div className="connectleft"></div>

            <div className="contract-box">
              <span className="contract-text">{contractAddress}</span>
              <button className="copy-btn" onClick={handleCopy}>
                <img src={copyIcon} alt="Copy Address" />
              </button>
          {copied && <span className="copy-msg">Copied!</span>}

            </div>

            <div className="connectright"></div>
          </div>

          {/* {copied && <span className="copy-msg">Copied!</span>} */}
        </div>

      </div>
    </section>
  );
};

export default TokenSalepre;
