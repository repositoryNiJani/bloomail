# Bloomail

Bloomail is an interactive flower-gifting web app. It lets a sender customize a 3D flower bouquet, add a personal letter and music, and share the finished experience through a link or QR code. Recipients can open the flower, read the letter, and optionally use the built-in photobooth without creating an account.

**Repository:** https://github.com/repositoryNiJani/bloomail

## Features

- Choose from animated 3D flower designs and display styles.
- Customize flower colors, arrangements, wrapping paper, ribbons, and extras.
- Write a recipient name, sender name, occasion, and message of up to 1000 characters.
- Add a Spotify track, album, playlist, or episode by link.
- Preview the animated bloom and envelope-opening experience.
- Email the Bloomail link or download a branded QR code.
- View the shared flower from a QR-code or link URL.
- Take a three-photo photobooth strip and download it as a PNG.
- Use Bloomail on phones and desktops, including add-to-home-screen/PWA support.
- Work offline after the app has been loaded, when supported by the browser.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Rendering | Three.js 0.128 |
| Build tool | Vite 6 |
| Styling | Custom CSS |
| PWA/offline support | Vite PWA plugin and Workbox |
| QR generation | `qrcode` |
| Music embeds | Spotify Embed API |
| Local persistence | Browser `localStorage` |

Bloomail is a client-side application. It does not require a database or application server.

## How It Works

1. The sender opens the design panel and selects a flower, arrangement, colors, wrapping, ribbon, and extras.
2. The sender chooses an occasion or creates a custom one, then writes a letter and optionally adds music.
3. Bloomail creates a share URL with the flower and letter data encoded in the URL hash.
4. The sender can preview the flower or email/download the share URL as a QR code.
5. The recipient opens the URL and sees an animated envelope and Bloomail letter.

Draft data is stored in browser `localStorage` under `petalpost-draft`. Shared flower data is encoded in the link itself, and not sent to a Bloomail backend.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- A modern browser with WebGL support

### Clone the Repository

```bash
git clone https://github.com/repositoryNiJani/bloomail.git
cd bloomail
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Create a Production Build

```bash
npm run build
```

The optimized build is written to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

Open the local URL printed by Vite to test the built app.

## Project Structure

```text
.
├── index.html                 # HTML entry point and metadata
├── src/
│   ├── main.jsx               # React entry point and PWA registration
│   ├── App.jsx                # Main application layout
│   └── components/            # UI panels, dialogs, and flower stage
├── public/                    # PWA icons and static assets
├── flower.js                  # Three.js scene, interactions, sharing, and data logic
├── flower.css                 # Application styles
├── vite.config.js             # Vite, PWA, caching, and build configuration
└── package.json               # Scripts and dependencies
```

## Using the App

### Create a Flower

1. Open **Design**.
2. Pick a flower, arrangement, colors, wrapping, ribbon, and extras.
3. Use **Surprise me** to generate a random design.
4. Drag the flower scene to rotate it and tap the flower for a petal effect.

### Write a Letter

1. Open **Write**.
2. Select an occasion or enter a custom occasion.
3. Add the recipient's name, a message, and the sender's name.
4. Select music or paste a valid Spotify track, album, playlist, or episode link.

### Send the Flower

1. Open **Send** and choose **Send this flower**.
2. Preview the finished experience, email the link, or download the QR code.
3. Scan or open the QR code with another device to open the shared flower.

The shared URL contains the flower configuration and letter content. Anyone who receives the URL or QR code can read that data.

## Camera and Photobooth

The photobooth uses `navigator.mediaDevices.getUserMedia()`.

- Allow camera permission when prompted.
- Serve the app over HTTPS or use `localhost` for camera access.
- Photobooth images stay on the current device and are not uploaded.

If a camera is unavailable or permission is denied, the app displays an explanatory in-app message.

## Privacy and Data

- Bloomail has no account system.
- The app does not upload flower designs or letters to a Bloomail server.
- Local drafts are stored only in the sender's browser.
- QR-code and shared URLs contain encoded flower and message data.
- Anyone with the link or QR code can open the flower and read the letter.
- Shared links and QR codes are not encrypted. Do not include sensitive information.
- Photobooth photos remain local to the browser unless the user explicitly downloads or shares them elsewhere.

## PWA and Offline Behavior

Bloomail is configured as a progressive web app with:

- Standalone display mode
- Install/add-to-home-screen icons
- Auto-updating service worker registration
- Cached Google Fonts
- GitHub API network-first caching

The service worker caches build assets for repeat visits and offline use where supported.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production app into `dist/` |
| `npm run preview` | Preview the production build locally |

## Browser Notes

- A WebGL-capable desktop or mobile browser is required for the 3D flower scene.
- Camera support is browser-dependent and requires HTTPS or localhost.
- Spotify embeds require network access and may be subject to Spotify availability.
- PWA installation support varies by browser and operating system.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a focused feature or fix branch.
3. Install dependencies with `npm install`.
4. Run `npm run dev` for local development.
5. Verify the change with `npm run build`.
6. Open a pull request with a clear description and test steps.

## License

No license file is currently included in this repository. Use and distribution should be discussed with the project owner until a license is added.
