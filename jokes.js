// Random jokes: show a joke's setup, and reveal the punchline on request.
//
// The joke API from 2021 (official-joke-api.appspot.com) no longer
// answers, so this uses JokeAPI instead (free, no key needed).
// "safe-mode" leaves out jokes flagged as offensive, and "type=twopart"
// asks only for setup + punchline jokes.

const RANDOM_JOKE_URL = 'https://v2.jokeapi.dev/joke/Misc,Pun,Spooky,Christmas?type=twopart&safe-mode';
const PROGRAMMING_JOKE_URL = 'https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode';

const joke = document.querySelector('h1');
const punchline = document.querySelector('h2');
const buttonRandomJokes = document.querySelector('#random-joke');
const buttonProgrammingJokes = document.querySelector('#random-programmer-joke');
const buttonPunchLine = document.querySelector('#punch-line');

// Fetch one joke and show its setup, with the punchline hidden
function showJoke(url) {
    joke.innerText = 'Thinking of one...';
    punchline.style.visibility = 'hidden';
    buttonPunchLine.disabled = true;

    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            if (data.error) {
                throw new Error(data.message);
            }
            joke.innerText = data.setup;
            punchline.innerText = data.delivery;
            buttonPunchLine.disabled = false;
        })
        .catch(() => {
            joke.innerText = 'The joke service didn\'t answer. Please try again.';
        });
}

function getRandomJoke() {
    showJoke(RANDOM_JOKE_URL);
}

function getRandomProgrammerJoke() {
    showJoke(PROGRAMMING_JOKE_URL);
}

function getPunchLine() {
    punchline.style.visibility = 'visible';
}

buttonRandomJokes.addEventListener('click', getRandomJoke);
buttonProgrammingJokes.addEventListener('click', getRandomProgrammerJoke);
buttonPunchLine.addEventListener('click', getPunchLine);

// Nothing to reveal until a joke has loaded
buttonPunchLine.disabled = true;
