// DOM Element Targets
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultContainer = document.getElementById('result-container');

// Core API Gateway Configuration
const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";

// Listen for form submissions
searchForm.addEventListener('submit', function(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    
    const wordToSearch = searchInput.value.trim();
    
    if (wordToSearch !== "") {
        fetchWord(wordToSearch);
    }
});

// Fetches data from the Dictionary API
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
            // Send the first word entry to our display builder function
            displayData(data[0]);
        })
        .catch(function(error) {
            // Gracefully handle invalid inputs or words that don't exist
            resultContainer.innerHTML = "<div class='error-message'><p>Sorry, Wordly couldn't find the word '" + word + "'. Please try again.</p></div>";
        });
}

// Parses and displays definitions, synonyms, and handles audio paths
function displayData(wordData) {
    // 1. Core word header details
    let htmlContent = "<h2>" + wordData.word + "</h2>";
    
    // Add pronunciation phonetic text if it exists
    if (wordData.phonetic) {
        htmlContent += "<p style='color: #4f46e5;'>Phonetic text: " + wordData.phonetic + "</p>";
    }

    // Loop to find a working audio file path string inside phonetic tracking details
    let audioUrl = "";
    for (let k = 0; k < wordData.phonetics.length; k++) {
        if (wordData.phonetics[k].audio && wordData.phonetics[k].audio !== "") {
            audioUrl = wordData.phonetics[k].audio;
            break; // Found one! Stop searching the loop.
        }
    }

    // If an audio link was found, render an audio playback button element target
    if (audioUrl !== "") {
        htmlContent += "<audio id='pronunciation-audio' src='" + audioUrl + "'></audio>";
        htmlContent += "<button onclick='document.getElementById(\"pronunciation-audio\").play()' style='margin-bottom: 15px;'>🔊 Play Audio</button>";
    }

    // 2. Loop over meanings array using a classic for-loop
    for (let i = 0; i < wordData.meanings.length; i++) {
        const meaning = wordData.meanings[i];
        
        htmlContent += "<div>";
        htmlContent += "<p><strong>Part of Speech:</strong> <em>" + meaning.partOfSpeech + "</em></p>";
        
        // Grab the primary definition
        if (meaning.definitions.length > 0) {
            htmlContent += "<p><strong>Definition:</strong> " + meaning.definitions[0].definition + "</p>";
        }

        // Loop over and show synonyms if they exist for this entry block
        if (meaning.synonyms && meaning.synonyms.length > 0) {
            htmlContent += "<p><strong>Synonyms:</strong> ";
            for (let j = 0; j < meaning.synonyms.length; j++) {
                htmlContent += "<span style='background: #e2e8f0; margin-right: 5px; padding: 2px 6px; border-radius: 4px; font-size: 14px;'>" + meaning.synonyms[j] + "</span>";
            }
            htmlContent += "</p>";
        }

        htmlContent += "<hr style='border: 0; border-top: 1px solid #e2e8f0; margin: 15px 0;'></div>";
    }

    // Update the layout view container target with our generated html content string
    resultContainer.innerHTML = htmlContent;
}