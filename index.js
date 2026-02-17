const http=require('http');
const fs=require('fs');
const path=require('path');
const { error } = require('console');
const imagePath=path.join(__dirname,'image','C:\\Users\\lenovo\\Desktop\\fsd-b\\node_test\\download.png');
const myserver= http.createServer((req,res)=>{
    if (req.url=='/'){
        res.end('Welcome to the Home Page');
        
    }

    else if (req.url=='/about'){
        // res.end('This is the About Page');
        fs.readFile(imagePath, (err,data)=>{
            if (err) {
                res.writeHead(500, {'Content-Type': 'text/plain'});
                res.end('Error loading image');
                return
            } 
            res.writeHead(200, {'Content-Type': 'image/png'});
            res.end(data);
            
        });
        res.finished(html)
    }
    else {
        res.end('404 Page Not Found');
    }

    // console.log('Request received');
    // res.end('Hello World! This is my server.\n');
})
myserver.listen(8000,()=>
{
    console.log('Server is listening on port 8000');})

    
// fs.unlink("./abes.txt", (err) => {
//     if (err)    {
//         console.log('Error deleting file:', err);
//     }
//     else {
//         console.log('File deleted successfully');
//     }
// });
const os = require('os');
console.log('System Platform:', os.platform());
console.log("user Info:", os.userInfo());
console.log("cpu architecture:", os.arch());
console.log("free memory:", os.freemem());
console.log("total memory:", os.totalmem());
console.log("uptime:", os.uptime());
console.log("home directory:", os.homedir());
console.log("hostname:", os.hostname());