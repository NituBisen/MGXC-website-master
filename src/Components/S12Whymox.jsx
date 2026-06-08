import assetIcon from "../assets/whymox/1.png";
import aiIcon from "../assets/whymox/2.png";
import stakingIcon from "../assets/whymox/3.png";
import walletIcon from "../assets/whymox/4.png";
import globeIcon from "../assets/whymox/5.png";

const WhyMoxverse = () => {
  return (
    <section className="relative w-full py-12 sm:py-18 px-3 sm:px-6 overflow-hidden">
      
      {/* ===== BACKGROUND GLOW SHAPE ===== */}
      <div className="absolute top-[18%] left-[45%] w-[90px] h-[380px] z-0 pointer-events-none">
        <div className="w-full h-full rounded-b-full 
          bg-[linear-gradient(180deg,rgba(255,204,102,0.85)_0%,rgba(2,22,47,0.85)_100%)] 
          blur-[140px]" 
        />
      </div>

      {/* ===== CONTENT WRAPPER ===== */}
      <div className="relative z-10">

        {/* Header */}
        <div className="max-w-6xl mx-auto text-center mb-16">
          <div className="inline-block mb-6 px-6 py-2 rounded-full 
            bg-gradient-to-b from-[#222325] to-[#151515] 
            border border-[#FFCC66] text-[#FFCC66] 
            text-xs sm:text-sm tracking-widest uppercase">
            Why Mgxverse Stands Out
          </div>

          <h2 className="text-[#FFFFFF] font-semibold leading-tight max-w-3xl mx-auto
            text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
            Engineered for Real Utility, Real Value &{" "}
            <span className="text-[#FFFFFFCC]">Real Growth</span>
          </h2>
        </div>

        {/* ===== Row 1 ===== */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <Card
            col="lg:col-span-3"
            layout="horizontal"
            icon={assetIcon}
            title="Real-World Asset"
            highlight="Tokenization"
            desc="Transforming global real estate through secure, fractional blockchain ownership."
          />

          <Card
            col="lg:col-span-3"
            layout="horizontal"
            icon={aiIcon}
            title="Advanced AI"
            highlight="Suite"
            desc="AI-driven trading, analytics, verification, and smart decision-making built for next-gen investors."
          />
        </div>

        {/* ===== Row 2 ===== */}
        <div className="max-w-7xl mt-8 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <Card
            col="lg:col-span-2"
            layout="vertical-center"
            icon={stakingIcon}
            title="High-Yield"
            highlight="Staking Rewards"
            desc="Earn consistent, sustainable passive income with transparent reward models."
          />

          <Card
            col="lg:col-span-2"
            layout="vertical-center"
            icon={walletIcon}
            title="MGX Digital"
            highlight="Wallet"
            desc="Manage assets and NFTs in one secure ecosystem."
          />

          <Card
            col="lg:col-span-2"
            layout="vertical-center"
            icon={globeIcon}
            title="Global Growth &"
            highlight="Expansion"
            desc="A fast-growing ecosystem with global partners and upcoming listings."
          />
        </div>

      </div>
    </section>
  );
};

const Card = ({ icon, title, highlight, desc, col, layout }) => {
  const isHorizontal = layout === "horizontal";

  return (
    <div
      className={`${col} relative rounded-2xl p-6
        bg-gradient-to-b from-[#222325] to-[#151515]
        backdrop-blur-md border border-[#363636]
        hover:border-[#FFCC66]
        transition duration-300`}
    >
      <div
        className={`flex gap-6
          ${isHorizontal
            ? "flex-col lg:flex-row items-center text-center lg:text-left"
            : "flex-col items-center text-center"
          }`}
      >
        <img
          src={icon}
          alt={title}
          className="w-[160px] h-[160px] object-contain shrink-0"
        />

        <div>
          <h3 className="text-white font-['Montserrat']
            text-[20px] md:text-[22px] lg:text-[24px]
            leading-[150%] font-semibold mb-2">
            {title} <span className="text-[#FFFFFF80]">{highlight}</span>
          </h3>

          <p className="font-['Montserrat'] font-normal
            text-[14px] md:text-[16px] lg:text-[20px]
            text-[#FFFFFFCC] leading-relaxed">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyMoxverse;



// import assetIcon from "../assets/whymox/1.png";
// import aiIcon from "../assets/whymox/2.png";
// import stakingIcon from "../assets/whymox/3.png";
// import walletIcon from "../assets/whymox/4.png";
// import globeIcon from "../assets/whymox/5.png";

// const WhyMoxverse = () => {
//   return (
//     <>
//         <section className="relative w-full py-12 sm:py-24 px-3 sm:px-6">
//            <div className="absolute top-0 left-0 w-1/2 h-[120vh] pointer-events-none">
//                 <div className="w-full h-full rounded-b-full bg-[linear-gradient(180deg,rgba(255,204,102,0.85)_0%,rgba(2,22,47,0.85)_100%)] blur-[120px]" />
//             </div>
//             {/* Header */}
//             <div className="max-w-6xl mx-auto text-center mb-16">
//                 <div className="inline-block mb-6 px-6 py-2 rounded-full bg-gradient-to-b from-[#222325] to-[#151515] border border-[#FFCC66] text-[#FFCC66] text-xs sm:text-sm tracking-widest uppercase">
//                 Why Moxverse Stands Out
//                 </div>

//                 <h2 className="text-[#FFFFFF] font-semibold leading-tight max-w-3xl mx-auto
//           text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
//                 Engineered for Real Utility, Real Value & <span className="text-[#FFFFFFCC]">Real Growth</span>
//                 </h2>
//             </div>

//             {/* ===== Row 1 (Image LEFT, Content RIGHT) ===== */}
//             <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
//                 <Card
//                 col="lg:col-span-3"
//                 layout="horizontal"
//                 icon={assetIcon}
//                 title="Real-World Asset"
//                 highlight="Tokenization"
//                 desc="Transforming global real estate through secure, fractional blockchain ownership."
//                 />

//                 <Card
//                 col="lg:col-span-3"
//                 layout="horizontal"
//                 icon={aiIcon}
//                 title="Advanced AI"
//                 highlight="Suite"
//                 desc="AI-driven trading, analytics, verification, and smart decision-making built for next-gen investors."
//                 />
//             </div>

//             {/* ===== Row 2 (Image TOP, Content CENTER) ===== */}
//             <div className="max-w-7xl mt-8 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
//                 <Card
//                 col="lg:col-span-2"
//                 layout="vertical-center"
//                 icon={stakingIcon}
//                 title="High-Yield"
//                 highlight="Staking Rewards"
//                 desc="Earn consistent, sustainable passive income with transparent reward models."
//                 />

//                 <Card
//                 col="lg:col-span-2"
//                 layout="vertical-center"
//                 icon={walletIcon}
//                 title="MOX Digital"
//                 highlight="Wallet"
//                 desc="Manage assets and NFTs in one secure ecosystem."
//                 />

//                 <Card
//                 col="lg:col-span-2"
//                 layout="vertical-center"
//                 icon={globeIcon}
//                 title="Global Growth &"
//                 highlight="Expansion"
//                 desc="A fast-growing ecosystem with global partners and upcoming listings."
//                 />
//             </div>
//             </section>
//     </>
    
//   );
// };

// const Card = ({ icon, title, highlight, desc, col, layout }) => {
//   const isHorizontal = layout === "horizontal";

//   return (
//     <div
//       className={`
//         ${col}
//         relative rounded-2xl p-6
//         bg-gradient-to-b from-[#222325] to-[#151515] backdrop-blur-md
//         border border-[#363636]
//         hover:border-[#FFCC66]
//         transition duration-300
//       `}
//     >
//       <div
//         className={`
//           flex gap-6
//           ${isHorizontal 
//             ? "flex-col lg:flex-row items-center text-center lg:text-left"
//             : "flex-col items-center text-center"
//           }
//         `}
//       >
//         {/* Image */}
//         <img
//           src={icon}
//           alt={title}
//           className="w-[160px] h-[160px] object-contain shrink-0"
//         />

//         {/* Content */}
//         <div>
//           <h3 className="text-white font-['Montserrat'] text-[20px] md:text-[22px] lg:text-[24px] leading-[150%] font-semibold mb-2">
//             {title}{" "}
//             <span className="text-[#FFFFFF80]">{highlight}</span>
//           </h3>

//           <p className="font-['Montserrat'] font-normal text-[14px] md:text-[16px] lg:text-[20px] leading-[150%] text-[#FFFFFFCC] leading-relaxed">
//             {desc}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyMoxverse;
