# Web Sockets

Chat client in React and a small WebSocket server. Implement both. The page layout is already in place.

## Setup

Install the client and the server separately. Each has its own `package.json`.

```bash
npm install
npm run dev
```

The page is at http://localhost:5173.

```bash
cd server
npm install
```

## Tests

Client tests, from the project root:

```bash
npm test
```

Server tests, from `server`:

```bash
cd server
npm test
```

Root `npm test` does not run the server tests. The server uses Node's `ws` package, and the client test runner is a browser environment, where that package has no server. Run the two commands above.

`npm run lint` checks the client project.

## Task 1. Client

`src/main.jsx` creates the socket and passes it to `App` as `ws`:

```js
const ws = new WebSocket('ws://localhost:8082');
```

In `src/App.jsx`, after the user clicks **Send**, send one string:

```text
nickname: message
```

There is a colon and one space between the nickname and the message. Show every message that arrives from the server in the chat area, each message on its own line.

Leave these values as they are. The tests look them up:

- prop name: `ws`
- placeholders: `Your nickname`, `Type your message`
- chat label: `chat`
- button text: `Send`

The client tests pass a fake socket into `App`. They do not open `main.jsx`, so the page still needs the real `WebSocket` above to talk to your server.

## Task 2. Server

Implement `server/index.js`.

- Listen on port **8082**.
- Keep the connected clients on the server's `clients` set.
- Send each incoming message to every connected client, including the sender.

The tests load this file with `require`. Stay on CommonJS, and name the server instance `wss`:

```js
module.exports = wss;
```

Start it from the `server` directory with `node index.js`, then open the React app. The socket URL is `ws://localhost:8082`.
