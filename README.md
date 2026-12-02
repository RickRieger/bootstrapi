# BootstrAPI

### 🔗 Live site: **[rickrieger.github.io/bootstrapi](https://rickrieger.github.io/bootstrapi/)**

My first projects with **APIs**, from the **Code Immersives** bootcamp in New York City (**April 2021**). It was forked from the instructor's repo. The site has three small pages, styled with **Bootstrap**, that each fetch data from a public API:

| Page | What it does | API |
| --- | --- | --- |
| [Random Dogs](https://rickrieger.github.io/bootstrapi/) | each click shows a random dog photo, with the breed | [Dog API](https://dog.ceo/dog-api/) |
| [Weather](https://rickrieger.github.io/bootstrapi/weather.html) | type a city to see its temperature, wind and conditions | [Open-Meteo](https://open-meteo.com/) (the original API has shut down; see below) |
| [Random Jokes](https://rickrieger.github.io/bootstrapi/jokes.html) | a joke's setup, then the punchline when you ask | [JokeAPI](https://jokeapi.dev/) (the original API stopped answering; see below) |

I did both stretch goals: the jokes page is the "third sub-project with an API of your choosing", and the dog and weather pages keep every result in a Bootstrap **carousel**. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

**`fetch` and promises.** A request to an API takes time, so `fetch()` doesn't return the data right away. It returns a **promise**, and each `.then()` runs when the previous step finishes:

```js
fetch('https://dog.ceo/api/breeds/image/random')
    .then((response) => response.json())      // the reply's body, read as JSON
    .then((data) => {
        cardImage.src = data.message;         // the photo's address is in .message
    })
    .catch(() => { /* no connection, or the API is down */ });
```

**Chaining two requests.** The weather page needs two. One turns the city name into a latitude and longitude, and the second gets the weather at that spot. Returning the second `fetch` from inside a `.then()` makes the chain wait for it too.

**Working with the data you get back.** APIs rarely send exactly what you want to show. The weather API sends a number code (`61`), and the page turns it into words ("Light rain") with a lookup table. The dog API sends only a photo address, and the page reads the breed out of it (`.../breeds/terrier-tibetan/...` becomes "tibetan terrier").

**Bootstrap components.** The navbar (it collapses into a menu button on phones), cards, buttons, button groups and carousels come from Bootstrap's classes and JavaScript, with custom colors on top.

## Run it

It's a static site, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My April 2021 commits built all three pages and both stretch goals. Since then, two of the three APIs have gone away, so the weather and jokes pages did nothing at all. Bringing them back was the main job.

**1. The weather API shut down; replaced with Open-Meteo**

*Why:* the assignment's weather API, `goweather.herokuapp.com`, now answers **every** city with `NOT_FOUND` (Heroku ended its free apps in 2022). The page now uses [Open-Meteo](https://open-meteo.com/), which is free and needs no key. The same temperature, wind and description fill in, and each city still gets a carousel slide with a matching photo. `snow.jpg` was in the repo but never used, and snowy weather now shows it. While I was in there, I fixed three more things:

- **Enter reloaded the page.** The city box was inside a `<form>`, so pressing Enter reloaded the page and lost everything. Enter now looks up the city, just like the button.
- **Error messages.** An unknown city shows a message on the page instead of a pop-up `alert()`, and an empty box asks for a city.
- **The carousel.** It was torn down and rebuilt on every lookup. Now each lookup adds one slide and shows it.

**2. The joke API stopped answering; replaced with JokeAPI**

*Why:* `official-joke-api.appspot.com` now returns **503 "not available"** for every request, so neither joke button did anything. The page now uses [JokeAPI](https://jokeapi.dev/) with **safe mode** on, which leaves out jokes flagged as offensive. The programming button used to download ten jokes just to show the first one, and now it asks for one. The three buttons were links to `#`, which jumped the page, so they're real `<button>`s now. The Punchline button stays disabled until there's a joke to reveal.

**3. A different card image, and smaller photos**

*Why:* the weather card used a TV-show meme image, which isn't a good fit for a portfolio piece. It now shows the project's own rainy-window photo. The three weather photos were camera-sized (up to 5184 pixels wide, **1.2–2 MB each**) for a 500px-tall slide. At 1200 pixels wide they're about 100 KB each, so the weather page loads about 4.5 MB less.

**4. The dog page**

*Why:* five smaller fixes.

- **The Woof! button** was a link to `#`, and it's a real `<button>` now.
- **Alt text:** The first photo's alt text was Bootstrap's placeholder text ("Card image cap"), and the carousel photos had none. Each photo now names its breed.
- **The carousel:** Each new photo becomes the slide that's showing. Before, the carousel stayed on the first one.
- **Phones:** The card and carousel were squeezed side by side even on a phone, where each was about 150px wide and the button spilled out of the card. They now stack, like on the other two pages. I used the media query I'd left commented out as the starting point.
- **The navbar:** On all three pages, the menu button has a label, and a misspelled `nav-itemn` class is fixed.

**5. Updated the live site and added this README**

*Why:* the site was already on GitHub Pages, so it now shows these changes. The script and stylesheet links have a version tag, so returning visitors don't get the old files from their browser's cache. I checked each page in a browser: weather for London and Tokyo plus an unknown city, both joke buttons and the punchline, and new dog photos with their breeds. I also checked each page at 375px and 1280px wide.

---

## Original assignment (from the instructor)

### BootstrAPI

In this project, we'll be creating two sub-projects that both use Bootstrap and API requests. The first is a random dog generator and the second is weather displaying application.

## Part 1 - Random Dog Generator

In the first part of this assignment, you'll add a button to your webpage that
when clicked, will cause a random dog image to display. You'll use the Dog API (https://dog.ceo/dog-api/) to get a random dog image URL.

#### 1A) Update your HTML

Lets start by creating a `<button>` and an empty `<img>` in the HTML. 

Make the button look like [a nice Bootstrap button](https://getbootstrap.com/docs/5.0/components/buttons/). 

Additionally, put both your button and image in a Bootstrap "card"
component. Read the Bootstarp documentation to figure out how to do this: https://getbootstrap.com/docs/5.0/components/card/

#### 1B) Handle Button Click

Now, lets make it so that when the button is clicked, a random dog image is displayed.

To get a random dog image URL, we'll make a GET request to this url: `https://dog.ceo/api/breeds/image/random`. The Dog API will then send us a response which will be
an object formatted like:
```
{ 
  "message": "https:\/\/images.dog.ceo\/breeds\/otterhound\/n02091635_1860.jpg",
  "status": "success"
}
```

We can see that the message field contains the random dog image! Grab that URL, then set
your image's source to be that URL.

Everytime you click the button, you should see a new random dog image appear!

## Part 2 - Weather App

In this part, you'll allow a user to enter the name of a city into a text input,
then press a button to submit. Your application will check the weather in that city,
then display the results to the user.

#### 2A) Update your HTML

Start off by creating a text input and a submit button in the weather app section of your
HTML. Make these look nice with Bootstrap (https://getbootstrap.com/docs/5.0/forms/overview/).

#### 2B) Handling Button Click

Now, when the submit button is pressed. Take the text entered into the input box
and make an API request to check the weather in that city.

This can be done using this weather API: https://github.com/robertoduessmann/weather-api

To check the weather in a city, make a GET request to `https://goweather.herokuapp.com/weather/{city}`,
substituting `{city}` with the name of the city you want to check the weather in.

You'll receive a response object that looks like:
```
{
    "temperature": "17 °C",
    "wind": "9 km/h",
    "description": "Partly cloudy",
    "forecast": [
        { "day": "1", "temperature": "19 °C", "wind": "14 km/h" },
        { "day": "2", "temperature": "12 °C", "wind": " km/h"   },
        { "day": "3", "temperature": "7 °C",  "wind": " km/h"   }
    ]
}
```

Take the temperature, wind, and description from this response and display them
somewhere on the page. You'll want to create new HTML elements in `index.html` that
will store this information.

## Stretch goals

* Create a third sub-project with an API of your choosing. A large list of public
APIs is available here: https://github.com/public-apis/public-apis I'd recommend
using one that requires no authentication. Be warned: many of them are quite complicated
to use.

* For each project, put the content returned from the API in a Bootstrap carousel.
Everytime the user makes a new API request, add a new slide to the carousel. The user
should be able to look through the carousel to see the results of all their requests.
