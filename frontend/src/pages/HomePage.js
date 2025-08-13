// frontend/src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ItemCard from '../components/ItemCard';
import './HomePage.css';

function HomePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await api.get('/items');
        setItems(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching items:', err);
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const filteredItems = filter === 'all' 
    ? items 
    : items.filter(item => item.category === filter);

  if (loading) return <div className="loading">Carregando...</div>;

  return (
    <div className="home-page">
      <div className="filters">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Todas categorias</option>
          <option value="Documentos">Documentos</option>
          <option value="Eletrônicos">Eletrônicos</option>
          <option value="Chaves">Chaves</option>
          <option value="Roupas">Roupas</option>
          <option value="Acessórios">Acessórios</option>
          <option value="Outros">Outros</option>
        </select>
      </div>

      <div className="items-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <ItemCard key={item._id} item={item} />
          ))
        ) : (
          <p>Nenhum item encontrado.</p>
        )}
      </div>

      <Link to="/add-item" className="add-item-button">
        Reportar Item Perdido
      </Link>
    </div>
  );
}

export default HomePage;