// Opens the lightbox modal
function openModal() {
  document.getElementById("myModal").style.display = "block";
}

// Closes the lightbox modal
function closeModal() {
  document.getElementById("myModal").style.display = "none";
}

// Keeps track of which slide is showing
var slideIndex = 1;
showSlides(slideIndex);

// Next and previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

// Shows the slide that matches slideIndex
function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");
  // Loop back to the start or end if we go past the limits
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  // Hide all slides
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  // Remove the active class from all thumbnails
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  // Show the current slide and mark its thumbnail active
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
  captionText.innerHTML = dots[slideIndex - 1].alt;
}
