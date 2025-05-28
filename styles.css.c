/* Reset and layout */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
}

nav {
  position: fixed;
  top: 0;
  width: 100%;
  background-color: #333;
  transition: background-color 0.3s;
  z-index: 1000;
}

nav ul {
  display: flex;
  justify-content: center;
  list-style-type: none;
  padding: 1rem 0;
}

nav ul li {
  margin: 0 20px;
}

nav ul li a {
  color: white;
  text-decoration: none;
  font-weight: bold;
  transition: color 0.3s;
}

nav ul li a:hover {
  color: #00ffff;
}

/* Section styling */
section {
  height: 100vh;
  padding-top: 80px;
  text-align: center;
  background: #f2f2f2;
  border-bottom: 1px solid #ccc;
}

/* Scroll change effect */
.scrolled {
  background-color: #222 !important;
}