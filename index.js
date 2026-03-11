// required express module to create express server
const express = require("express");

// creating an express server
const server = express();

// require our path
const path = require("path");

// creating a request handler
const HomePage = (req, res) => {
    res.send("<h1>Welcome to the HomePage</h1>");
}

const about = (req, res) => {
    res.send("<h1>Welcome to the About Page</h1>");
}

const products = (req, res) => {
    const products = [
        {
            id: 1,
            name: "Laptop",
            price: 1000
        },
    ];
    res.json(products);
}

// create our middleware function
const myMiddlewareHomePage = (req, res, next) => {
    console.log("middleware is running");
    next();
}

const aboutMiddleware = (req, res, next) => {
    console.log("Middleware about");
    console.log(req)
    next();
}

const productsMiddleware = (req, res, next) => {
    console.log("Middleware products");
    next();
}

// create our route
server.get("/", myMiddlewareHomePage, HomePage);
server.get("/about", aboutMiddleware, about);
server.get("/products", productsMiddleware, products);
server.use(express.static(path.join(__dirname, "public")));

// create our server url
server.listen(8008, () => {
    console.log("My server is listening to request on PORT 8008");
})