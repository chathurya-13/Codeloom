import { useState } from "react";
import "./CreateNote.css";

function CreateNote() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const saveNote = () => {
    alert("✅ Note Saved Successfully");
  };

  return (
    <div className="create">

      <div className="create-card">

        <h1>➕ Create Note</h1>

        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <textarea
          rows="8"
          placeholder="Write your note..."
          value={content}
          onChange={(e)=>setContent(e.target.value)}
        />

        <button onClick={saveNote}>
          Save Note
        </button>

      </div>

    </div>
  );
}

export default CreateNote;