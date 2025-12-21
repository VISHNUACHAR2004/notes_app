const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('your_mongodb_atlas_url_here')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const NoteSchema = new mongoose.Schema({
  title: String,
  content: String
});
const Note = mongoose.model('Note', NoteSchema);

// CREATE
app.post('/notes', async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.json(note);
});

// READ
app.get('/notes', async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// DELETE
app.delete('/notes/:id', async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted!" });
});

app.listen(5000, () => console.log("Server running on port 5000"));

ss
ss
ss
ss
ss