const readline = require('node:readline');
const fs = require('fs');

const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

input.question("Enter Password:", (password) => {
  if (password === "admin123") {
    input.question("Enter the name of the folder to be removed:", (dir_name)=>{
        fs.rmdir(dir_name,(err)=>{
            err ? console.log(err) : console.log("Directory removed successfully");
        })
        input.close();
    })
  }else{
    console.log("Access Denied: Incorrect Password");
    input.close();
  }
});