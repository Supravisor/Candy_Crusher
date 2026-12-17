I followed the video walk through on Ania Kubrow's <a href="https://github.com/kubowania/candy-crush">GitHub page</a> to start this version of Candy Crusher.

Some of the game logic needed fixing. Also, the number of candies that can be cleared needed increasing.

## Features
* invalid move includes when the swap results in candies cleared
* replaced hardcoded match-checking with dynamic logic
* a timer
* the background colour changes every 100 points
* removed the `setInterval` function
* refactored code to enforce separation of concerns between HTML, CSS, and JS files

## How it works
* Board initialisation: Generates an 8 × 8 grid, assigning each a unique numeric `id` and a random background image from a selection of six candies.
* User interaction: Uses event listeners to let the player swap adjacent candies horizontally or vertically.
* Match detection and gravity: Scans rows and columns for consecutive matching candies. Matched squares are cleared, points are added to the score, and candies are shifted downward while spawning new ones at the top.
* Progression and timer: Tracks a sixty second countdown starting on the first move. Every 100 points increments the level, changes the background color, and resets the timer. When time expires, the board is hidden and a restart button appears.

## MIT Licence
Copyright (c) 2020 Ania Kubow<br />
Copyright (c) 2026 Supravisor

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*Translation: Ofcourse you can use this for you project! Just make sure to say where you got this from :)

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
