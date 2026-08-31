# Weather App

A browser-based weather application built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript curriculum. The application pulls the current weather locations for a weather API.


## Built With

- **Vanilla JavaScript (ES6 modules)** — the app uses modules throughout
- **Webpack** — for bundling modules, styles, and HTML templates.
- **CSS** — custom styling




## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm installed on your machine.

### Installation

```bash
# Clone the repository
git clone https://github.com/Septerm/weather-app.git

# Navigate into the project
cd weather-app

# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

This starts the Webpack dev server and serves the app locally (usually at `http://localhost:8080`), with live reloading as you edit.

### Building for Production

```bash
npm run build
```

This produces an optimized bundle in the `dist/` directory.

### Deploying to GitHub Pages

The app is deployed to GitHub Pages via a subtree push of the `dist` folder:

```bash
npm run deploy
```


## Author

**Garion Charles** — [GitHub](https://github.com/Septerm)

## License

This project is licensed under the ISC License.