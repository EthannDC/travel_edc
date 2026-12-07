// Fetching travel recommendation data from JSON (Task 6)
fetch('travel_recommendation_api.json')
    .then (response => {
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return response.json();
    })
    .then(data => {
        console.log('Fetched Data:', data);
    })
    .catch(error => {
        console.error('Error fetching the travel data:', error);
    });

// Keyword Search Functionality
const searchButton = document.getElementById('searchButton');
const resetButton = document.getElementById('resetButton');
const searchBar = document.getElementById('searchBar');

searchButton.addEventListener('click', function() {
    const keyword = searchBar.value.toLowerCase().trim();

    if (keyword === ' ') {
        alert('Please enter a keyword to search.');
        return;
    }

    // Fetch the JSON data and filter based on the keyword
    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            let results = [];

            if (keyword.includes('beach')) {
                results = data.beaches;
            }
            else if (keyword.includes('temple')) {
                results = data.temples;
            }
            else if (keyword.includes('country') || keyword.includes('countries')) {
                data.countries.forEach(country => {
                    results = results.concat(country.cities);
                });
            }
            else {
                data.countries.forEach(country => {
                    if (country.name.toLowerCase().includes(keyword)) {
                        results = results.concat(country.cities);
    
                    }
                });
            }

            displayResults(results);
        })
        .catch(error => console.error('Error fetching data:', error));
});

// Display results on the webpage
function displayResults(results) {
    const container = document.getElementById('resultContainer');
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = '<p style="color: white; padding: 20px;">No Results Found.</p>';
        return;
    }

    results.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('result-card');

        card.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        `;

        container.appendChild(card);
    });
}

// Reset Button
resetButton.addEventListener('click', function() {
    searchBar.value = ''

    const container = document.getElementById('resultContainer');
    container.innerHTML = '';
});