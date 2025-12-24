# GitHub Profile Finder

A responsive web application that allows users to search for GitHub profiles using the GitHub User API. It fetches and displays key user details such as their avatar, name, follower count, and repository count.

## ✨ Features

* **User Search:** instantly fetches user data from the GitHub API.
* **Error Handling:**
    * Detects invalid usernames and alerts the user.
    * Handles "User Not Found" scenarios gracefully.
    * Includes specific checks for API rate limits.
    * Provides fallback text if a user's name is null.
* **Responsive Design:** Built with CSS Flexbox to work on different screen sizes.
* **Dark Theme:** Features a clean, dark-themed UI for better readability.
* **Keyboard Accessibility:** Users can trigger searches by pressing the "Enter" key.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure for the application.
* **CSS3:** Custom styling using Flexbox for layout and a dark color scheme.
* **JavaScript (ES6+):**
    * `Fetch API` for asynchronous data retrieval.
    * DOM manipulation to update the UI dynamically.
    * Event listeners for form submission.

## 📂 Project Structure

├── index.html   # Main HTML structure
├── style.css    # Styling and layout
└── script.js    # Logic for API calls and DOM updates