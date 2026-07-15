# Web Development Project 5 - *AstroDash*

Submitted by: **Nameera Afrose**

This web app: **AstroDash is a data dashboard that pairs a 16-day weather forecast (fetched live from the free Open-Meteo API) with the moon's phase and moonrise time for each of those days. It surfaces summary stats about the upcoming stretch of days, and lets you search by date and filter by moon illumination / phase, so you can quickly spot things like an upcoming hot, bright, full-moon week.**

Time spent: **4** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard displays 16 unique days (one per row)
  - Each row includes temperature, moonrise time, illumination %, and moon phase (four features)
- [x] **`useEffect` React hook and `async`/`await` are used**
  - `App.jsx` uses `useEffect` + an `async` function with `await fetch(...)` to load the forecast whenever the selected city changes
- [x] **The app dashboard includes at least three summary statistics about the data**
  - Average high temperature across the fetched days
  - Hottest day (max temperature + its date)
  - Most common moon phase across the fetched days (mode)
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar filters rows by date, matching only rows whose date contains the query
  - The list of results updates on every keystroke (no submit button needed)
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - A moon-illumination slider filters by a *different* attribute than the date search bar
  - The filter correctly restricts rows to those at or below the selected illumination %
  - The table updates live as the slider is dragged

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
  - Date search + illumination slider + moon phase dropdown can all be active at once
- [x] Filters use different input types
  - Text input (date search), range slider (illumination bound), dropdown (moon phase category)
- [x] The user can enter specific bounds for filter values
  - The illumination slider lets the user pick an exact 0-100% upper bound

The following **additional** features are implemented:

* [x] A city selector (New York, Los Angeles, London, Tokyo, Sydney) re-fetches live weather for the chosen location
* [x] A moon icon that visually renders the real illumination shape (via an SVG mask) rather than a static icon
* [x] An About page (via the sidebar) explaining the data sources

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://www.loom.com/share/bffd100ea8af440fb6667b8ebccb7adb' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with ...

## Notes

There's no simple free API that returns both weather and moonrise/phase for arbitrary dates. Temperature comes live from Open-Meteo; moon phase and moonrise are computed locally from the calendar date using the synodic month (29.53 days), since real moonrise times require full ephemeris data beyond this project's scope. This is called out in `src/utils/moon.js` and on the About page.

## License

    Copyright 2026 Nameera Afrose

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.