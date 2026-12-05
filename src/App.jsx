import { useEffect, useState } from 'react';
import './App.css';

function App({ ws }) {
  const [nickname, setNickname] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const receiveMessage = (event) => {
      setMessages((previous) => [...previous, String(event.data)]);
    };

    ws.onmessage = receiveMessage;
    return () => {
      if (ws.onmessage === receiveMessage) ws.onmessage = null;
    };
  }, [ws]);

  const sendMessage = () => {
    if (ws.readyState !== undefined && ws.readyState !== 1) return;
    ws.send(`${nickname}: ${message}`);
    setMessage('');
  };

  return (
    <div className="App">
      <h1>Web Sockets</h1>
      <div>
        <textarea rows="30" cols="60" readOnly aria-label="chat" value={messages.join('\n')} />
      </div>
      <input placeholder="Your nickname" size="11" value={nickname} onChange={(event) => setNickname(event.target.value)} />
      <input placeholder="Type your message" size="40" value={message} onChange={(event) => setMessage(event.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
