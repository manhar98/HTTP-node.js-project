const http = require("http");




const server = http.createServer((req, res)=>{
res.writeHead(200, {"content-type" : "text/plain"});
res.write("my servre")
res.end()
})


server.listen(4000,()=>{
  console.log("server is working")
})