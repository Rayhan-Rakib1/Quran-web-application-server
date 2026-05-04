# 📖 Quran Web Application — Backend API

<div align="center">

![Bun](https://img.shields.io/badge/Bun-1.0+-black?style=for-the-badge&logo=bun)
![Hono](https://img.shields.io/badge/Hono-4.0+-orange?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20+-green?style=for-the-badge&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A blazing-fast REST API for the Quran Web Application built with Hono + Bun + TypeScript.**

[Live Demo](https://your-api.vercel.app) · [Frontend Repo](https://github.com/yourusername/quran-frontend) · [Report Bug](https://github.com/yourusername/quran-backend/issues) · [Request Feature](https://github.com/yourusername/quran-backend/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Server](#running-the-server)
- [API Reference](#-api-reference)
  - [Surah Endpoints](#1-surah-endpoints)
  - [Ayah Endpoints](#2-ayah-endpoints)
  - [Search Endpoints](#3-search-endpoints)
  - [Audio Endpoints](#4-audio-endpoints)
  - [Reciter Endpoints](#5-reciter-endpoints)
- [Request & Response Examples](#-request--response-examples)
- [Error Handling](#-error-handling)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

This is the **backend service** for the Quran Web Application — a full-stack platform to read, listen to, and search the Holy Quran. The API provides all 114 Surahs with Arabic text, English translations (Saheeh International), verse-level audio URLs, full-text search, and reciter management.

Built with **Hono** (ultra-fast web framework) running on **Bun** (fast JavaScript runtime), fully typed with **TypeScript**.

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Runtime | [Bun](https://bun.sh/) | 1.0+ |
| Framework | [Hono](https://hono.dev/) | 4.0+ |
| Language | TypeScript | 5.0+ |
| Database | Quran JSON (local) | — |
| Audio CDN | Islamic Network CDN | — |

---

## ✨ Features

- ⚡ **Ultra-fast** responses powered by Bun runtime
- 🕌 **All 114 Surahs** with complete Arabic text and English translation
- 🔊 **Audio URL generation** for every Ayah with multiple reciters
- 🔍 **Full-text search** across Arabic and English translations with pagination
- 📖 **Verse-level data** — Surah number, Juz, Page, revelation type
- 🛡️ **Type-safe** — 100% TypeScript with strict mode
- 🌐 **CORS-ready** for frontend integration
- 📝 **Request logging** for debugging
- ❗ **Structured error handling** with meaningful messages

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── index.ts                 # Entry point — server setup & routes
│   ├── routes/
│   │   ├── surah.ts             # Surah list & detail endpoints
│   │   ├── ayah.ts              # Single ayah endpoint
│   │   ├── search.ts            # Full-text search endpoint
│   │   ├── audio.ts             # Audio URL endpoints
│   │   └── reciter.ts           # Reciter list & detail endpoints
│   ├── middleware/
│   │   ├── cors.ts              # CORS configuration
│   │   ├── logger.ts            # Request logger
│   │   └── errorHandler.ts      # Global error handler
│   ├── data/
│   │   └── quran.json           # Quran data (Arabic + Translation)
│   ├── types/
│   │   └── index.ts             # Shared TypeScript interfaces
│   └── utils/
│       ├── quranHelper.ts       # Data access helper functions
│       └── audioHelper.ts       # Audio URL builder & reciter list
├── package.json
├── tsconfig.json
├── bunfig.toml
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Bun](https://bun.sh/) `>= 1.0.0`
- [Node.js](https://nodejs.org/) `>= 20.0.0` *(optional fallback)*
- [Git](https://git-scm.com/)

```bash
# Check Bun version
bun --version

# Install Bun if not installed
curl -fsSL https://bun.sh/install | bash
```

---

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/quran-backend.git

# 2. Navigate to the backend directory
cd quran-backend

# 3. Install dependencies
bun install
```

---

### Environment Variables

Create a `.env` file in the root of the backend directory:

```bash
cp .env.example .env
```

Then fill in the values:

```env
# Server
PORT=3001
NODE_ENV=development

# CORS — comma-separated allowed origins
ALLOWED_ORIGINS=http://localhost:3000,https://your-frontend.vercel.app

# Audio CDN Base URL
AUDIO_CDN_BASE=https://cdn.islamic.network/quran/audio/128
```

> ⚠️ Never commit your `.env` file. It is already in `.gitignore`.

---

### Running the Server

```bash
# Development (with hot reload)
bun run dev

# Production
bun run start
```

The server will start at:
```
🚀 Server running at http://localhost:3001
```

---

## 📡 API Reference

### Base URL

```
Development:  http://localhost:3001
Production:   https://your-api.vercel.app
```

---

### 1. Surah Endpoints

#### Get All Surahs
```http
GET /api/surah
```

Returns a list of all 114 Surahs with metadata (no ayahs).

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| — | — | — | No parameters |

---

#### Get Surah by ID
```http
GET /api/surah/:id
```

Returns metadata for a single Surah.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `number` | ✅ | Surah number (1–114) |

---

#### Get All Ayahs of a Surah
```http
GET /api/surah/:id/ayahs
```

Returns all verses of a Surah with Arabic text, English translation, and audio URL.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `number` | ✅ | Surah number (1–114) |
| `reciter` | `string` | ❌ | Reciter ID (default: `alafasy`) |

---

### 2. Ayah Endpoints

#### Get Single Ayah
```http
GET /api/ayah/:surahId/:ayahId
```

Returns a specific verse from a specific Surah.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `surahId` | `number` | ✅ | Surah number (1–114) |
| `ayahId` | `number` | ✅ | Verse number within the Surah |
| `reciter` | `string` | ❌ | Reciter ID (default: `alafasy`) |

---

### 3. Search Endpoints

#### Search Ayahs
```http
GET /api/search?q={keyword}&page={page}&limit={limit}
```

Full-text search across Arabic and English translation of all Ayahs.

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `q` | `string` | ✅ | — | Search keyword (Arabic or English) |
| `page` | `number` | ❌ | `1` | Page number for pagination |
| `limit` | `number` | ❌ | `10` | Results per page (max: 50) |

---

### 4. Audio Endpoints

#### Get Audio URL for Single Ayah
```http
GET /api/audio/:ayahNumber
```

Returns the CDN audio URL for a specific Ayah (global Ayah number, 1–6236).

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `ayahNumber` | `number` | ✅ | Global Ayah number (1–6236) |
| `reciter` | `string` | ❌ | Reciter ID (default: `alafasy`) |

---

#### Get All Audio URLs for a Surah
```http
GET /api/audio/surah/:id
```

Returns an array of audio URLs for every verse in a Surah.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `number` | ✅ | Surah number (1–114) |
| `reciter` | `string` | ❌ | Reciter ID (default: `alafasy`) |

---

### 5. Reciter Endpoints

#### Get All Reciters
```http
GET /api/reciters
```

Returns a list of all available Quran reciters.

---

#### Get Reciter by ID
```http
GET /api/reciters/:id
```

Returns details of a specific reciter.

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | `string` | ✅ | Reciter ID (e.g. `alafasy`) |

**Available Reciter IDs:**

| ID | Name |
|----|------|
| `alafasy` | Mishary Al-Afasy |
| `sudais` | Abdur Rahman Al-Sudais |
| `husary` | Mahmoud Khalil Al-Husary |
| `minshawi` | Mohamed Siddiq Al-Minshawi |
| `ghamdi` | Saad Al-Ghamdi |

---

## 💬 Request & Response Examples

### ✅ Get All Surahs

**Request:**
```bash
curl http://localhost:3001/api/surah
```

**Response:**
```json
{
  "success": true,
  "total": 114,
  "data": [
    {
      "number": 1,
      "name": "سورة الفاتحة",
      "englishName": "Al-Faatiha",
      "englishNameTranslation": "The Opening",
      "numberOfAyahs": 7,
      "revelationType": "Meccan"
    },
    {
      "number": 2,
      "name": "سورة البقرة",
      "englishName": "Al-Baqara",
      "englishNameTranslation": "The Cow",
      "numberOfAyahs": 286,
      "revelationType": "Medinan"
    }
  ]
}
```

---

### ✅ Get Surah Ayahs

**Request:**
```bash
curl http://localhost:3001/api/surah/1/ayahs?reciter=alafasy
```

**Response:**
```json
{
  "success": true,
  "surah": {
    "number": 1,
    "name": "سورة الفاتحة",
    "englishName": "Al-Faatiha",
    "englishNameTranslation": "The Opening",
    "revelationType": "Meccan"
  },
  "total": 7,
  "data": [
    {
      "number": 1,
      "numberInSurah": 1,
      "arabic": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      "translation": "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      "juz": 1,
      "page": 1,
      "audioUrl": "https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3"
    }
  ]
}
```

---

### ✅ Search Ayahs

**Request:**
```bash
curl "http://localhost:3001/api/search?q=mercy&page=1&limit=5"
```

**Response:**
```json
{
  "success": true,
  "query": "mercy",
  "total": 45,
  "page": 1,
  "limit": 5,
  "totalPages": 9,
  "data": [
    {
      "surahNumber": 1,
      "surahName": "سورة الفاتحة",
      "surahEnglishName": "Al-Faatiha",
      "ayahNumber": 1,
      "numberInSurah": 1,
      "arabic": "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      "translation": "In the name of Allah, the Entirely Merciful..."
    }
  ]
}
```

---

## ❗ Error Handling

All errors follow a consistent structure:

```json
{
  "success": false,
  "message": "Human-readable error description"
}
```

| HTTP Code | Meaning |
|-----------|---------|
| `200` | Success |
| `400` | Bad Request — invalid parameters |
| `404` | Not Found — resource does not exist |
| `500` | Internal Server Error |

**Example error response:**
```json
{
  "success": false,
  "message": "সূরা নম্বর ১ থেকে ১১৪ এর মধ্যে হতে হবে"
}
```

---

## 🚢 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Add a `vercel.json` in the root:

```json
{
  "builds": [
    {
      "src": "src/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "src/index.ts"
    }
  ]
}
```

### Deploy to Railway / Render

```bash
# Build command
bun install

# Start command
bun run start
```

Set the environment variables in the platform dashboard matching your `.env` file.

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

```bash
# 1. Fork the repository

# 2. Create a feature branch
git checkout -b feature/your-feature-name

# 3. Commit your changes (use conventional commits)
git commit -m "feat: add new reciter support"

# 4. Push to your fork
git push origin feature/your-feature-name

# 5. Open a Pull Request
```

**Commit Message Convention:**

| Prefix | Usage |
|--------|-------|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `docs:` | Documentation update |
| `refactor:` | Code refactor |
| `chore:` | Dependency updates |

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [AlQuran Cloud API](https://alquran.cloud/) — Quran data source
- [Islamic Network CDN](https://cdn.islamic.network/) — Free Quran audio CDN
- [Hono](https://hono.dev/) — Lightweight web framework
- [Bun](https://bun.sh/) — Fast JavaScript runtime

---

<div align="center">

Made with ❤️ for the Muslim Ummah

⭐ Star this repo if you found it useful!

</div>