# Eco-Counter and Eco-Impact Generator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=323330)

A simple, browser-based environmental toolkit for tracking eco-friendly actions and estimating an annual carbon footprint.

**Live demo:** [Eco-Counter and Eco-Impact Generator](https://rephantom-vortex.github.io/Eco-Counter-and-Eco-Impact-Generator/)

## Overview

Eco-Counter and Eco-Impact Generator helps users build better environmental habits in two ways:

- Set an eco-action goal and count each completed action.
- Enter monthly electricity, gas, water, and transportation usage to estimate yearly emissions.

## Features

- Increase or decrease an eco-action counter
- Reset the counter to zero
- Set a positive action goal
- View progress toward the goal
- Calculate an estimated yearly footprint from monthly usage
- Receive a simple footprint category based on the result
- Navigate between the home page, counter, and calculator

## Screens

| Home | Eco-Counter | Eco-Impact Calculator |
| --- | --- | --- |
| Choose a tool and get started | Log actions and track progress | Enter monthly usage and calculate an estimate |

## How the Estimate Works

The calculator uses fixed emission factors and multiplies monthly usage by 12:

```text
Yearly footprint =
  12 × (
    electricity × 0.386 +
    gas × 0.202 +
    water × 0.00003 +
    transportation × 0.17
  )
```

The result is displayed in **kg CO₂e per year** and assigned one of these categories:

| Yearly estimate | Category |
| --- | --- |
| Under 1,500 kg | Planet Champion |
| 1,500–3,199 kg | Green Trailblazer |
| 3,200–5,799 kg | Everyday Eco-Explorer |
| 5,800–8,999 kg | Room to Grow |
| 9,000–12,999 kg | Heavy Footprint |
| 13,000 kg or more | Time for a Green Makeover |

> [!NOTE]
> This is an educational estimate, not a certified carbon audit. The thresholds and emission factors are simplified and may not reflect your location or complete lifestyle.

## Run Locally

No build tools or dependencies are required.

### Open directly

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/Rephantom-Vortex/Eco-Counter-and-Eco-Impact-Generator.git
cd Eco-Counter-and-Eco-Impact-Generator
```

Then open `index.html`.

### Use a local server

Using a server is recommended for a consistent local development experience:

```bash
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000).

## Project Structure

```text
.
├── index.html       # Landing page
├── counter.html     # Eco-action counter interface
├── counter.js       # Counter and goal behavior
├── tracker.html     # Carbon footprint calculator interface
├── tracker.js       # Calculation and footprint categories
├── style.css        # Shared site styles
├── mouse.png        # Custom cursor image
└── README.md
```

## Contributing

Contributions are welcome:

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and test them in a browser.
4. Commit and open a pull request.
