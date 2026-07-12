"use client";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import styles from './styles.module.css'
// Import Swiper styles
import "swiper/css";
import Image from "next/image";

export default function BannerCarousel() {
  return (
    <Swiper
      spaceBetween={50}
      slidesPerView={1}
      // onSlideChange={() => console.log("slide change")}
      // onSwiper={(swiper) => console.log(swiper)}
      className={styles.BannerWrapper}
    >
      <SwiperSlide>
        <Image
          src="/assets/banner1.png"
          alt="사진 추가"
          width={0}
          height={0}
          className={styles.BannerItem}

          sizes="100vw"
        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          src="/assets/banner2.png"
          alt="사진 추가"
          width={0}
          height={0}
          sizes="100vw"
          className={styles.BannerItem}

        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          src="/assets/banner3.png"
          alt="사진 추가"
          width={0}
          height={0}
          sizes="100vw"
          className={styles.BannerItem}

        />
      </SwiperSlide>
    </Swiper>
  );
}
