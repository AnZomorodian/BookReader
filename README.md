# Reader Library

A minimal, elegant web application for reading books with a focus on a premium user experience.

## Features

- **Elegant Reading UI**: Warm, sepia-toned reading interface designed to reduce eye strain.
- **PDF Support**: High-quality PDF rendering using `react-pdf`.
- **Progress Tracking**: Automatically saves your reading position for every book.
- **Local Storage**: Uses local JSON files for data persistence—no external database required.
- **Secure Access**: Simple login system to protect your library and reading data.
- **English & Multi-language Support**: All book titles and UI elements are in English.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: Local JSON storage (`DATABASE.json`, `DATABASEUSER.json`).
- **PDF Engine**: PDF.js via `react-pdf`.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Login with default credentials:
   - **Username**: admin
   - **Password**: password

## License

MIT
