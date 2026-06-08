import "../Style/S9Tokensale.css";

const MoxTokenomics = () => {
  return (
    <section className="mox-tokenomics">

      {/* Top Badge */}
      <div className="inline-block mb-6 px-6 py-2 rounded-full 
            bg-gradient-to-b from-[#222325] to-[#151515] 
            border border-[#FFCC66] text-[#FFCC66] 
            text-xs sm:text-sm tracking-widest uppercase">
        MGXCOIN (MGXC) - TOKENOMICS
      </div>

      {/* Heading */}
      <h2 className="text-[#FFFFFF] font-semibold leading-tight max-w-2xl mx-auto
            text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
        MGXC Tokenomics: Built for <span className="text-[#FFFFFFCC]">Long-Term Value</span>
      </h2>

      {/* Token Details */}
      <div className="token-details">
        <div className="token-grid">

          <TokenCard label="Token Name" value="MGXCOIN" />
          <TokenCard label="Symbol" value="MGXC" />

          <TokenCard label="Network" value="BEP-20" />
          <TokenCard label="Total Supply" value="1 Billion" />

          <div className="center-card">
            <TokenCard label="Decimals" value="18" />
          </div>

        </div>
      </div>

      {/* Running Background Text */}
      <div className="marquee-wrapper">
        <div className="marquee">
          <span>Built for Long-Term Sustainability</span>
          <span>Built for Long-Term Sustainability</span>
          <span>Built for Long-Term Sustainability</span>
        </div>
      </div>

    </section>
  );
};

const TokenCard = ({ label, value }) => {
  return (
    <div className="token-card">
      <div className="left"><p>{label}</p></div>
      <div className="divider"></div>
      <div className="right"><p>{value}</p></div>
    </div>
  );
};

export default MoxTokenomics;
