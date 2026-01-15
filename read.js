const fs = require('fs');

fs.readFile('rename.js',(err, data)=>{
    (err)? console.log(err): console.log(data.toString());

})