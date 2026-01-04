const fs = require('fs');

const readStream = fs.createReadStream('bigfile.txt');
readStream.on('data',chunk=>{
    console.log(chunk.toString());
});