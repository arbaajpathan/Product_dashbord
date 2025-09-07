Product Management Dashboard

A responsive and modern web application for managing a product inventory. This project demonstrates a clean frontend architecture for performing CRUD (Create, Read, Update, Delete) operations against a mock API.



Features
View & Paginate: Display a list of products with client-side pagination.
Search & Filter: Instantly search for products by title or filter by category.
CRUD Operations:
Create: Add new products via a modal form.
Update: Edit existing product details.
Delete: Remove products with a confirmation step.
State Management: Intelligent server state management handles loading, error, and empty states gracefully.
Responsive Design: A mobile-first design that adapts to all screen sizes.

Tech Stack
Framework: Vite + React
Styling: Tailwind CSS
Data Fetching & State Management: TanStack (React) Query
API: dummyjson.com - for mock product data
Language: JavaScript JSX
Getting Started
Follow these instructions to get the project up and running on your local machine.

Prerequisites
You need to have Node.js (version 22 or higher) and npm installed on your computer

Installation & Setup
Clone the repository:

bash
git clone https://github.com/arbajpathan/Product_Dashbord.git
Navigate to the project directory:

bash
npm install
Run the development server:

bash
npm run dev
Open the application in your browser:

HERE IS MY FOLDER STRUCTURE 
/src
├── /components      
│   ├── /ui
│   ├── Layout.jsx
│   ├── ProductDialogs.jsx
│   └── ProductsTable.jsx
│
├── /lib              
│   ├── api.js        
│   └── queries.js    

├── App.jsx           
├── index.css         
└── main.jsx

UI VIEW - 

![alt text](image.png)