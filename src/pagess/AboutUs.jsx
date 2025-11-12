import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const AboutUs = () => {
  return (
    <>
    <Navbar/>
    <div className="container my-5">
        
      <div className="text-center mb-4">
        <h1 className="display-5 fw-bold">About Us</h1>
        <p className="lead">Taste. Trust. Tradition.</p>
      </div>

      <div className="row">
        <div className="col">
          <p className="fs-5">
            At <strong>Flavoro</strong>, we believe in delivering <strong>quality, variety, and flavor</strong> you can trust. 
            As one of India’s most beloved food destinations, we’ve expanded beyond just pizza — offering a full menu 
            that celebrates <strong>taste, freshness, and creativity</strong>.
          </p>

          <p className="fs-5">
            From our legendary <strong>classic pan pizzas</strong> with a soft, chewy crust and melty mozzarella-cheddar blend, 
            to our <strong>light and crispy Italian thin crusts</strong> that highlight every topping — our pizzas remain fan favorites.
          </p>

          <p className="fs-5">
            But we don’t stop there. Indulge in our <strong>juicy burgers, creamy pastas, flavorful fries, and signature sides</strong> — 
            each crafted with the same dedication to quality and taste. Every dish is designed to be a satisfying experience, 
            whether you're craving comfort food or something bold and new.
          </p>

          <p className="fs-5">
            Our range of <strong>puree sauces</strong> — spicy buffalo, sweet BBQ, tangy chipotle, or creamy makhni — 
            add a unique twist to your meals, letting you customize flavors your way. Pair them with anything — from 
            pizzas to fries — and make every bite memorable.
          </p>

          <p className="fs-5">
            Since 1996, we’ve taken a <strong>slow and steady approach to growth</strong>, choosing quality over quantity. 
            Each USPizza outlet is carefully selected, and every franchisee is trained to match our commitment to excellence.
          </p>

          <p className="fs-5">
            Our restaurants are thoughtfully designed to feel <strong>open, warm, and welcoming</strong>, ensuring you always have 
            a cozy spot to enjoy your favorite food.
          </p>

          <p className="fs-5">
            No matter where we go, we hear: <em>“Your food is amazing — when are you opening near me?”</em>  
            And our answer remains the same: <strong>every new location is a promise</strong>, and we never break a promise 
            to our customers.
          </p>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default AboutUs;
