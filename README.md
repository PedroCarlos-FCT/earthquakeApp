# Earthquake Visualizer

A React-based earthquake visualization application that displays real-time earthquake data from the USGS API with interactive maps and search functionality.

## Setup Guide

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**
- **npm** or **yarn**
- A **Firebase project** (for authentication and database)

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd earthquake-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Firebase Configuration

1. **Create a Firebase project:**
   - Create a new project or use an existing one
   - Enable Authentication and Firestore Database

2. **Get your Firebase config:**
   - In your Firebase project, go to Project Settings
   - Scroll down to "Your apps" and click on the web app icon
   - Copy the Firebase configuration object

3. **Create environment variables:**
   Create a `.env` file in the root directory with your Firebase configuration:
   ```env
   VITE_API_KEY=your_api_key_here
   VITE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   VITE_PROJECT_ID=your_project_id
   VITE_STORAGE_BUCKET=your_project_id.appspot.com
   VITE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_APP_ID=your_app_id
   VITE_MEASUREMENT_ID=your_measurement_id
   ```

4. **Configure Firebase Authentication:**
   - In Firebase Console, go to Authentication > Sign-in method
   - Enable Email/Password authentication

5. **Configure Firestore Database:**
   - In Firebase Console, go to Firestore Database
   - Create a database in production mode
   - Set up security rules as needed

### Running the Application

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser:**
   Navigate to the URL shown in your terminal


### App Usage

- **Search features:** Try searching for "California magnitude 5+" or "Japan last week"
- **Map interaction:** Click on earthquake markers for details
- **Admin features:** Promote users to admin role via the admin panel

---

### Skipping Setup

If you don't want to setup the app on your machine you can just test it in https://earthquake-app-88m.pages.dev/

---

### Project Plan: Earthquake Visualizer

### **Initial Predictions**

My best approach is to use a real-world scenario and retrieve data directly from the **USGS API**.

My first steps will be to read the **API documentation** and understnad its data. 
For the map, I'll leverage my experience with **Leaflet**. To facilitate styling and responsiveness, I'll use **Tailwind CSS**.

For the bonus features:

  * **Prompt-based input:** This will likely be the hardest part. I'll consider using regular expressions (incomplete but works fine for the use case).
  * **Implement RBAC:** I'll use **Firebase** for a more robust solution, and to add basic authentication funcionality.
  * **Accessibility features:** ??? maybe the default shortcuts will be enough?
  * **Optimize rendering:** I'll use **Leaflet clustering** for the markers to handle large datasets efficiently. Maybe filter by data (use just most recent or just big earthquakes)

-----

### **Implementation**

**Steps**
1.  **User Authentication:** I'll by implementing the authentication adding the roles logic.
2.  **Map and List Components:** I'll implement the Leaflet map and a corresponding list component.
3.  **Data Retrieval:** I'll set up the logic to fetch earthquake data from the USGS API.
4.  **Search Features:** I'll build search functionality that allows users to filter the data, this will improve UX and is usefull for the bonus (prompt input)


-----

### **Implementation Process**

In the implementation I reused some components i add already created which made the development faster and more modular. Most of the tecnologies used I had already worked with so this point was not a problem. Although I had not worked alot with regexs (only for small checks like email) so this part was a bit harder to do. 

**Regrets**

I spent to much time styling components and pages, for this purposed it would be better to have focused on the core functionalities rather then the UI.

Authentication might have added complexity and was not even required, i spent some time also adding functionality to the admins (a poor functionality to say the least).

The search with "prompt-based input" could be improved to better handle user prompts and also i would be important to also add parsing of dates, earthquake depth, etc.

----

**Strong Points**

Spending time on UI made the aplication clean and easy to use.

The ordering of earthquakes was also a good adition to the earthquake list component.

The statistics are also a small introduction but adds a bit more of information and functionality whitout needing any more data.

The added functionality to the admins made the roles feature justified. Admins can make viewers admins, viewers do not have access to admin functionalities.


----

**App Screenshots**

The app screenshots are in /appImages. These images show the app for a admin user. For a viewer, the difference is that it would not see the admin panel.


----


**Assumptions and Limitations**

I assumed that smaller earthquakes would not be that important and limited the retrieved data to a max of 1000 earthquakes which is a bad approach, depending on the case the user might need to analyse more results or be interested in smaller earthquakes (in terms of magnitude). 

The prompt-based input is very limited and the user almost has to guess what the system can handle which is bad and needs improvement for better support. However, i was very happy with the result since i add not done it before, searching for countries and magnitude works almost flawlessly. 
To note that, to use all the countries and bounding boxes (aproximate), i use the that from https://data.humdata.org/dataset/bounding-boxes-for-countries.

The development followed a mobile first approach since web traffic have lots of mobile users.

It would be a good approach to use contexts for the earthquake data to reduce the fetching of repeated data.