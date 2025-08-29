### Project Plan: Earthquake Visualizer

-----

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