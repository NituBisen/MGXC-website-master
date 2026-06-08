import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";

const Powered = () => {
  return (
    <section className="w-full min-h-[420px] flex items-center justify-center px-4">
      <div className="max-w-5xl w-full text-center">

        {/* Badge */}
        <div className="inline-block mb-10 px-6 py-2 rounded-full
          bg-gradient-to-b from-[#222325] to-[#151515]
          border border-[#FFCC66]
          text-[#FFCC66] text-xs sm:text-sm font-medium tracking-widest uppercase">
          Built on Web3, Powered by You.
        </div>

        {/* Heading */}
        <h2 className="text-[#FFFFFF] font-semibold leading-tight
          text-[28px] sm:text-[34px] md:text-[42px] lg:text-[48px]">
          JOIN THE FUTURE OF TRADING WITH MGXCOIN — FAST, SECURE, AND
          <span className="text-[#FFFFFFCC]"> DRIVEN BY THE COMMUNITY.</span>
        </h2>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mt-12">
          {/* Facebook (no link yet) */}
          <SocialIcon
            icon={<FaFacebookF />}
            disabled
            label="Facebook (Coming Soon)"
          />

          <SocialIcon
            href="https://www.instagram.com/mgxve_rse/"
            label="Instagram"
            icon={<FaInstagram />}
          />

          <SocialIcon
            href="https://x.com/mgxverse"
            label="X (Twitter)"
            icon={<FaXTwitter />}
          />

          <SocialIcon
            href="https://t.me/MGXVERSEOFFICIAL"
            label="Telegram"
            icon={<FaTelegramPlane />}
          />
        </div>

      </div>
    </section>
  );
};

const SocialIcon = ({ icon, href, label, disabled = false }) => {
  const baseClasses = `
    w-12 h-12 flex items-center justify-center rounded-full
    border text-white transition duration-300
    bg-[radial-gradient(50%_50%_at_50%_50%,#424242_0%,rgba(19,19,19,0)_80%)]
  `;

  if (disabled) {
    return (
      <div
        aria-label={label}
        className={`${baseClasses}
          border-[#363636] opacity-50 cursor-not-allowed`}
      >
        {icon}
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${baseClasses}
        border-[#363636] cursor-pointer
        hover:border-[#C9A24D] hover:text-[#C9A24D]`}
    >
      {icon}
    </a>
  );
};

export default Powered;
