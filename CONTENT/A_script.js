// Function to handle comment submission
const form = document.getElementById('comment-form');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;


    alert(`Thank you, ${name}! Your comment has been submitted.`);
    form.reset();
});

// Function to add "active" class to boxes when they come into view
const boxes = document.querySelectorAll('.box');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.2
});

boxes.forEach(box => {
    observer.observe(box);
});



document.addEventListener('DOMContentLoaded', () => {
    // Simulate a 5-second loading screen
    setTimeout(() => {
      const loader = document.getElementById('loader');
      const mainContent = document.getElementById('main-content');
  
      // Hide loader and show main content
      loader.style.display = 'none';
      mainContent.style.display = 'block';
      document.body.style.overflow = 'auto'; // Enable scrolling
    }, 1500); //  1 seconds
  });
  