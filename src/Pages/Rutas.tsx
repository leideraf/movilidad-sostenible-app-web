import { useState } from 'react';
import type { TransporteSostenible } from '../services/transporteSostenibleService';
import TablaTransporteSostenible from '../components/TransporteSostenible/TablaTransporteSostenible';
import TransporteSostenibleFilter from '../components/TransporteSostenible/TransporteSostenibleFilter';
import FormTransporteSostenible from '../components/TransporteSostenible/FormTransporteSostenible';

export default function Rutas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [transporteToEdit, setTransporteToEdit] = useState<TransporteSostenible | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleAddNew = () => {
    setTransporteToEdit(null);
    setShowForm(true);
  };

  const handleEdit = (transporte: TransporteSostenible) => {
    setTransporteToEdit(transporte);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setTransporteToEdit(null);
  };

  const handleFormSuccess = () => {
    setRefreshKey(prev => prev + 1);
    handleCloseForm();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Transportes Sostenibles</h1>
        <p className="text-gray-600 mt-2">
          Administra los transportes sostenibles disponibles en el sistema
        </p>
      </div>

      <TransporteSostenibleFilter 
        onSearch={handleSearch} 
        onAddNew={handleAddNew} 
      />

      {showForm && (
        <FormTransporteSostenible
          transporteToEdit={transporteToEdit}
          onSuccess={handleFormSuccess}
          onCancel={handleCloseForm}
        />
      )}

      <TablaTransporteSostenible 
        searchTerm={searchTerm} 
        onEdit={handleEdit} 
        refreshKey={refreshKey} 
      />
    </div>
  );
}