// Random dogs: each click fetches a random dog photo from the Dog API,
// shows it on the card, and adds it to the carousel.

const DOG_API_URL = 'https://dog.ceo/api/breeds/image/random';

const cardImage = document.querySelector('.card-img-top');
const button = document.querySelector('#woof');
const carousel = document.querySelector('.carousel-inner');

// The breed is part of the photo's address:
// .../breeds/otterhound/n02091635_1860.jpg  -> "otterhound"
// .../breeds/terrier-tibetan/...            -> "tibetan terrier"
// (sub-breeds are written breed first, so flip them for English)
function breedFrom(url) {
    const match = url.match(/breeds\/([^/]+)\//);
    return match ? match[1].split('-').reverse().join(' ') : 'dog';
}

// Add one slide for a photo and make it the one showing
function addSlide(url, alt) {
    const previous = carousel.querySelector('.carousel-item.active');
    if (previous) {
        previous.classList.remove('active');
    }
    const slide = document.createElement('div');
    slide.className = 'carousel-item active';
    const img = document.createElement('img');
    img.src = url;
    img.alt = alt;
    img.className = 'd-block w-100';
    slide.appendChild(img);
    carousel.appendChild(slide);
}

function showRandomDog() {
    // Step 1: Make a GET request to the Dog API URL
    fetch(DOG_API_URL)
        // Step 2: Extract JSON from the response
        .then((response) => response.json())
        // Step 3: The photo's address is in the .message field
        .then((data) => {
            const alt = `A random dog photo (${breedFrom(data.message)})`;
            cardImage.src = data.message;
            cardImage.alt = alt;
            addSlide(data.message, alt);
        })
        .catch(() => {
            cardImage.alt = 'The Dog API didn\'t answer. Please try again.';
        });
}

button.addEventListener('click', showRandomDog);
