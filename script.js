let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll('.post');
  const totalSlides = slides.length;
  if (index >= totalSlides) index = 0;
  if (index < 0) index = totalSlides - 1;
  currentSlide = index;
  const carousel = document.getElementById('carousel');
  carousel.style.transform = `translateX(-${index * 100}%)`;
}

function searchPosts() {
  const input = document.getElementById("searchBar").value.toLowerCase();
  const posts = document.querySelectorAll(".post");
  posts.forEach((post, idx) => {
    const text = post.textContent.toLowerCase();
    const tags = post.getAttribute("data-tags");
    if (text.includes(input) || tags.includes(input)) {
      showSlide(idx);
    }
  });
}

function addComment(event, commentBoxId) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('input').value.trim();
  const message = form.querySelector('textarea').value.trim();
  if (name && message) {
    const commentBox = document.getElementById(commentBoxId);
    const comment = document.createElement('p');
    comment.innerHTML = `<strong>${name}</strong>: ${message}`;
    commentBox.appendChild(comment);
    form.reset();
  }
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") showSlide(currentSlide + 1);
  else if (e.key === "ArrowLeft") showSlide(currentSlide - 1);
});
