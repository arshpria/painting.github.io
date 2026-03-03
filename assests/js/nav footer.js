var n=document.getElementById("navbar");
n.innerHTML =` 
  <div class="hero-container">
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="container-fluid">

        <a class="navbar-brand" href="#">
          <img src="assests/images/nav.png" height="60" class="img-fluid" alt="">
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0 text-center text-lg-start">

            <li class="nav-item">
              <a class="nav-link active" href="index.html">Home</a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="about.html">About</a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="gallery.html">Gallery</a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="painting.html">Paintings</a>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Variety Of Paintings
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="variety of painting.html#abstract">Abstract paintings</a></li>
                <li><a class="dropdown-item" href="variety of painting.html#Landscape">Landscape paintings</a></li>
                <li><a class="dropdown-item" href="variety of painting.html#Flower">Flower paintings</a></li>
                <li><a class="dropdown-item" href="variety of painting.html#Nature">Nature paintings</a></li>
                <li><a class="dropdown-item" href="variety of painting.html#Figurative">Figurative paintings</a></li>
                <li><a class="dropdown-item" href="variety of painting.html#Religious">Religious Paintings</a></li>
              </ul>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Categorize
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="index.html#ACRYLIC">Acrylic</a></li>
                <li><a class="dropdown-item" href="index.html#CANVAS">Canvas</a></li>
                <li><a class="dropdown-item" href="index.html#PAPER">Paper</a></li>
                <li><a class="dropdown-item" href="index.html#OHP">OHP sheet</a></li>
                <li><a class="dropdown-item" href="index.html#FABRIC">Fabric</a></li>
              </ul>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Colour
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="colours.html#Acrylic">Acrylic colour</a></li>
                <li><a class="dropdown-item" href="colours.html#Ball">Ball point pen</a></li>
                <li><a class="dropdown-item" href="colours.html#Charcoal">Charcoal</a></li>
                <li><a class="dropdown-item" href="colours.html#Oil">Oil colour</a></li>
                <li><a class="dropdown-item" href="colours.html#Water">Water colour</a></li>
                <li><a class="dropdown-item" href="colours.html#Poster">Poster colour</a></li>
                <li><a class="dropdown-item" href="colours.html#Enamel">Enamel colour</a></li>
                <li><a class="dropdown-item" href="colours.html#Ink ">Ink colour</a></li>
              </ul>
            </li>

              <li class="nav-item">
              <a class="nav-link" href="about.html#faq">FAQs</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="contact.html">Contact</a>
            </li>

                <li class="nav-item">
              <a class="nav-link" href="sitemap.html">Sitmap</a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  </div>

`;



var f=document.getElementById("ft");
f.innerHTML =`
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-col">
        <div class="footer-logo">painting studi0</div>
        <p class="footer-desc">
          Where creativity meets gold. Hand-painted masterpieces for your modern space.
        </p>
      </div>

      <div class="footer-col">
        <h5>Quick Links</h5>
        <ul class="footer-links">
          <li><a href="gallery.html">Gallery</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h5>Newsletter</h5>
        <p class="footer-desc">Join the circle for latest art updates.</p>
        <div class="newsletter-box">
          <input type="email" placeholder="Your Email">
          <button type="button">Join</button>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p> 2026 Art Studio. All Rights Reserved.</p>
    </div>
  </footer>

`;