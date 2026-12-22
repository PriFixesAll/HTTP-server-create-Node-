const http = require ("http");
const file = require("fs");

const myServer = http.createServer( (req, res) => {
    const log = `${Date.now()}: ${req.url} new request receieved\n`
    file.appendFile("log.txt", log, (err, data) => {
        switch (req.url) {
            case "/": 
            res.end("homePage")
            break

            case "/about": 
            res.end("Hi I am Priyanka Saha")
            break

            default:
                res.end("404")
        }
    });
    
});//incoming requests ko process karega!

myServer.listen(8000, () => {
    console.log("Server started")
})