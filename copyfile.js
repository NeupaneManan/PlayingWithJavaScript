const fs = require("fs");

fs.copyFile("greetings.txt", "copied_greetings.txt", (err) => {
  err ? console.log(err) : console.log("File copied successfully");
});
