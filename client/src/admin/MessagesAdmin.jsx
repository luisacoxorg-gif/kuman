import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/api.js';

export default function MessagesAdmin() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setMessages(await api.getMessages());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const remove = async (id) => {
    try {
      await api.deleteMessage(id);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h3>Messages ({messages.length})</h3>
      {error && <p className="status status--err">{error}</p>}
      <div className="list">
        {messages.length === 0 && <p className="muted">No messages yet.</p>}
        {messages.map((m) => (
          <div key={m._id} className="card row">
            <div>
              <strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a>
              <p className="msg">{m.message}</p>
              <p className="muted">{new Date(m.createdAt).toLocaleString()}</p>
            </div>
            <button className="btn btn--danger" onClick={() => remove(m._id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
