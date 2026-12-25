import __txAsset1 from "./../../../assets/images/section/about/gallery/g1.jpg";
import __txAsset2 from "./../../../assets/images/section/about/gallery/g2.jpg";
import __txAsset3 from "./../../../assets/images/section/about/gallery/g3.jpg";
import __txAsset4 from "./../../../assets/images/section/about/gallery/g4.jpg";
import __txAsset5 from "./../../../assets/images/section/about/gallery/g5.jpg";
import __txAsset6 from "./../../../assets/images/section/about/gallery/g6.jpg";
import __txAsset7 from "./../../../assets/images/section/about/gallery/g7.jpg";
import __txAsset8 from "./../../../assets/images/section/about/gallery/g8.jpg";
import __txAsset9 from "./../../../assets/images/section/about/gallery/g9.jpg";
import * as React from 'react';


export default function Gallery() {
  return (
    <div className="container-sm" style={{py: '10%', marginBottom: '3%', marginTop: '15%'}} data-aos="fade-up">
      <h2 className="partner-header">Gallery</h2>
      <div class="gallery" data-aos="fade-up">
        <img src={__txAsset1} data-aos="fade-up" />
        <img src={__txAsset2} data-aos="fade-up" />
        <img src={__txAsset3} data-aos="fade-up" />
        <img src={__txAsset4} data-aos="fade-up" />
        <img src={__txAsset5} data-aos="fade-up" />
        <img src={__txAsset6} data-aos="fade-up" />
        <img src={__txAsset7} data-aos="fade-up" />
        <img src={__txAsset8} data-aos="fade-up" />
        <img src={__txAsset9} data-aos="fade-up" />
      </div>
    </div>
  );
}
