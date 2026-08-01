<div align="center">

# 🌱 SoilScope

### Agricultural Intelligence Platform

**Turning satellite data into decisions a farmer can actually act on.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-soilscope.vercel.app-2d6a4f?style=for-the-badge&logo=vercel&logoColor=white)](https://soilscope.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-52b788?style=for-the-badge)](LICENSE)
[![Languages](https://img.shields.io/badge/Languages-106-e9771a?style=for-the-badge&logo=googletranslate&logoColor=white)](#-multilingual-by-design)

</div>

---

## 📖 Overview

Indian farmers make some of the highest stakes decisions in the economy with some of the least information. Which crop to sow. When to irrigate. Whether the leaf spot on that plant is worth treating. What the mandi will pay next week.

The data that answers these questions already exists. Satellite soil moisture, vegetation indices, weather models, daily mandi price feeds, minimum support prices. It sits in scientific portals and government APIs written for researchers, in English, behind technical jargon.

**SoilScope closes that gap.** It pulls live environmental and market data, runs it through an agronomic scoring engine, and returns plain language guidance in the farmer's own language on a phone they already own.

<div align="center">

### 🎯 One location input. Six actionable outputs.

</div>

---

## ✨ Features

### 🛰️ Satellite Driven Soil Analysis
Enter a location and SoilScope pulls layered soil moisture at three depths, soil temperature, evapotranspiration, and thirty days of climate history. It classifies soil type, estimates pH range, and profiles the local climate zone without the farmer entering a single technical parameter.

### 🌾 Crop Recommendation Engine
A weighted scoring model evaluates sixteen crops against the farm's soil profile, climate zone, water availability, and seasonal window. Each recommendation carries a match percentage and a plain language reason, ranked on a podium so the strongest option is unmistakable.

### 💰 Farm Profit Simulator
The feature that turns advice into arithmetic. Tap any recommended crop and an isometric farm scene appears with two sliders: farm size and the money you can put in.

The model is deliberately honest. Under invest below roughly a fifth of what a crop needs and yield collapses toward zero, because seed and land preparation are not optional. Over invest past the recommended cost and returns flatten. Profit peaks near the correct input level, which is the truthful answer rather than the flattering one. Every figure is adjusted by the farm's own soil and climate match.

### 🔬 CropLens AI
A conversational agronomy assistant running on Groq's LLaMA 3.1 inference. It has the farm's live context loaded, so questions like "should I irrigate this week" get answered against actual soil moisture readings rather than generic advice.

### 🐛 Pest Patrol
Photograph a leaf, get a diagnosis. A three tier detection chain runs a Roboflow workflow first, falls back to MobileNetV2 plant disease classifiers, and finally to canvas based colour analysis so the farmer never hits a dead end. Results come with treatment plans.

### 📈 Market Prices and MSP
Live daily mandi prices from the Government of India's Agmarknet feed, paired against the season's notified Minimum Support Price. The gap between the two is the single most financially useful number in the app: it tells a farmer whether to sell at the mandi or take the crop to a procurement centre.

### 🌍 Multilingual by Design
The interface speaks 106 languages, with Hindi, Punjabi, Marathi and other Indic scripts fully supported. Translation is cached locally so a farmer on a weak rural connection pays the network cost once.

### 🎮 Membership Tiers
Free, Pro and Max tiers with a live credit system. Pro credits refill on a rolling five hour cycle with a countdown, so the app stays usable through a working day without unlimited API exposure.

---

## 🚀 Getting Started
###*YOU CAN ALSO VISIT IT ON A VERCEL DEPLOYED WEBSITE: soilscope.vercel.app*
### Run it locally

```bash
git clone https://github.com/YOUR_USERNAME/soilscope.git
cd soilscope
```

SoilScope is a single self contained HTML file with no build step. Serve it with any static server:

```bash
# Python
python3 -m http.server 5500

# Node
npx serve .

# VS Code
Right click index.html and choose "Open with Live Server"
```

Then open **http://localhost:5500**

> ⚠️ Use `localhost` rather than `127.0.0.1`. Firebase Authentication authorises `localhost` by default and treats the numeric address as a separate, unauthorised domain.

### Configure your keys

Open `index.html` and set the following constants:

| Constant | Where to get it | Required |
|:---|:---|:---:|
| `GROQ_API_KEY` | [console.groq.com](https://console.groq.com) | ✅ |
| `ROBOFLOW_API_KEY` | [roboflow.com](https://roboflow.com) | ✅ |
| `AGMARK_API_KEY` | [data.gov.in](https://data.gov.in) | ✅ |
| `HF_PLANT_KEY` | [huggingface.co](https://huggingface.co) | Optional |
| `firebaseConfig` | [Firebase Console](https://console.firebase.google.com) | ✅ |

### Firebase setup

1. Create a project and enable **Realtime Database**
2. Go to **Authentication** and press **Get started**
3. Under **Sign in method**, enable **Google** and **Email/Password**
4. Under **Settings → Authorized domains**, add your deployment domain

<details>
<summary>🔒 <b>Recommended database rules</b></summary>

<br>

```json
{
  "rules": {
    "accounts": {
      ".read": "auth != null && auth.token.email === 'YOUR_ADMIN_EMAIL'",
      "$key": {
        ".read": true,
        ".write": "$key.beginsWith('+') || (auth != null && auth.token.email != null && ($key === auth.token.email.replace('.', '_') || auth.token.email === 'YOUR_ADMIN_EMAIL'))"
      }
    }
  }
}
```

These rules prevent bulk harvesting of the account list while keeping phone based login functional.



</details>

---

## 🗺️ Data Sources

| Source | Provides | Resolution | Powers |
|:---|:---|:---|:---|
| 🌦️ **Open-Meteo Forecast** | Soil moisture, soil temperature, weather | ~1 to 11 km | Irrigation timing, spray windows |
| 📊 **Open-Meteo Archive** | 30 day climate history, evapotranspiration | ~11 km | Seasonal baselines |
| 🏛️ **Agmarknet via data.gov.in** | Daily mandi arrivals and prices | Per market | Market page, sell or hold guidance |
| 📜 **CACP MSP Table** | Season wise support prices | National | MSP versus mandi comparison |
| 🗺️ **OpenStreetMap and Nominatim** | Base maps, geocoding | Global | Field map, location lookup |
| 🌧️ **RainViewer** | Live precipitation radar | Tiled | Rain overlay |

> 📌 **A note on honesty:** earlier drafts of this project described NASA POWER and SMAP as live sources. They are not currently wired into the application. Every source listed above is one the app genuinely calls. Claimed capability and actual capability should match.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Farmer's Phone                      │
│              Single page app, no install                 │
└──────────────────────────┬──────────────────────────────┘
                           │
          ┌────────────────┼────────────────┐
          │                │                │
    ┌─────▼─────┐   ┌──────▼──────┐  ┌──────▼──────┐
    │  Weather  │   │   Market    │  │  Vision AI  │
    │Open-Meteo │   │ Agmarknet   │  │  Roboflow   │
    │  + soil   │   │   + MSP     │  │  + HF CNN   │
    └─────┬─────┘   └──────┬──────┘  └──────┬──────┘
          │                │                │
          └────────────────┼────────────────┘
                           │
                 ┌─────────▼─────────┐
                 │  Scoring Engine   │
                 │ crop match, yield │
                 │  profit modelling │
                 └─────────┬─────────┘
                           │
                 ┌─────────▼─────────┐
                 │  LLaMA 3.1 (Groq) │
                 │ natural language  │
                 │     advisory      │
                 └─────────┬─────────┘
                           │
                 ┌─────────▼─────────┐
                 │  106 language     │
                 │  output layer     │
                 └───────────────────┘
```

---

## 📁 Repository Contents

```
soilscope/
├── 📄 index.html          Complete application, single file
├── 📁 images/             Logo and interface assets
├── 🎬 demo.mp4            Working prototype walkthrough
├── 📊 presentation.pdf    Problem, solution, stack, impact
└── 📖 README.md           This file
```

---

## 🤖 AI Usage Disclosure

Full transparency on where AI was and was not used in this project.

### 💡 The idea is entirely my own

The concept, the problem framing, the feature set, and the decision about what SoilScope should do were mine from the start. No AI proposed this project or its direction. The entire build was completed within the permitted competition window.

### ⌨️ The core codebase was handwritten

**The foundational framework of this application was hand coded.** The application architecture, the crop scoring algorithm, the soil classification logic, the state management, the routing between pages, the data fetching layer, and the interface structure were all written by hand. This is the substance of the project and it is my own work.

### 🔧 Where Claude assisted

Claude was used as a refinement and review tool on top of that handwritten foundation:

- 🔍 **Code review and debugging.** Claude identified genuine defects in my code, including a translation cache that stored failed requests as successful ones, exposed API keys in client side source, and a profit model whose original curve rewarded under investment
- ✨ **Feature refinement.** Improvements to existing systems such as Google and email authentication flows, the membership tier logic, and the profit simulator interface
- 🎨 **Interface polish.** Light mode contrast corrections, styling consistency, responsive behaviour
- 🌐 **Localisation support.** Hindi, Punjabi and Marathi translation strings

Every suggestion was reviewed, tested and integrated by us. Claude did not architect this application and did not write its foundational logic.

### 🖼️ Where Gemini assisted

- 🎨 **Visual assets.** Logo concepts and interface graphics
- 📝 **Written copy.** Project synopsis, descriptive text and supporting written material

### 🎬 The demo video is self made

The demonstration video was recorded, narrated and edited by me. No AI generated video, voice or footage appears in it.

<div align="center">

| Component | Origin |
|:---|:---|
| 💡 Concept and problem framing | 🧑‍💻 Self |
| ⌨️ Core codebase and architecture | 🧑‍💻 Self, hand coded |
| 🧮 Scoring and profit algorithms | 🧑‍💻 Self |
| 🔧 Debugging and refinement | 🤖 Claude, reviewed and integrated by self |
| 🎨 Logo and graphics | 🤖 Gemini |
| 📝 Synopsis and descriptive copy | 🤖 Gemini |
| 🎬 Demo video | 🧑‍💻 Self, recorded and edited |
| 🚀 Deployment and testing | 🧑‍💻 Self |

</div>

---

## 🛠️ Tech Stack

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Vanilla HTML, CSS and JavaScript in a single self contained file with no build step and no framework. CSS custom properties drive a full light and dark theming system. The interface is mobile first, since the target user reaches it on a phone in a field.

### Data Visualisation and Mapping

![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat-square&logo=leaflet&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-7EBC6F?style=flat-square&logo=openstreetmap&logoColor=white)

Chart.js 4.4.1 for trend and comparison charts. Leaflet 1.9.4 with OpenStreetMap tiles for the field map. Nominatim for geocoding. RainViewer for live precipitation radar overlay. Isometric farm visualisation built with pure CSS 3D transforms rather than WebGL, chosen deliberately so it performs on low end Android hardware.

### Artificial Intelligence

![Groq](https://img.shields.io/badge/Groq-F55036?style=flat-square&logo=groq&logoColor=white)
![Roboflow](https://img.shields.io/badge/Roboflow-6706CE?style=flat-square&logo=roboflow&logoColor=white)
![HuggingFace](https://img.shields.io/badge/Hugging_Face-FFD21E?style=flat-square&logo=huggingface&logoColor=black)

Groq API running `llama-3.1-8b-instant` for advisory generation, selected for its inference latency on constrained connections. Roboflow serverless workflows as the primary crop disease detector. Hugging Face MobileNetV2 plant disease classifiers as a secondary tier. Canvas based colour analysis as a final offline capable fallback.

### Data and Backend

![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Open-Meteo](https://img.shields.io/badge/Open--Meteo-FF6B35?style=flat-square&logo=cloud&logoColor=white)
![data.gov.in](https://img.shields.io/badge/data.gov.in-138808?style=flat-square&logo=india&logoColor=white)

Firebase Realtime Database for account synchronisation across devices, hosted in `asia-southeast1` for regional latency. Firebase Authentication with Google, email and password, and legacy phone providers. localStorage as an offline fallback layer. Open-Meteo Forecast and Archive APIs for environmental data. Agmarknet through data.gov.in for daily market prices.

### Localisation

![Google Translate](https://img.shields.io/badge/Google_Translate-4285F4?style=flat-square&logo=googletranslate&logoColor=white)

106 language support driven by a MutationObserver based DOM translation layer with local caching, backed by hand written dictionaries for English, Hindi and Punjabi so the core interface renders instantly without a network round trip.

### Deployment

![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)

Static hosting on Vercel with continuous deployment from the `main` branch. No build pipeline, no server runtime, no cold starts.

---

## 🗓️ Roadmap

- [ ] 🔐 Move API keys behind serverless functions so no key reaches the browser
- [ ] 📱 Replace password based phone login with Firebase OTP authentication
- [ ] 🛰️ Integrate NASA POWER and Landsat NDVI as genuine live sources
- [ ] 📴 Offline first architecture with service worker caching for low connectivity fields
- [ ] 🔔 SMS alerts for MSP and mandi price movements
- [ ] 📊 Multi season field history and yield tracking

---

## ⚠️ Known Limitations

Stated openly, because a tool farmers rely on should be honest about its edges.

- 💵 The profit simulator uses indicative all India yield and cost figures. Regional variation is significant and these are planning estimates rather than guarantees
- 📉 Agmarknet reporting coverage is uneven. Not every mandi files daily, so the app surfaces the last reported price along with its date rather than implying live universal coverage
- 🔑 API keys currently sit client side. Membership limits shape the product but are not a security boundary until key handling moves server side
- 📅 The MSP table is a reference dataset updated on announcement, not a live feed, because MSP is an annual cabinet decision rather than an API

---

<div align="center">

## 👤 Authors

**Aarav Narula, Siddak Puri, Agamjot Singh**

Team Application ID: 1003
Class 10, Manav Mangal Smart World, Zirakpur

[![Live](https://img.shields.io/badge/Live_App-soilscope.vercel.app-2d6a4f?style=for-the-badge&logo=vercel&logoColor=white)](https://soilscope.vercel.app)

---

### 🌾 Built for the farmers who feed us
*ALL TRADEMARKS TAKEN*
<sub>If this project helped you, consider giving it a ⭐</sub>

</div>
