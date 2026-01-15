const fs = require('fs');
fs.rename('app.js', 'writefile.js', (err)=>{
    (err)? console.log(err): console.log('File renamed successfully');
})