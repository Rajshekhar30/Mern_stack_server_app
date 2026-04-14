// Import mongoose to establish a connection with MongoDB
const mongoose = require("mongoose");

// Import dotenv to load environment variables from the .env file
const dotenv = require("dotenv");

// Import the Book model to interact with the "books" collection
const Book = require("./models/Book");

// Load environment variables into process.env — must be called before using process.env
dotenv.config();

// --------------------------------------------------
// DATABASE CONNECTION
// --------------------------------------------------

// Connect to MongoDB using the connection string from .env
// serverSelectionTimeoutMS: stop trying after 10 seconds
// family: 4 forces IPv4 which fixes ECONNREFUSED on many Windows machines
mongoose
  .connect(process.env.MONGO_URL, {
    serverSelectionTimeoutMS: 10000,
    family: 4,
  })
  .then(async () => {
    // --------------------------------------------------
    // CONNECTION SUCCESS
    // --------------------------------------------------
    console.log("Connected to MongoDB");

    // --------------------------------------------------
    // SAMPLE DATA
    // --------------------------------------------------

    // Array of book documents to be inserted
    // Each object represents one record in the database
    const books = [
      { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 },
      { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
      { title: "1984", author: "George Orwell", year: 1949 },
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
      { title: "Pride and Prejudice", author: "Jane Austen", year: 1813 },
    ];

    // --------------------------------------------------
    // CLEAR EXISTING DATA (optional but recommended)
    // --------------------------------------------------

    // Delete all existing books before inserting fresh data
    // Prevents duplicate entries if seed.js is run multiple times
    await Book.deleteMany({});
    console.log("Existing books cleared");

    // --------------------------------------------------
    // INSERT DATA
    // --------------------------------------------------

    // Insert multiple documents at once using insertMany
    // This is faster and more efficient than inserting one by one
    await Book.insertMany(books);
    console.log("Books inserted successfully");

    // --------------------------------------------------
    // CLOSE CONNECTION
    // --------------------------------------------------

    // Close the database connection after seeding is complete
    // Prevents the script from running indefinitely
    mongoose.connection.close();
    console.log("Database connection closed");
  })
  .catch((err) => {
    // --------------------------------------------------
    // ERROR HANDLING
    // --------------------------------------------------

    // Log any errors that occur during connection or insertion
    console.error("Seeding error:", err.message);

    // Ensure database connection is closed even if an error occurs
    mongoose.connection.close();
  });