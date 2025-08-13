// backend/routes/items.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Item = require('../models/Item');

// Listar todos os itens perdidos
router.get('/', async (req, res) => {
  try {
    const items = await Item.find({ status: 'lost' }).populate('foundBy', 'name');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Criar novo item perdido (requer autenticação)
router.post('/', auth, async (req, res) => {
  const item = new Item({
    ...req.body,
    foundBy: req.user.id
  });

  try {
    const newItem = await item.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Marcar item como encontrado (requer autenticação)
router.patch('/:id/claim', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item não encontrado' });

    item.claimedBy = req.user.id;
    item.status = 'claimed';
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;