# Hortaranda

Hortaranda is a web-based interactive garden simulator and educational platform. It allows users to build and manage their own virtual gardens, track what they have planted in different types of containers, and monitor their learning progress through gamified elements.

## 🌟 Features

* **Virtual Garden Simulator:** Create and manage different types of garden containers including Pots (*Vasos*), Vertical Gardens (*Jardins Verticais*), Flowerbeds (*Canteiros*), and Hydroponics (*Hidroponia*).
* **Plant Management:** Keep track of exactly what is growing in your garden. Add and remove specific foods/plants to individual containers.
* **Progress Tracking:** A dynamic profile dashboard that visually tracks user progress (using a progress bar and emojis) based on correct answers from the app's interactive/quiz sections.
* **Data Persistence:** Uses the browser's `localStorage` to save your gardens, plants, and quiz progress so you never lose your data between sessions.
* **Responsive Design:** Built with Bootstrap 5 to ensure the application looks great on all devices, from desktop to mobile.

## 🛠️ Technologies Used

* **HTML5 / CSS3**
* **JavaScript (Vanilla/ES6):** Handles local storage data management, DOM manipulation, and dynamic rendering of garden cards.
* **Bootstrap 5.3.3:** Used for responsive layout, grids, and pre-built UI components (cards, progress bars, buttons).

## 🚀 Getting Started

Since Hortaranda is a client-side web application, getting it running on your local machine is incredibly simple. No server installation is required.

### Prerequisites
* A modern web browser (Google Chrome, Mozilla Firefox, Safari, Edge, etc.)

### Installation
1. Clone the repository to your local machine:
   ```bash
   git clone <https://github.com/your-username/hortaranda.git>
Navigate to the project folder:
bash
cd Hortaranda
Open the application: Simply double-click the index.html or simulador.html file to open it in your default web browser.
📂 Project Structure Overview
/css_nosso/bootstrap-5.3.3-dist/ - Contains the local Bootstrap CSS and JavaScript framework files.
/js/JS_perfil.js - The core logic for the user profile page. It manages the progress bar calculations, dynamically generates the garden cards based on saved configurations, and handles the plant management inputs.
simulador.html - The simulator page where users likely create and customize their garden setups.
🧠 How it Works (Under the Hood)
Progress Bar: The profile page reads numeroRespostasCorretas from localStorage and animates a progress bar up to 100% based on a 6-question metric.
Garden Rendering: It fetches an array of user-created hortas from localStorage and dynamically builds Bootstrap cards for each one.
Plant Tracking: Each garden card features an input field to add plants. This data is mapped directly to the specific garden's ID and stored in an object under the hortasalimentos key in the local storage.
