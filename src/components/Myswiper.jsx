// Swiper core styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Optional modules
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const MySwiper = () => {
  return (
    <Swiper
      className="w-full h-full"
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={20}
      breakpoints={{
        // when screen width is >= 0px (mobile-first)
        0: {
          slidesPerView: 1,
        },
        // when screen width is >= 768px (tablet and up)
        768: {
          slidesPerView: 2,
        },
        769: {
          slidesPerView: 1,
        },
      }}
      autoplay={{ delay: 2000 }}
      loop={true}
    >
      <SwiperSlide className="flex justify-center items-center ">
        <img
          className="w-full h-full rounded-3xl object-cover object-center"
          src="https://cdni.iconscout.com/illustration/premium/thumb/male-web-developer-doing-research-on-development-illustration-download-in-svg-png-gif-file-formats--thinking-researching-and-pack-design-illustrations-4759504.png?f=webp"
          alt="Slide 1"
        />
      </SwiperSlide>
      <SwiperSlide className="flex justify-center items-center">
        <img
          className="w-full h-full rounded-3xl object-cover object-center"
          src="https://cdni.iconscout.com/illustration/premium/thumb/web-development-team-working-on-website-launch-illustration-download-in-svg-png-gif-file-formats--new-launching-pack-design-illustrations-4759507.png"
          alt="Slide 2"
        />
      </SwiperSlide>
      <SwiperSlide className="flex justify-center items-center">
        <img
          className="w-full h-full rounded-3xl object-cover object-center"
          src="https://cdni.iconscout.com/illustration/premium/thumb/man-working-on-responsive-web-development-illustration-download-in-svg-png-gif-file-formats--website-design-pack-illustrations-4759506.png"
          alt="Slide 3"
        />
      </SwiperSlide>
    </Swiper>
  );
};

export default MySwiper;
