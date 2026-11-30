import { useEffect, useState } from 'react';

// Every request goes to /api on the same address the page came from.
// nginx (see nginx.conf) forwards /api to the backend.

export default function App() {
  const [books, setBooks] = useState([]);
  const [version, setVersion] = useState(null);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [borrowedBy, setBorrowedBy] = useState('');

  async function load() {
    try {
      const v = await fetch('/api/version');
      if (!v.ok) throw new Error(`GET /api/version returned ${v.status}`);
      setVersion(await v.json());

      const b = await fetch('/api/books');
      if (!b.ok) throw new Error(`GET /api/books returned ${b.status}`);
      setBooks(await b.json());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function addBook(e) {
    e.preventDefault();
    const res = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, borrowed_by: borrowedBy }),
    });
    if (!res.ok) {
      setError(`POST /api/books returned ${res.status}`);
      return;
    }
    setTitle('');
    setAuthor('');
    setBorrowedBy('');
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main>
      <header>
        <h1>Campus Library</h1>
        {version && (
          <p className="version">
            Backend <strong>{version.version}</strong> · served by {version.host}
          </p>
        )}
      </header>

      {error && <p className="error">Cannot reach the backend: {error}</p>}

      <form onSubmit={addBook}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input placeholder="Borrowed by (optional)" value={borrowedBy} onChange={(e) => setBorrowedBy(e.target.value)} />
        <button type="submit">Add book</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Author</th>
            <th>Borrowed by</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.borrowed_by || 'On shelf'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="refresh" onClick={load}>Refresh</button>
    </main>
  );
}
