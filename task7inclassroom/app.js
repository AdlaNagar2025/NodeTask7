//haneen & adla

const http = require("http");
const { readFileSync } = require("fs");

// get all files
const homePage = readFileSync("./templates/page.html");
const aboutPage = readFileSync("./templates/about.html");
const contactPage = readFileSync("./templates/contact.html");
const homeStyles = readFileSync("./templates/styles.css");
//create server
const server = http.createServer((req, res) => {
  // console.log(req.method)
  const url = req.url;
  console.log(url);
  // home page
  if (url === "/" || url === "/page.html") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write(homePage);
    res.end();
  }
  // about page
  else if (url === "/about.html") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write(aboutPage);
    res.end();
  }
  // contact page
  else if (url === "/contact.html") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write(contactPage);
    res.end();
  }
  // styles
  else if (url === "/styles.css") {
    res.writeHead(200, { "content-type": "text/css" });
    res.write(homeStyles);
    res.end();
  }
  // image
  else if (url.startsWith("/images/")) {
    const imgPath = `.${url}`; // ./images/ex1.jpg
    const image = readFileSync(imgPath);
    res.writeHead(200, { "content-type": "image/jpg" });
    res.write(image);
    res.end();
  }

  // 404
  else {
    res.writeHead(404, { "content-type": "text/html" });
    res.write("<h1>page not found</h1>");
    res.end();
  }
});

server.listen(3000, () => {
  console.log("the server is running");
});
