# Frontend Mentor - Interactive pricing component solution

This is a solution to the [Interactive pricing component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-pricing-component-t0m8PIyY8). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Use the slider and toggle to see prices for different page view numbers

### Links

- Live Site URL: [https://splendorous-blancmange-60a6d7.netlify.app/](https://splendorous-blancmange-60a6d7.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

```jsx
  <input 
    type="range" 
    list="pricingList"
    style={{ background: gradients[slideSelection] }} 
    step="1" min='0' max='4'
    onChange={(e) => handleSlider(e)}
    />
  <datalist id="pricingList">
    <option value="8"></option>
    <option value="12"></option>
    <option value="16"></option>
    <option value="24"></option>
    <option value="32"></option>
  </datalist>
```
```less
.slider {
    margin-inline: 1.5rem;
    height: 40px;
    display: flex;
    align-items: center;
    input {
        width: 100%;
        border-radius: 5px;
        height: 8px;
    }
    input::-webkit-slider-thumb {
        width: 40px;
        height: 40px;
        background: url(./assets/images/icon-slider.svg) no-repeat, @cyan_sliderbg;
        border-radius: 50%;
        background-position: center;
        cursor: pointer;
        position: relative;
        bottom: 8px;
        filter: drop-shadow(0 15px 30px #00ffe58e);
    }
    input::-moz-range-thumb {
        width: 40px;
        height: 40px;
        background: url(./assets/images/icon-slider.svg) no-repeat, @cyan_sliderbg;
        border-radius: 50%;
        cursor: pointer;
        background-position: center;
        position: relative;
        bottom: 8px;
        filter: drop-shadow(0 15px 30px #00ffe58e);
    }
}

input[type=range]::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
} 
input[type=range]::-moz-range-thumb {
  appearance: none;
  -moz-appearance: none;
}
input[type=range] {
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
}
```
/* Learnt how to style a customized slider using the W3Schools website.

Getting comfortable with state management in React

## Author

- Frontend Mentor - [@lemz100](https://www.frontendmentor.io/profile/lemz100)
