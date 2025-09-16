import React from "react";
import { Grid } from '@mui/material';
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
    <div className="container">
      <a className="navbar-brand" href="#">
        Elite Dance Academy
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <a className="nav-link" href="#about">About</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#classes">Classes</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <header 
    className="hero"
    style={{
      backgroundImage: `url(${process.env.PUBLIC_URL}/images/hero-bg.jpg)`
    }}
  >
    <div className="container text-center">
      <h1>Elite Dance Academy</h1>
      <p className="lead">Join us to explore rhythm, movement, and expression.</p>
      <a href="#classes" className="btn btn-primary btn-custom">Explore Classes</a>
    </div>
  </header>
);

const About = () => (
  <section id="about" className="about-section">
    <div className="container">
      <h2 className="section-title">About Us</h2>
      <div className="row align-items-center">
        <div className="col-md-6">
          <img 
            src={`${process.env.PUBLIC_URL}/images/about.jpg`} 
            alt="About Elite Dance Academy"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <p className="lead about-text">
            Elite Dance Academy is a premier dance institution dedicated to fostering creativity, 
            self-expression, and technical excellence.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const ClassCard = ({ title, img, desc }) => (
  <Grid item xs={12} sm={6} md={4}>
    <div className="card h-100 shadow-sm">
      <img 
        src={img} 
        className="card-img-top" 
        alt={title}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h4 className="card-title">{title}</h4>
        <p className="card-text">{desc}</p>
      </div>
    </div>
  </Grid>
);

const Classes = () => {
  const danceClasses = [
    { 
      title: "Ballet", 
      img: `${process.env.PUBLIC_URL}/images/ballet.jpg`, 
      desc: "Elegance and grace in motion." 
    },
    { 
      title: "Hip-Hop", 
      img: `${process.env.PUBLIC_URL}/images/hiphop.jpg`, 
      desc: "Dynamic and expressive moves." 
    },
    { 
      title: "Breakdancing", 
      img: `${process.env.PUBLIC_URL}/images/breakdance.jpg`, 
      desc: "Rhythm and passion combined." 
    }
  ];

  return (
    <section id="classes" className="classes-section">
      <div className="container">
        <h2 className="section-title">Our Classes</h2>
        <Grid container spacing={4}>
          {danceClasses.map((cls, index) => (
            <ClassCard key={index} {...cls} />
          ))}
        </Grid>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="container">
      <div className="row">
        <div className="col-md-6">
          <h2 className="section-title">Contact Us</h2>
          <p className="contact-text">Have questions? Get in touch with us!</p>
          <img 
            src={`${process.env.PUBLIC_URL}/images/contact.jpg`} 
            alt="Contact us"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <form className="contact-form">
            <div className="mb-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Your Name" 
                required 
              />
            </div>
            <div className="mb-3">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Your Email" 
                required 
              />
            </div>
            <div className="mb-3">
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="Your Message" 
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-custom">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="text-center">
        
        <p>&copy; {new Date().getFullYear()} Elite Dance Academy. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <About />
    <Classes />
    <Contact />
    <Footer />
  </>
);

export default Home;