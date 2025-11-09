"use client";
import { useEffect, useState } from "react";
import { obtenerPreguntas, obtenerTiposTransporte } from "../../services/plantilla";

interface Pregunta {
  id: number;
  pregunta: string;
}

interface TipoTransporte {
  id: number;
  tipo_transporte: string;
  emision_co2: number;
  velocidad_promedio: number;
}

export default function PlantillaFormulario() {
  const [transportes, setTransportes] = useState<TipoTransporte[]>([]);
  const [preguntasDisponibles, setPreguntasDisponibles] = useState<Pregunta[]>([]);
  const [preguntasSeleccionadas, setPreguntasSeleccionadas] = useState<
    { id: number; pregunta: string; valor: string }[]
  >([]);

  // 🔹 Pregunta principal editable (la del tipo de transporte)
  const [preguntaPrincipal, setPreguntaPrincipal] = useState<Pregunta | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token") || "";
    cargarDatos(token);
  }, []);

  const cargarDatos = async (token: string) => {
    try {
      const [preguntasRes, transportesRes] = await Promise.all([
        obtenerPreguntas(token),
        obtenerTiposTransporte(token),
      ]);

      const preguntasData = preguntasRes.data || preguntasRes;
      const transportesData = transportesRes.data || transportesRes;

      setPreguntasDisponibles(preguntasData);
      setTransportes(transportesData);

      // ✅ Seleccionamos la primera pregunta por defecto
      if (preguntasData.length > 0) {
        setPreguntaPrincipal(preguntasData[0]);
        setPreguntasDisponibles(preguntasData.slice(1));
      }
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  };

  // ➕ Agregar nueva pregunta
  const agregarPregunta = () => {
    if (preguntasDisponibles.length === 0) return;
    const siguiente = preguntasDisponibles[0];
    const nueva = { id: siguiente.id, pregunta: siguiente.pregunta, valor: "" };
    setPreguntasSeleccionadas([...preguntasSeleccionadas, nueva]);
    setPreguntasDisponibles(preguntasDisponibles.filter((p) => p.id !== siguiente.id));
  };

  // ❌ Eliminar pregunta
  const eliminarPregunta = (id: number) => {
    const pregunta = preguntasSeleccionadas.find((p) => p.id === id);
    if (pregunta) {
      setPreguntasDisponibles([...preguntasDisponibles, { id: pregunta.id, pregunta: pregunta.pregunta }]);
      setPreguntasSeleccionadas(preguntasSeleccionadas.filter((p) => p.id !== id));
    }
  };

  // 🔄 Cambiar pregunta seleccionada
  const cambiarPregunta = (index: number, nuevaId: number) => {
    const nueva = preguntasDisponibles.find((p) => p.id === nuevaId);
    if (!nueva) return;

    const actualizadas = [...preguntasSeleccionadas];
    const anterior = actualizadas[index];

    // Devolver la anterior al listado
    setPreguntasDisponibles((prev) => [...prev, { id: anterior.id, pregunta: anterior.pregunta }]);

    // Reemplazar por la nueva
    actualizadas[index] = { id: nueva.id, pregunta: nueva.pregunta, valor: "" };
    setPreguntasSeleccionadas(actualizadas);

    // Quitar la nueva del listado
    setPreguntasDisponibles((prev) => prev.filter((p) => p.id !== nuevaId));
  };

  // ✏️ Cambiar valor numérico de respuesta
  const cambiarValor = (index: number, valor: string) => {
    const actualizadas = [...preguntasSeleccionadas];
    actualizadas[index].valor = valor;
    setPreguntasSeleccionadas(actualizadas);
  };

  // 🔁 Cambiar la pregunta principal
  const cambiarPreguntaPrincipal = (nuevaId: number) => {
    const nueva = preguntasDisponibles.find((p) => p.id === nuevaId);
    if (!nueva) return;

    // Devolver la actual (si existe)
    if (preguntaPrincipal) {
      setPreguntasDisponibles((prev) => [...prev, { id: preguntaPrincipal.id, pregunta: preguntaPrincipal.pregunta }]);
    }

    setPreguntaPrincipal(nueva);
    setPreguntasDisponibles((prev) => prev.filter((p) => p.id !== nuevaId));
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-emerald-100">
      <h2 className="text-2xl font-bold text-emerald-700 mb-4">
        🧩 Plantilla Formulario CO₂
      </h2>

      {/* Pregunta principal */}
      {preguntaPrincipal && (
        <div className="mb-6 border border-emerald-300 rounded-lg p-4 bg-emerald-50">
          <label className="font-semibold text-emerald-900">
            1️⃣ Selecciona la pregunta principal:
          </label>
          <select
            value={preguntaPrincipal.id}
            onChange={(e) => cambiarPreguntaPrincipal(Number(e.target.value))}
            className="w-full border rounded-md p-2 mt-1"
          >
            <option value={preguntaPrincipal.id}>{preguntaPrincipal.pregunta}</option>
            {preguntasDisponibles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.pregunta}
              </option>
            ))}
          </select>

          {/* Respuesta fija: tipo de transporte */}
          <div className="mt-4">
            <label className="text-sm font-medium text-emerald-800">
              Respuesta (Tipo de transporte):
            </label>
            <select className="border rounded-lg p-2 w-full mt-1">
              {transportes.map((t) => (
                <option key={t.id} value={t.tipo_transporte}>
                  {t.tipo_transporte} (CO₂: {t.emision_co2 ?? "N/A"} kg/km)
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Preguntas dinámicas */}
      <div className="space-y-4">
        {preguntasSeleccionadas.map((preg, index) => (
          <div
            key={preg.id}
            className="border border-emerald-300 rounded-lg p-4 bg-emerald-50"
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex-1">
                <label className="font-medium text-emerald-900">
                  {index + 2}. Selecciona la pregunta:
                </label>
                <select
                  value={preg.id}
                  onChange={(e) => cambiarPregunta(index, Number(e.target.value))}
                  className="w-full border rounded-md p-2 mt-1"
                >
                  <option value={preg.id}>{preg.pregunta}</option>
                  {preguntasDisponibles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.pregunta}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => eliminarPregunta(preg.id)}
                className="ml-3 text-red-600 hover:text-red-800 text-sm font-semibold"
              >
                ✖ Quitar
              </button>
            </div>

            <input
              type="number"
              step="0.1"
              value={preg.valor}
              onChange={(e) => cambiarValor(index, e.target.value)}
              placeholder="Respuesta numérica (ej: 2.5)"
              className="w-full border rounded-md p-2 mt-2"
            />
          </div>
        ))}
      </div>

      {/* Botones */}
      <div className="flex justify-between mt-6">
        <button
          onClick={agregarPregunta}
          disabled={preguntasDisponibles.length === 0}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
        >
          ➕ Agregar pregunta
        </button>

        <button
          onClick={() =>
            console.log("Plantilla final:", { principal: preguntaPrincipal, preguntas: preguntasSeleccionadas })
          }
          className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
        >
          💾 Guardar plantilla
        </button>
      </div>
    </div>
  );
}



