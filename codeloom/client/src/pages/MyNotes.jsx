import "./MyNotes.css";

function MyNotes() {
  return (
    <div className="notes">

      <h1>📝 My Notes</h1>

      <p className="subtitle">
        Save all your important programming notes here.
      </p>

      <div className="notes-container">

        <div className="note-card">
          <h2>🐍 Python</h2>

          <p>
            Variables, Loops, Functions, Lists,
            Dictionaries and OOP Concepts.
          </p>

          <button>View Note</button>
        </div>

        <div className="note-card">
          <h2>💾 SQL</h2>

          <p>
            SELECT, INSERT, UPDATE, DELETE,
            JOINS and Aggregate Functions.
          </p>

          <button>View Note</button>
        </div>

        <div className="note-card">
          <h2>⚛ React</h2>

          <p>
            Components, Props, State,
            Hooks and Routing.
          </p>

          <button>View Note</button>
        </div>

      </div>

    </div>
  );
}

export default MyNotes;