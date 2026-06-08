import tokenomicsImg from "../assets/token.png";

const Tokenomics = () => {
  return (
    <section className="relative w-full py-4 sm:py-8 overflow-hidden" id="tokenomics">

        <div className="max-w-6xl mx-auto text-center mb-12">
            <div className="inline-block  px-20 py-2 rounded-full 
            bg-gradient-to-b from-[#222325] to-[#151515] 
            border border-[#FFCC66] text-[#FFCC66] 
            text-xs sm:text-sm tracking-widest uppercase">
            Tokenomics
            </div>
        </div>

      {/* Center Image */}
      <div className="relative z-10 flex items-center justify-center px-4">
        <img
          src={tokenomicsImg}
          alt="Tokenomics"
          className="
          w-full
            xs-w-[400px]
            sm:w-[620px]
            md:w-[720px]
            lg:w-[1000px]
            xl:w-[1107px]
            mx-auto
          "
        />
      </div>

    </section>
  );
};

export default Tokenomics;
