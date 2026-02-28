# Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).

The project used two frontend approaches: server-rendered Express HTML for the customer-facing website and an Angular single-page application (SPA) for the administrative interface. The Express frontend follows a traditional request–response model where each navigation triggers a full page reload. In contrast, the Angular SPA dynamically updates the user interface without reloading the page, providing a more responsive and interactive experience. The SPA structure is component-based and modular, while the Express frontend is route-based and template-driven.

# Why did the backend use a NoSQL MongoDB database?

The backend used MongoDB because it stores data as flexible JSON-like documents, which aligns naturally with JavaScript across the full stack. Travel trip data fits well into a document structure without requiring rigid relational schemas. MongoDB integrates seamlessly with Node.js and Express through Mongoose, allowing efficient data modeling and retrieval. Its flexibility supports scalability and easy feature expansion.

# How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?

JavaScript is a programming language used to build application logic, while JSON (JavaScript Object Notation) is a structured data format used for data exchange. JSON does not contain functions or logic—it only represents data in key/value pairs. In this project, Angular sends HTTP requests and receives responses formatted as JSON from the Express API. This JSON data is then rendered dynamically in the SPA, making it the bridge between the frontend, backend, and database.

# Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.

During development, I refactored the Angular frontend by moving HTTP request logic into a centralized service and creating reusable components such as TripCard and TripListing. This reduced duplicated code and improved organization. Reusable UI components increase maintainability, improve scalability, and make future feature updates more efficient. Refactoring also improved readability and separation of concerns across the application.

# Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.

The application uses RESTful API endpoints such as GET, POST, PUT, and DELETE to perform CRUD operations. Each endpoint corresponds to a specific route and server-side controller logic. Testing involves verifying correct responses, HTTP status codes, and database updates. After implementing JWT authentication, protected routes required Authorization headers, and testing ensured unauthorized access returned 401 errors. Security adds complexity but ensures that administrative features remain protected.

# How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?

This course strengthened my full stack development skills and improved my understanding of real-world web architecture. I developed hands-on experience with RESTful APIs, Angular SPA design, MongoDB integration, authentication, and secure route protection. I also improved my debugging, refactoring, and system design abilities. These skills directly support my goal of becoming a professional software engineer capable of building secure, scalable applications.
