const fs = require('fs');
const readline = require('readline');
fs.mkdir('new_directory', (err) => {
    (err) ? console.log(err) : console.log('Directory created successfully');
});


