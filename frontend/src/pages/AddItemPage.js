// frontend/src/pages/AddItemPage.js
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import api from '../services/api';
import './AddItemPage.css';

function AddItemPage() {
  const history = useHistory();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Documentos',
    location: 'Bloco A',
    dateFound: new Date().toISOString().split('T')[0],
    image: null,
    contactEmail: '',
    contactPhone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setFormData(prev => ({ ...prev, image: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = new FormData();
    for (const key in formData) {
      if (formData[key] !== null) {
        data.append(key, formData[key]);
      }
    }

    try {
      await api.post('/items', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      history.push('/');
    } catch (err) {
      console.error('Error adding item:', err);
    }
  };

  return (
    <div className="add-item-page">
      <h2>Reportar Item Perdido</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Título*</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Descrição*</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Categoria*</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="Documentos">Documentos</option>
            <option value="Eletrônicos">Eletrônicos</option>
            <option value="Chaves">Chaves</option>
            <option value="Roupas">Roupas</option>
            <option value="Acessórios">Acessórios</option>
            <option value="Outros">Outros</option>
          </select>
        </div>

        <div className="form-group">
          <label>Local Aproximado*</label>
          <select name="location" value={formData.location} onChange={handleChange}>
            <option value="Bloco A">Bloco A</option>
            <option value="Bloco B">Bloco B</option>
            <option value="Biblioteca">Biblioteca</option>
            <option value="Cantina">Cantina</option>
            <option value="Auditório">Auditório</option>
            <option value="Estacionamento">Estacionamento</option>
            <option value="Outro">Outro</option>
          </select>
        </div>

        <div className="form-group">
          <label>Data*</label>
          <input 
            type="date" 
            name="dateFound" 
            value={formData.dateFound} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Foto (opcional)</label>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleImageChange} 
          />
        </div>

        <div className="form-group">
          <label>E-mail para contato*</label>
          <input 
            type="email" 
            name="contactEmail" 
            value={formData.contactEmail} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Telefone/WhatsApp*</label>
          <input 
            type="tel" 
            name="contactPhone" 
            value={formData.contactPhone} 
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit" className="submit-button">Enviar</button>
      </form>
    </div>
  );
}

export default AddItemPage;