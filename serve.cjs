const http = require('node:http'),
  fs = require('node:fs')
const port = Number(process.env.PORT || 3000)
const html = fs.existsSync('dist/index.html') ? 'dist/index.html' : 'index.html'
http
  .createServer((req, res) => {
    const path = req.url.split('?')[0]
    if (path !== '/' && path !== '/index.html') {
      res.writeHead(404)
      res.end()
      return
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    fs.createReadStream(html).pipe(res)
  })
  .listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
