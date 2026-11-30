-- Runs once, when PostgreSQL starts with an empty data folder.

CREATE TABLE books (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  author      TEXT NOT NULL,
  borrowed_by TEXT
);

INSERT INTO books (title, author, borrowed_by) VALUES
  ('Wings of Fire', 'A. P. J. Abdul Kalam', 'Ananya R'),
  ('The Guide', 'R. K. Narayan', NULL),
  ('Malgudi Days', 'R. K. Narayan', 'Kiran S'),
  ('Operating System Concepts', 'Silberschatz, Galvin, Gagne', NULL),
  ('Computer Networks', 'Andrew S. Tanenbaum', 'Meera P');
