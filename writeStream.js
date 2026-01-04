const fs = require('fs');

const writeStream = fs.createWriteStream('output.txt');
writeStream.write("Hello This is from writeStream js code ......");
