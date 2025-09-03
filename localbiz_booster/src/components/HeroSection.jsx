import React from 'react';

function HeroSection() {
  return (
    <div className="flex flex-col bg-gradient-to-r from-[#fff1eb] to-[#ace0f9] text-[#141414]">
      <div className="flex flex-col max-w-[1350px] flex-1">
        <div className="flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-center justify-center p-4 rounded-lg"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCnPiNym1YyzqSQIKQXEVmyezMNLtRAMkuep4IMnMWbgnEwUtwCSg_9d9mzNo6XBtuk96-3-EqoqrnzD0x__0wyTtoy90FLwzGOWBSzrsluHkYAryjnRyKQXrLYXPIM2zQBriKL1sA4zEwhWY1UEEeb3aPkwn5u44rqCi1RLueAWezZ8MRRvrhXwop5MWbDu-OIHk-j06bDwKQ7NWskbC2tyAf25nrD8bdYSoySgyAzGPf3qIBxDyCctIpLy01UJWs6Q6l1TnKCyVU')"
          }}
        >
          <div className="flex flex-col gap-2 text-center">
            <h1 className="text-white text-4xl sm:text-5xl font-black leading-tight tracking-tight">
                 "Home-Cooked Goodness, Just a Click Away."
            </h1>
            <h2 className="text-white text-sm sm:text-base font-normal leading-normal">
              Serving Johar Town, Lahore with the finest tandoori flavors.
            </h2>
          </div>
         <a
  href="https://wa.me/923001234567?text=Hi!%20I%20want%20to%20order%20some%20tandoori%20food."
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 sm:h-12 sm:px-5 bg-black text-white text-sm sm:text-base font-bold tracking-wide transition duration-300 hover:bg-gray-800"
>
  <span className="truncate">Order on WhatsApp</span>
</a>

        </div>
      </div>
    </div>
  );
}

export default HeroSection;
