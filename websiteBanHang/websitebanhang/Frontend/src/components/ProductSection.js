import React from 'react';
import Slider from 'react-slick';
import ProductCard from './ProductCard';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const ProductSection = ({ title, products=[] }) => {
  const settings = {
    dots:false,
    infinite: products.length > 5,
    speed:400,
    slidesToShow:5,
    slidesToScroll:5,
    arrows:true,
    responsive:[
      { breakpoint:1200, settings:{ slidesToShow:4, slidesToScroll:4 } },
      { breakpoint:992,  settings:{ slidesToShow:3, slidesToScroll:3 } },
      { breakpoint:768,  settings:{ slidesToShow:2, slidesToScroll:2 } },
    ]
  };

  return (
    <section className="p-section">
      <div className="container">
        <div className="p-head">
          <h2>{title}</h2>
          <a className="view-all" href="#">Xem tất cả &gt;</a>
        </div>
        <Slider {...settings} className="p-slider">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </Slider>
      </div>
    </section>
  );
};

export default ProductSection;
