import "./Home.css";
// Import all of Bootstrap’s JS
import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faTwitter, faInstagram , faYoutube} from '@fortawesome/free-brands-svg-icons';
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";




function Home() {

const navigate = useNavigate();
const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return alert("Please enter a search term!");

 
    navigate(`/search?query=${encodeURIComponent(query)}`);
  };
 const [query, setQuery] = useState("");


  return (
    <>
      <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container-fluid">
          <h4 class="yumbook">Yum<span>book</span></h4>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Menu</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Image Gallery</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">About Us</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Contact Us</a>
              </li> 
            </ul>
            <form class="search">
              <input value={query} onChange={(e) => setQuery(e.target.value)} class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
              <button onClick={handleSearch} class="btn btn-outline-success" type="submit">Search</button>
            </form>
            <form class="signin">
              <button type="button" class="btn btn-outline-primary">Sign In</button>
              <button type="button" class="btn btn-outline-danger">Sign Up</button>
            </form>
          </div>
        </div>
      </nav>
      <br></br>
      <div className="main">
        <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
          <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
          </div>
          <div class="carousel-inner">
            <div class="carousel-item active">
              <img src="https://images.pexels.com/photos/678414/pexels-photo-678414.jpeg" class="d-block w-100" alt="..." />
              <h2 className="image-text">“Good food, good mood.”</h2>
            </div>
            <div class="carousel-item">
              <img src="https://images.pexels.com/photos/941869/pexels-photo-941869.jpeg" class="d-block w-100" alt="..." />
              <h2 className="text1">“Your next favorite dish starts here.”</h2>
            </div>
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      <br></br>
      <div className="menu"> <span className="line">___</span>Five Rating Dishes<span className="line">___</span></div>
      <br></br>
      <div className="box">
        <div class="card ms-5" Style="width: 20rem; ">
          <img src="https://images.pexels.com/photos/1051399/pexels-photo-1051399.jpeg" class="card-img-top " alt="..." />
          <div class="card-body1">
            <h5 class="gujarti"><span className="line">___</span>Gujarati Dish<span className="line">___</span></h5>
            <p class="text2">“Where sweetness meets spice — that’s Gujarati food.”</p>
            <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />
          </div>

        </div>
        <div class="card ms-5" Style="width: 20rem; ">
          <img src="https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg" class="card-img-top " alt="..." />
          <div class="card-body1">
            <h5 class="gujarti"><span className="line">___</span>Punjabi Dish<span className="line">___</span></h5>
            <p class="text2">“From sarson da saag to makki di roti — tradition served hot.”</p>
            <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />
          </div>

        </div>
        <div class="card ms-5" Style="width: 20rem; ">
          <img src="https://images.pexels.com/photos/33430559/pexels-photo-33430559.jpeg" class="card-img-top " alt="..." />
          <div class="card-body1">
            <h5 class="gujarti"><span className="line">___</span>Rajsthani Dish<span className="line">___</span></h5>
            <p class="text2">“Every dish tells a story of courage, color, and culture.”</p>
            <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />  <FontAwesomeIcon icon={faStar} className="icon" />
          </div>

        </div>

        <br></br> <br></br>
      </div>
      <div className="more">
        <button type="button" class="btn btn-outline-danger">View More</button>
      </div>
      <br></br>
      <div className="abc">
        <h2 className="new">Newest Recipes!</h2>
      </div>
      <br></br>
      <div class="card mb-3">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="https://images.pexels.com/photos/367915/pexels-photo-367915.jpeg" class="img-fluid rounded-start" alt="..." />
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="text6">Cheesy Delight</h5> <br></br>
              <p class="text5">“Cheesy Delight — a taste that melts hearts and cheese alike.
                One bite, and happiness starts to stretch.”</p>
              <p className="read">Read More</p>

            </div>
          </div>
        </div>
      </div>
      <br></br>

      <div class="card mb-3">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="https://images.pexels.com/photos/1487511/pexels-photo-1487511.jpeg" class="image1" alt="..." />
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="text6">Creamy Whirl</h5> <br></br>
              <p class="text5">“Twirl your worries away with every bite.
                Pasta — the art of comfort in every swirl.”</p>
              <p className="read">Read More</p>

            </div>
          </div>
        </div>
      </div>
      <br></br>
      <div class="card mb-3">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg" class="image1" alt="..." />
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="text6">Chili Twirls</h5> <br></br>
              <p class="text5">“Twist, slurp, smile — that’s the noodle way.
                Happiness served in every tangled bite.”</p>
              <p className="read">Read More</p>

            </div>
          </div>
        </div>
      </div>
      <div className="more">
        <button type="button" class="btn btn-outline-success">View More</button>
      </div>
      <br></br>
     <div className="learn">
  Learn All Types of Cooking <br />
  With YumBook
</div>

<br />

<div className="content">
  <p className="paragraph">
    Do you love food but don’t know where to start in the kitchen?<br />
    Or are you a home chef who wants to explore cuisines from around the world?<br />
    <strong>YumBook</strong> is your ultimate destination to learn all types of cooking — from simple home-style dishes to exotic gourmet recipes.
    <br /><br />
    Each recipe on YumBook comes with step-by-step instructions, video tutorials, and chef tips to help you cook like a pro, even if you’re a beginner.
    <br /><br />
    Whether you want to impress your guests, start your cooking journey, or simply enjoy homemade food, YumBook has something for everyone!
  </p>

  <img
    src="https://images.pexels.com/photos/3298687/pexels-photo-3298687.jpeg"
    alt="Cooking"
    className="image11"
  />
</div>

<div className="box17">
  <p><span className="text17">200+</span><br />Food Recipes</p>
  <p><span className="text17">500+</span><br />Items of Food</p>
  <p><span className="text17">500K+</span><br />Happy Customers!</p>
</div>

    <div className="testimonials">
  <h2>What Our Food Lovers Say</h2>

  <div className="testimonial-container">
    <div className="testimonial-card">
      <img src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg" alt="User 1" />
      <p className="review">
        “YumBook changed the way I cook! The step-by-step videos are super easy to follow and the recipes taste amazing.”
      </p>
      <h4>- Priya Sharma</h4>
      <span>Home Chef</span>
    </div>

    <div className="testimonial-card">
      <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg" alt="User 2" />
      <p className="review">
        “As a beginner, I never thought I could make restaurant-style dishes. YumBook made cooking fun and simple for me!”
      </p>
      <h4>- Rohan Mehta</h4>
      <span>Food Enthusiast</span>
    </div>

    <div className="testimonial-card">
      <img src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg" alt="User 3" />
      <p className="review">
        “So many cuisines to explore! I’ve learned Italian and Thai cooking right from my kitchen. Highly recommend YumBook!”
      </p>
      <h4>- Aditi Verma</h4>
      <span>Baker & Food Blogger</span>
    </div>
  </div>
</div>

    <footer className="footer">
  <div className="footer-container">
    <div className="footer-section about">
      <h3>🍳 YumBook</h3>
      <p>
        Learn, cook, and enjoy delicious recipes from all around the world.
        YumBook helps you become a better cook — one recipe at a time!
      </p>
    </div>

    <div className="footer-section links">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Recipes</a></li>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    <div className="footer-section contact">
      <h4>Get in Touch</h4>
      <p>Email: <a href="mailto:support@yumbook.com">support@yumbook.com</a></p>
      <p>Phone: +91 98765 43210</p>

      <div className="social-icons">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
      <FontAwesomeIcon icon={faFacebook}  color="black" />
    </a>
        <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
        <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
        <a href="#"><FontAwesomeIcon icon={faYoutube} /></a>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2025 YumBook. All rights reserved.</p>
  </div>
</footer>

    </>
  )
}
export default Home;