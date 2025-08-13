// backend/models/Item.js
const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['Documentos', 'Eletrônicos', 'Chaves', 'Roupas', 'Acessórios', 'Outros']
  },
  location: {
    type: String,
    required: true,
    enum: ['Bloco A', 'Bloco B', 'Biblioteca', 'Cantina', 'Auditório', 'Estacionamento', 'Outro']
  },
  dateFound: { type: Date, required: true, default: Date.now },
  image: { type: String },
  foundBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['lost', 'claimed', 'returned'], default: 'lost' },
  contactEmail: { type: String },
  contactPhone: { type: String }
});

module.exports = mongoose.model('Item', ItemSchema);