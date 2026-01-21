## Foodie Travelers Website  

### Assignment 02 – Dynamic React Website  
This project is a fully responsive React-based website featuring Pakistani cuisine, dynamic pages, reusable components, and content loaded from a local JSON file (for Recipes).  


# 1️. Project Overview
This project is a multi-page React.js web application that showcases food items, recipes, blogs, and a gallery. The website includes:

- Dynamic routing using **React Router**
  
- Custom reusable components
  
- Search filter for recipes
  
- Local JSON-based content loading
  
- Modular CSS styling
  
- Mobile-friendly design
  
- Uses **modular React Components**
  

This project was developed as part of **Assignment 02**.

---

# 2️. Features
i. Multiple Pages (Home, About, Recipes, Gallery, Contact, Blog)  
ii. Recipe data loaded dynamically using local **manifest.json**  
iii. Search bar , form , toggle functionalities on Recipes page  **interactive Feature**
iv. 8+ custom, reusable components  
v. Clean folder structure 
vi. Responsive & modern UI  
vii. Separate Hero sections for pages  
viii. Fully functional routing  
ix. Video is embbeded in **Gallery Page**
x. **Modular CSS** is used instead of inline css
xi. **AI chat** is also integrated


# 3️. Folder Structure
**Hierarchy**

![Home Page](Task1/screenshots/hirerchy.PNG)


# 4️. Setup Guide

### Step 1: Create Folder named **webassignmentno2**
### Step 2: project creation 
        npx create-react-app foodie-travelers-app
### Step 3: install dependencies
         npm install
### Step 4: Run project
          npm start
### Step 5: 
The project will open at:
         http://localhost:3000


**HOME PAGE**
![Home Page](Task1/screenshots/Home.PNG)


# 5️. Reusable Components Included

Website contains more than 8 reusable components, such as:
Components List:

Header.js
Footer.js
HomeHero.js
RecipesHero.js
RecipeCard.js
RecipesSection.js
BlogCard.js
GalleryCard.js

Each component is modular and reusable across pages.


# 6️. Screenshots of Website:
## HOME PAGE

![Home Page](Task1/screenshots/Home.PNG)

![Home Page](Task1/screenshots/home2.PNG)

## About Page
![About Page](Task1/screenshots/about1.PNG)

![About Page](Task1/screenshots/About2.PNG)

## Blog page
![Blog page](Task1/screenshots/blog1.PNG)

![Blog page](Task1/screenshots/blog2.PNG)

## Gallery Page
![Gallery page](Task1/screenshots/newgallery1.PNG)

![Gallery page](Task1/screenshots/newgallery2.PNG)

![Gallery page](Task1/screenshots/newgallery3.PNG)

## Recipes Page
![Recipes page](Task1/screenshots/Recipes.PNG)

![Recipes page](Task1/screenshots/Recipes2.PNG)

![Recipes page](Task1/screenshots/Recipes3.PNG)

![Recipes page](Task1/screenshots/Recipes4.PNG)

## Contact Page
![contact page](Task1/screenshots/contact.PNG)


# Advanced Features

### 15. AI Chat / Prompt Box “Ask AI”

### Description
This feature adds an AI-powered chat section to the home screen, allowing users to ask questions and receive answers from an AI model in real-time.  
Built using React for the frontend and Node.js / Express for the backend.  
Communicates with the OpenAI GPT-4o-mini API to generate responses.

The chat box includes:
- Textarea for user input
- “Ask” button to send the prompt
- Response box to display AI replies

### Backend (server.js)
- `server.js` is an Express server running on port 5000
- Receives user prompts from the frontend at the endpoint `/ask`
- Sends the prompt to OpenAI API and returns the AI-generated response

### How to Run
1. Backend : node server.js
2. Frontend : npm start

![Screenshot](./Task1/screenshots/AskAI.png)


### 7. Favorites Feature using Local Storage
### Description
This React feature allows users to **mark recipes** as favorites using a star icon on each recipe card.

**Add / Remove Favorites**
Click the heart to mark a recipe as a favorite; click again to remove it.

**Persistent Storage**
Favorites are stored in the browser’s Local Storage, so the selection remains even after refreshing or revisiting the page.

**Interactive Feedback**
The heart icon updates immediately to reflect the current favorite status.

![Screenshot](./Task1/screenshots/localStorage.png)


### 8. Contact Form with Firebase Firestore

### Description
This React component allows users to **send messages** through a contact form.  
The form collects:

- **Name**  
- **Email**  
- **Message**

When submitted, the form **stores the user input in Firebase Firestore** under a `contacts` collection.  

![Screenshot](./Task1/screenshots/firebase.png)



# Task 2 – GitHub User Search App

### Description
This React app takes a **GitHub username** as input and displays **user profiles** that match the search.  
It makes an **HTTP request** to the [GitHub Search API](https://api.github.com/search/users?q=<username>) and renders:

**Username**
**Avatar**
**Profile link**

![Screenshot](./Task2/screenshots/UserExists.png)

If no user exists, it shows a message: **“No users found!”**

![Screenshot2](./Task2/screenshots/UserNotExists.png)


### Methods Used
- **React JS** (Hooks, State, Props)
- **Fetch API**
- **JavaScript**
- **CSS Styling**


### How to Run
1. Clone or download the project folder.  
2. Open a terminal inside the project directory.  
3. Install dependencies:
   bash
   npm install



## Contributions:
- Shanzay : Converted 1st three pages of website by following all the instructions.
- Laiba: Converted last three pages of website by following all the instructions.
- Sarita : Completed Task 2, stored user input in Firebase Firestore, added an AI Chat / Prompt Box “Ask AI”, 
added favorite feature usig Local Storage.
