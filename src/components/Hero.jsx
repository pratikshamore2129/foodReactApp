import React from 'react';

const Hero = () => {
  return (
    <>
      <div className="container my-4">
        <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
          {/* Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            <div className="carousel-item active">
              <video className="d-block w-100" autoPlay loop muted>
                <source src="https://videos.pexels.com/video-files/3196001/3196001-uhd_2560_1440_25fps.mp4" type="video/mp4" />
              </video>
              <div className="carousel-caption d-none d-md-block">
                <h1><a href="HealthyFood.html" className="text-white text-decoration-none">First slide label</a></h1>
              </div>
            </div>

            <div className="carousel-item">
              <video className="d-block w-100" autoPlay loop muted>
                <source src="https://videos.pexels.com/video-files/4058085/4058085-uhd_2732_1440_25fps.mp4" type="video/mp4" />
              </video>
              <div className="carousel-caption d-none d-md-block">
                <h1><a href="GoodHabit.html" className="text-white text-decoration-none">Second slide label</a></h1>
              </div>
            </div>

            <div className="carousel-item">
              <video className="d-block w-100" autoPlay loop muted>
                <source src="https://videos.pexels.com/video-files/4109585/4109585-hd_1920_1080_25fps.mp4" type="video/mp4" />
              </video>
              <div className="carousel-caption d-none d-md-block">
                <h1><a href="Yoga.html" className="text-white text-decoration-none">Third slide label</a></h1>
              </div>
            </div>
          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Hero;
