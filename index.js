// Grab DOM elements
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('result-container');

// Listen for form submissions
searchForm.addEventListener('submit', function(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    
    const wordToSearch = searchInput.value.trim();
    console.log("Form submitted with word: " + wordToSearch);
});