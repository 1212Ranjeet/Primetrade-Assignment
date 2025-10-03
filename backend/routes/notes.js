const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const auth = require('../middleware/auth');

// Create note
router.post('/', auth, async (req, res) => {
  const { title, content } = req.body;
  try {
    const note = new Note({ title, content, owner: req.user.id });
    await note.save();
    res.json(note);
  } catch (err) { res.status(500).send('Server error'); }
});

// Read (list) with search & filter query ?q=... & sort=createdAt
router.get('/', auth, async (req, res) => {
  try {
    const q = req.query.q ? { title: { $regex: req.query.q, $options: 'i' } } : {};
    const notes = await Note.find({ owner: req.user.id, ...q }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) { res.status(500).send('Server error'); }
});

// Get one
router.get('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.owner.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    res.json(note);
  } catch (err) { res.status(500).send('Server error'); }
});

// Update
router.put('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.owner.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });

    note.title = req.body.title ?? note.title;
    note.content = req.body.content ?? note.content;
    await note.save();
    res.json(note);
  } catch (err) { res.status(500).send('Server error'); }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note || note.owner.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });

    await note.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).send('Server error'); }
});

module.exports = router;
