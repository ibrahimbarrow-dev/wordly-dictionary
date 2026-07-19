const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('result-container');

const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const wordToSearch = searchInput.value.trim();
    
    if (wordToSearch !== "") {
        fetchWord(wordToSearch);
    }
});

function fetchWord(word) {
    resultContainer.innerHTML = "<p>Loading data for " + word + "...</p>";

    fetch(API_URL + word)
        .then(function(response) {
            if (response.ok === false) {
                throw new Error("Word not found");
            }
            return response.json();
        })
        .then(function(data) {
            console.log("API response data received: ", data);
            // We will render the data in the next step!
            resultContainer.innerHTML = "<p>Data downloaded successfully!</p>";
        })
        .catch(function(error) {
            // Gracefully handle invalid inputs or words that don't exist
            resultContainer.innerHTML = "<div class='error-message'><p>Sorry, Wordly couldn't find the word '" + word + "'. Please try again.</p></div>";
        });
}