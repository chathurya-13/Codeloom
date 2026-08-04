const Note = require("../models/note");

// Create Note
const createNote = async (req, res) => {
  try {
    const { title, description } = req.body;

    const note = await Note.create({
      title,
      description,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Note Created Successfully",
      note,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Notes
const getNotes = async (req, res) => {
  try {

    const notes = await Note.find({
      user: req.user.id,
    });

    res.status(200).json({
      success: true,
      notes,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Note
const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    note.title = req.body.title || note.title;
    note.description = req.body.description || note.description;

    const updatedNote = await note.save();

    res.status(200).json({
      success: true,
      message: "Note Updated",
      updatedNote,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    if (note.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    await note.deleteOne();

    res.status(200).json({
      success: true,
      message: "Note Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
};