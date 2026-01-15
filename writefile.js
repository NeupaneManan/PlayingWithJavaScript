const fs = require('fs');

fs.writeFile('read.js','',(err)=>{
    (err)? console.log(err): console.log('File written successfully');
})
