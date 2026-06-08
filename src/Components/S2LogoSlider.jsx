import logo1 from "../assets/partner/one.png";
import logo2 from "../assets/partner/two.png";
import logo3 from "../assets/partner/three.png";
import logo4 from "../assets/partner/four.png";
import logo5 from "../assets/partner/five.png";
import logo6 from "../assets/partner/four.png";

const LogoSlider = () => {
  const logos = [logo1, logo2, logo3, logo4, logo5, logo6];

  return (
    <div className="w-full overflow-hidden py-6 relative bg-transparent">
      {/* 🔹 Animation CSS (same file) */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
        `}
      </style>

      {/* 🔹 Slider */}
      <div className="flex w-max animate-marquee">
        {[...logos, ...logos].map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-center px-12"
          >
            <img
              src={item}
              alt="partner logo"
              className="h-8  grayscale transition-all duration-300  hover:grayscale-1"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoSlider;
