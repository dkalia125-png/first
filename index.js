const express = require('express');
const users = require("./MOCK_DATA.json"); 
const app = express();

const port = 8080;
app.get('/',(req,res)=>{
  res.send("Home page");
});
app.get('/users',(req,res)=>{
 res.send(users)
});
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});