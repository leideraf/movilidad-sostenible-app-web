import { useState } from "react";
import TablaCO2 from "../components/Co2/TablaCo2";
import CO2Filter from "../components/Co2/Co2Filter";
import FormCO2 from "../components/Co2/FormCo2";
import TablaFormularioCO2 from "../components/Co2/TablaFormularioCo2";
import FormFormularioCO2 from "../components/Co2/FormularioCo2";
import PlantillaFormulario from "../components/Co2/PlantillaFormulario"; // ✅ nuevo componente

interface TipoTransporte {
  id: number;
  tipo_transporte: string;
  tipo_combustible: string;
  emision_kg_co2_km: number;
  velocidad_promedio: number;
  activo: number;
  creado_en: string;
  actualizado_en: string;
}

interface PreguntaCO2 {
  id: number;
  pregunta: string;
  categoria: string;
  creado_en: string;
  actualizado_en: string;
}

export default function CO2() {
  const [activeTab, setActiveTab] = useState<"tipos" | "preguntas" | "plantilla">("tipos");

  // Estado para Tipos de Transporte
  const [searchTermTipos, setSearchTermTipos] = useState("");
  const [showFormTipos, setShowFormTipos] = useState(false);
  const [tipoToEdit, setTipoToEdit] = useState<TipoTransporte | null>(null);
  const [refreshKeyTipos, setRefreshKeyTipos] = useState(0);

  // Estado para Preguntas
  const [searchTermPreguntas, setSearchTermPreguntas] = useState("");
  const [showFormPreguntas, setShowFormPreguntas] = useState(false);
  const [preguntaToEdit, setPreguntaToEdit] = useState<PreguntaCO2 | null>(null);
  const [refreshKeyPreguntas, setRefreshKeyPreguntas] = useState(0);

  // Handlers para Tipos de Transporte
  const handleSearchTipos = (term: string) => setSearchTermTipos(term);

  const handleAddNewTipo = () => {
    setTipoToEdit(null);
    setShowFormTipos(true);
  };

  const handleEditTipo = (tipo: TipoTransporte) => {
    setTipoToEdit(tipo);
    setShowFormTipos(true);
  };

  const handleCloseFormTipos = () => {
    setShowFormTipos(false);
    setTipoToEdit(null);
  };

  const handleFormSuccessTipos = () => {
    setRefreshKeyTipos((prev) => prev + 1);
    handleCloseFormTipos();
  };

  // Handlers para Preguntas
  const handleSearchPreguntas = (term: string) => setSearchTermPreguntas(term);

  const handleAddNewPregunta = () => {
    setPreguntaToEdit(null);
    setShowFormPreguntas(true);
  };

  const handleEditPregunta = (pregunta: PreguntaCO2) => {
    setPreguntaToEdit(pregunta);
    setShowFormPreguntas(true);
  };

  const handleCloseFormPreguntas = () => {
    setShowFormPreguntas(false);
    setPreguntaToEdit(null);
  };

  const handleFormSuccessPreguntas = () => {
    setRefreshKeyPreguntas((prev) => prev + 1);
    handleCloseFormPreguntas();
  };

  return (
    <div className="space-y-6">
      {/* Título principal */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestión de CO₂</h1>
        <p className="text-gray-600 mt-2">
          Administra los tipos de transporte, las preguntas del formulario y la plantilla
          de cuestionario
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-300">
        <button
          onClick={() => setActiveTab("tipos")}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === "tipos"
              ? "text-green-600 border-b-2 border-green-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          🚗 Tipos de Transporte
        </button>

        <button
          onClick={() => setActiveTab("preguntas")}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === "preguntas"
              ? "text-green-600 border-b-2 border-green-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          ❓ Preguntas del Formulario
        </button>

        <button
          onClick={() => setActiveTab("plantilla")}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === "plantilla"
              ? "text-green-600 border-b-2 border-green-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          🧩 Plantilla Formulario
        </button>
      </div>

      {/* TAB: TIPOS DE TRANSPORTE */}
      {activeTab === "tipos" && (
        <div className="space-y-6">
          <CO2Filter onSearch={handleSearchTipos} onAddNew={handleAddNewTipo} />

          {showFormTipos && (
            <FormCO2
              tipoToEdit={tipoToEdit}
              onSuccess={handleFormSuccessTipos}
              onCancel={handleCloseFormTipos}
            />
          )}

          <TablaCO2
            searchTerm={searchTermTipos}
            onEdit={handleEditTipo}
            refreshKey={refreshKeyTipos}
          />
        </div>
      )}

      {/* TAB: PREGUNTAS DEL FORMULARIO */}
      {activeTab === "preguntas" && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Gestionar Preguntas
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Crea y edita las preguntas del formulario de CO₂
                </p>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Busca por pregunta o categoría..."
                    value={searchTermPreguntas}
                    onChange={(e) => handleSearchPreguntas(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                  />
                  {searchTermPreguntas && (
                    <button
                      onClick={() => handleSearchPreguntas("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      title="Limpiar búsqueda"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleSearchPreguntas(searchTermPreguntas)}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  🔍 Buscar
                </button>

                <button
                  onClick={handleAddNewPregunta}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  ➕ Nuevo
                </button>
              </div>
            </div>
          </div>

          {showFormPreguntas && (
            <FormFormularioCO2
              preguntaToEdit={preguntaToEdit}
              onSuccess={handleFormSuccessPreguntas}
              onCancel={handleCloseFormPreguntas}
            />
          )}

          <TablaFormularioCO2
            searchTerm={searchTermPreguntas}
            onEdit={handleEditPregunta}
            refreshKey={refreshKeyPreguntas}
          />
        </div>
      )}

      {/* TAB: PLANTILLA FORMULARIO */}
      {activeTab === "plantilla" && (
        <div className="space-y-6">
          <PlantillaFormulario />
        </div>
      )}
    </div>
  );
}
