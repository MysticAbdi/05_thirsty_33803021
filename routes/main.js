// Create a new router
const express = require("express");
const router = express.Router();

// Define our data
var shopData = {shopName: "Songseeker Sips", 
                productCategories:["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
                shops: [
                 {
                    name: "Etris Dockside Tavern",
                    manager: "Jim",             
                    address: "Harbour Quarter, Etrean Luminant"
                    },
                    {
                    name: "Etris Market Stall",
                    manager: "Maestro",           
                    address: "Market Square, Etrean Luminant"
                    },
                    {
                    name: "Eastern Luminant Outpost",
                    manager: "Duke",           
                    address: "Cliffside Camp, Eastern Luminant"
                    }
                ]};

// Handle the main routes
// Home route
router.get("/", (req, res) => {
    res.render('index.ejs', shopData)
}); 


// About route
router.get("/about", (req, res) => {
   res.render('about.ejs', shopData)
}); 


// Search routes
router.get("/search", (req, res) => {
    res.render('search.ejs', shopData)
}); 

router.get('/search_result', function (req, res) {
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
 }); 


// Registration routes
 router.get("/register", (req,res) => {
    res.render("register.ejs",  shopData); 
}); 
 
router.post("/registered", (req,res) => { 
  res.send(' Hello '+ req.body.first + ' '+ req.body.last +' you are now registered! We will send an email to you at ' + req.body.email);   

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Null field check
  if (!req.body.first || !req.body.last || !req.body.email) {
    return res.send("All fields are required. Please go back and fill in everything.");
 };
}); 

// Survey routes
router.get("/survey", (req, res) => {
  res.render("survey.ejs", shopData);   
});

router.post("/surveyResult", (req, res) => { 
  res.send(
    "Thank you " + req.body.firstName + " " + req.body.surname + ", your survey has been recorded."
    + "<br>Age: " + req.body.age
    + "<br>Email: " + req.body.email
    + "<br>Drinks category: " + req.body.drink
    + "<br>Student: " + (req.body.student ? "Yes" : "No")
  );
});

// Export the router object so index.js can access it
module.exports = router;
