import React from "react";
import videoSrc1 from "../../assets/video/lightning-fast-1.mp4";
import videoSrc2 from "../../assets/video/lightning-fast-2.mp4";
import videoSrc3 from "../../assets/video/lightning-fast-3.mp4";

export const LightningFastSection: React.FC = () => {
  return (
    <div className="relative mx-auto max-w-[960px] px-5 pb-[120px] md:px-4 md:pl-[84px] lg:max-w-[640px] lg:px-8 lg:pb-6 xl:max-w-[704px] xl:pb-[138px] sm:pl-5 bg-black text-center">
      {/* Heading */}
      <h2
        className="block
          mx-auto
          w-full
          bg-gradient-to-r from-blue-500 to-purple-500
          bg-clip-text
          text-transparent
          font-title
          font-medium
          leading-tight
          tracking-tight
          pb-6

          /* Base font size for smallest screens */
          text-[32px]

          /* Scale up at breakpoints */
          sm:text-[48px]
          md:text-[60px]
          lg:text-[72px]
          xl:text-[96px]"
      >
        Lightning Fast. Cloud Ready.
      </h2>

      {/* Text Content */}
      <p className="max-w-[288px] font-light tracking-tight text-gray-300 xl:max-w-[250px] lg:max-w-[250px] sm:max-w-[212px] sm:text-[15px] mx-auto">
        <span className="font-medium text-gray-100">
          Codinker Cloud Services
        </span>
        , built for lightning-fast performance and seamless scalability.
      </p>

      {/* Media Container */}
      <div className="relative aspect-[1.181818] xl:min-w-[647px] lg:w-full lg:min-w-0 lg:max-w-[620px] md:w-[560px] sm:w-[500px] mx-auto mb-6">
        <div className="relative w-full h-full">
          {/* Main Video (videoSrc1) */}
          <div className="absolute inset-0 overflow-hidden [mask-image:radial-gradient(120%_120%_at_45%_-10%,black_77%,transparent_90%)]">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              playsInline
              muted
            >
              <source 
              src={videoSrc1}
              // src="https://bjzudjfrysxzcnslqhsc.supabase.co/storage/v1/object/sign/codinker/lightning-fast-1.mp4?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InN0b3JhZ2UtdXJsLXNpZ25pbmcta2V5XzBlZjM5ZjZjLWQ3OGItNDEwOC1hMjRmLTlkMDA0YWQ4NWI4OSJ9.eyJ1cmwiOiJjb2Rpbmtlci9saWdodG5pbmctZmFzdC0xLm1wNCIsImlhdCI6MTc0NDUwNDQxMCwiZXhwIjoxNzc2MDQwNDEwfQ.jBAUGhLPDjbgqXWsmQw_Hnb0gSzmKZxzpRZuqCGyoFw" 
              type="video/mp4" />
            </video>
          </div>

          {/* Effect Overlay Video (videoSrc2) */}
          <div className="absolute inset-0 overflow-hidden [mask-image:radial-gradient(120%_120%_at_45%_-10%,black_77%,transparent_90%)] opacity-50">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              playsInline
              muted
            >
              <source 
              src={videoSrc2}
              // src="https://bjzudjfrysxzcnslqhsc.supabase.co/storage/v1/object/sign/codinker/lightning-fast-2.mp4?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InN0b3JhZ2UtdXJsLXNpZ25pbmcta2V5XzBlZjM5ZjZjLWQ3OGItNDEwOC1hMjRmLTlkMDA0YWQ4NWI4OSJ9.eyJ1cmwiOiJjb2Rpbmtlci9saWdodG5pbmctZmFzdC0yLm1wNCIsImlhdCI6MTc0NDUwNDQ1NCwiZXhwIjoxNzc2MDQwNDU0fQ.gpf4Bf3wF1BhBIbWb1IBsJwcf7wwUM2smUJHT0gVn44" 
              type="video/mp4" />
            </video>
          </div>

          {/* Popup Video (videoSrc3) */}
          <div className="absolute bottom-[9.5%] left-[53.6%] w-[42.188%] overflow-hidden [mask-image:radial-gradient(120%_120%_at_45%_-10%,black_77%,transparent_90%)]">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              playsInline
              muted
            >
              <source 
              src={videoSrc3}
              // src="https://bjzudjfrysxzcnslqhsc.supabase.co/storage/v1/object/sign/codinker/lightning-fast-3.mp4?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InN0b3JhZ2UtdXJsLXNpZ25pbmcta2V5XzBlZjM5ZjZjLWQ3OGItNDEwOC1hMjRmLTlkMDA0YWQ4NWI4OSJ9.eyJ1cmwiOiJjb2Rpbmtlci9saWdodG5pbmctZmFzdC0zLm1wNCIsImlhdCI6MTc0NDUwNDQ4MCwiZXhwIjoxNzc2MDQwNDgwfQ.DaRqfG1PPm6f9bUIalD5i6kn3-Uc8B27H9ssQumAXYM" 
              type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </div>
  );
};
