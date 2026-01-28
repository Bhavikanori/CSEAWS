const express = require('express');
const app = express();
app.get("/", (req, res) => {
    res.send("Welcome to cse aws ec2 home page");
});
app.listen(4000, () => {
    console.log("CSE AWS EC2 server running on port 4000");
} );