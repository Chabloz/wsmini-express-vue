import express from 'express';
import { createServer } from 'node:http'
import {WSServerRoomManager } from 'wsmini';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World express!');
});
const server = createServer(app)

const wsServer = new WSServerRoomManager();

wsServer.addRpc('hello', () => 'Hello World wsmini!');

wsServer.start({server, path: '/ws'});

server.listen(port, '127.0.0.1', () => {
  console.log(`Server listening on port ${port}`);
})