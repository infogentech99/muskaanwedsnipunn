export default function SecondSection() {
  return (
    <>
      <div
        className=" w-full
    bg-[#faf4e8]
     bg-[url('/assets/bg.webp')]
  
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      >
        <section className="w-full px-4 md:px-6 pt-8 mt-20">
          {/* <p className="text-[12px] md:text-2xl text-[#B35800] eb-garamond uppercase tracking-[4px] font-semibold text-center">
            GUEST INFORMATION
          </p> */}
          <h2 className="text-[#B35800] font-['Great_Vibes'] text-center md:text-4xl text-[30px] lg:text-[60px] leading-tight mt-3">
            Your Guide to the Celebration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[900px] mx-auto mt-12">
            {/* <div className="bg-[#F9F4E9]/90 border border-[#D9C9A9] rounded-xl px-6 py-5 min-h-[220px] flex flex-col items-center text-center shadow-sm"> */}
              <div>{/* <img
                src="/assets/blessing.webp"
                alt="Weather"
                className="w-[85px] h-[65px] object-contain mb-2"
              /> */}

              {/* <h3 className="text-[19px] tracking-[0.12em] text-[#5A4D33] jacques-francois-regular mb-3">
                Weather
              </h3>

              <p className="text-[15px] leading-[1.35] tracking-[0.02em] text-[#5A4D33] font-['Cormorant_Upright'] m-2 max-w-[280px]">
                Stay prepared for the weather during the wedding celebrations.
                Check the expected temperature and conditions before travelling.
              </p> */}
            </div>

            <div className="bg-[#F9F4E9]/90 border border-[#D9C9A9] rounded-xl px-6 py-5 min-h-[220px] flex flex-col items-center text-center shadow-sm">
              <img
                src="/assets/locationicon.png"
                alt="Location"
                className="w-[85px] h-[65px] object-contain mb-2"
              />

              <h3 className="text-[19px] tracking-[0.12em] text-[#5A4D33] jacques-francois-regular mb-3">
                Location
              </h3>

              <p className="text-[15px] leading-[1.35] tracking-[0.02em] text-[#5A4D33] font-['Cormorant_Upright'] m-0 max-w-[280px]">
                <span className="font-bold text-[16px]">UDMAN HOTELS & RESORTS</span>  <br /> NH-8, Mahipalpur,
                <br />
                Adjacent to Shiv Murti, Block R,
                <br />
                Mahipalpur Extension,
                <br />
                New Delhi – 110037
              </p>
              <a
                href="https://maps.app.goo.gl/ZLYkKxpi92yjUbvj6"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-36 rounded-full border border-[#6F7558] bg-[#6F7558] px-2 py-2 lg:px-16 lg:py-2.5 md:px-16 md:py-2.5 text-[12px] md:text-[17px] text-center eb-garamond  tracking-widest text-white transition-all duration-300 hover:bg-[#473c26] hover:text-white md:w-auto md:text-4xl lg:text-[20px] m-2"
              >
                Get Direction
              </a>
            </div>
          </div>
        </section>

        <h2 className="text-[#B35800]  font-['Cormorant_Upright'] text-center md:text-xl text-[16px] lg:text-[20px] leading-tight mt-25 px-4">
          Our families are excited that you are able to join us in celebrating
          what we hope will be one of the happiest days of our lives.
        </h2>

        <div className="flex flex-col justify-center items-center md:mt-22 mt-12">

          <img
          src="/assets/temp_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-12"
        />
          <a
            href="https://invitearc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center"
          >
            {" "}
            <img
              src="/assets/invite.png"
              alt="Wedding Logo"
              className="md:w-17 w-15 my-9"
            />
          </a>

          <a
            href="https://www.instagram.com/theinvitearc/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-2 font-serif text-[14px] md:text-[16px] text-[#5A4D33] mt-2"
          >
            <img
              src="/assets/instagram.png"
              alt="Instagram"
              className="object-contain h-3 w-4 my-10 -mt-10"
            />

            <span className="-mt-20 ">Follow us on Instagram</span>
          </a>
        </div>

        {/* <img
          src="/assets/temp_bottom.webp"
          alt="Wedding Logo"
          className="w-full mt-12"
        /> */}
      </div>
    </>
  );
}
