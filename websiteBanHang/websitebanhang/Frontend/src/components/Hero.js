import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Import các banner mới
import banner5 from '../images/Banner5.png';
import banner6 from '../images/Banner6.png';

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500, // Tự động chuyển sau 3.5 giây
    arrows: true,
  };

  // Cập nhật danh sách banner
  const banners = [ banner5, banner6];

  return (
    <section className="hero">
      <div className="container">
        <Slider {...settings} className="hero-slider">
          {banners.map((img, i) => (
            <div key={i} className="hero-slide no-crop">
              <div className="hero-media">
                <img src={img} alt={`Banner ${i + 1}`} className="hero-img-contain" />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;