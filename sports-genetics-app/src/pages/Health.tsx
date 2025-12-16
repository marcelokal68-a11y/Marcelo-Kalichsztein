import { useState } from 'react';
import Layout from '../components/Layout';
import Autocomplete from '../components/Autocomplete';
import { comorbiditiesDatabase, medicationsDatabase } from '../data/healthData';
import { Heart, Pill, Plus, X, AlertCircle, Calendar } from 'lucide-react';
import type { Comorbidity, Medication } from '../types';

export default function Health() {
  const [comorbidities, setComorbidities] = useState<Comorbidity[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showComorbidityForm, setShowComorbidityForm] = useState(false);
  const [showMedicationForm, setShowMedicationForm] = useState(false);
  const [selectedComorbidity, setSelectedComorbidity] = useState('');
  const [comorbidityDetails, setComorbidityDetails] = useState({
    diagnosisDate: '',
    status: 'controlled' as 'controlled' | 'uncontrolled',
  });
  const [medicationDetails, setMedicationDetails] = useState({
    commercialName: '',
    activeIngredient: '',
    dosage: '',
    frequency: '1x',
    timeOfDay: [] as string[],
  });

  const handleAddComorbidity = () => {
    if (selectedComorbidity && comorbidityDetails.diagnosisDate) {
      const newComorbidity: Comorbidity = {
        id: Date.now().toString(),
        name: selectedComorbidity,
        diagnosisDate: comorbidityDetails.diagnosisDate,
        status: comorbidityDetails.status,
      };
      setComorbidities([...comorbidities, newComorbidity]);
      setSelectedComorbidity('');
      setComorbidityDetails({ diagnosisDate: '', status: 'controlled' });
      setShowComorbidityForm(false);
    }
  };

  const handleSelectMedication = (name: string) => {
    const med = medicationsDatabase.find((m) => m.commercial === name || m.active === name);
    if (med) {
      setMedicationDetails({
        ...medicationDetails,
        commercialName: med.commercial,
        activeIngredient: med.active,
      });
    } else {
      setMedicationDetails({
        ...medicationDetails,
        commercialName: name,
        activeIngredient: name,
      });
    }
  };

  const handleAddMedication = () => {
    if (
      medicationDetails.commercialName &&
      medicationDetails.dosage &&
      medicationDetails.timeOfDay.length > 0
    ) {
      const newMedication: Medication = {
        id: Date.now().toString(),
        ...medicationDetails,
      };
      setMedications([...medications, newMedication]);
      setMedicationDetails({
        commercialName: '',
        activeIngredient: '',
        dosage: '',
        frequency: '1x',
        timeOfDay: [],
      });
      setShowMedicationForm(false);
    }
  };

  const removeComorbidity = (id: string) => {
    setComorbidities(comorbidities.filter((c) => c.id !== id));
  };

  const removeMedication = (id: string) => {
    setMedications(medications.filter((m) => m.id !== id));
  };

  const toggleTimeOfDay = (time: string) => {
    if (medicationDetails.timeOfDay.includes(time)) {
      setMedicationDetails({
        ...medicationDetails,
        timeOfDay: medicationDetails.timeOfDay.filter((t) => t !== time),
      });
    } else {
      setMedicationDetails({
        ...medicationDetails,
        timeOfDay: [...medicationDetails.timeOfDay, time],
      });
    }
  };

  const medicationOptions = medicationsDatabase.map((m) => m.commercial);

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Saúde Prévia</h1>
          <p className="text-gray-600 mt-1">
            Gerencie comorbidades e medicamentos para análise de interações
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Comorbidades */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 rounded-lg p-2">
                  <Heart className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Comorbidades</h2>
              </div>
              <button
                onClick={() => setShowComorbidityForm(!showComorbidityForm)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </div>

            {/* Form de Adicionar Comorbidade */}
            {showComorbidityForm && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condição
                  </label>
                  <Autocomplete
                    options={comorbiditiesDatabase}
                    onSelect={setSelectedComorbidity}
                    placeholder="Buscar ou adicionar condição..."
                  />
                  {selectedComorbidity && (
                    <p className="text-sm text-primary mt-2">
                      Selecionado: {selectedComorbidity}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data do Diagnóstico
                  </label>
                  <input
                    type="date"
                    value={comorbidityDetails.diagnosisDate}
                    onChange={(e) =>
                      setComorbidityDetails({ ...comorbidityDetails, diagnosisDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={comorbidityDetails.status}
                    onChange={(e) =>
                      setComorbidityDetails({
                        ...comorbidityDetails,
                        status: e.target.value as 'controlled' | 'uncontrolled',
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                  >
                    <option value="controlled">Controlada</option>
                    <option value="uncontrolled">Não controlada</option>
                  </select>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddComorbidity}
                    className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={() => {
                      setShowComorbidityForm(false);
                      setSelectedComorbidity('');
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {/* Lista de Comorbidades */}
            {comorbidities.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhuma comorbidade registrada</p>
            ) : (
              <div className="space-y-3">
                {comorbidities.map((comorbidity) => (
                  <div
                    key={comorbidity.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{comorbidity.name}</h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(comorbidity.diagnosisDate).toLocaleDateString('pt-BR')}
                        </div>
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            comorbidity.status === 'controlled'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {comorbidity.status === 'controlled' ? 'Controlada' : 'Não controlada'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeComorbidity(comorbidity.id)}
                      className="text-red-600 hover:text-red-700 p-2"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Medicamentos */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 rounded-lg p-2">
                  <Pill className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Medicamentos</h2>
              </div>
              <button
                onClick={() => setShowMedicationForm(!showMedicationForm)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </div>

            {/* Form de Adicionar Medicamento */}
            {showMedicationForm && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medicamento
                  </label>
                  <Autocomplete
                    options={medicationOptions}
                    onSelect={handleSelectMedication}
                    placeholder="Buscar medicamento..."
                  />
                  {medicationDetails.commercialName && (
                    <p className="text-sm text-primary mt-2">
                      {medicationDetails.commercialName}
                      {medicationDetails.activeIngredient &&
                        ` (${medicationDetails.activeIngredient})`}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dosagem
                    </label>
                    <input
                      type="text"
                      value={medicationDetails.dosage}
                      onChange={(e) =>
                        setMedicationDetails({ ...medicationDetails, dosage: e.target.value })
                      }
                      placeholder="Ex: 50mg"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Frequência
                    </label>
                    <select
                      value={medicationDetails.frequency}
                      onChange={(e) =>
                        setMedicationDetails({ ...medicationDetails, frequency: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    >
                      <option value="1x">1x ao dia</option>
                      <option value="2x">2x ao dia</option>
                      <option value="3x">3x ao dia</option>
                      <option value="4x">4x ao dia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Horário de uso
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Manhã', 'Tarde', 'Noite', 'Antes do treino', 'Após o treino'].map(
                      (time) => (
                        <button
                          key={time}
                          onClick={() => toggleTimeOfDay(time)}
                          className={`px-4 py-2 rounded-lg border transition ${
                            medicationDetails.timeOfDay.includes(time)
                              ? 'bg-primary text-white border-primary'
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {time}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddMedication}
                    className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={() => {
                      setShowMedicationForm(false);
                      setMedicationDetails({
                        commercialName: '',
                        activeIngredient: '',
                        dosage: '',
                        frequency: '1x',
                        timeOfDay: [],
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            {/* Lista de Medicamentos */}
            {medications.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhum medicamento registrado</p>
            ) : (
              <div className="space-y-3">
                {medications.map((medication) => {
                  const medInfo = medicationsDatabase.find(
                    (m) => m.commercial === medication.commercialName
                  );
                  const hasInteractions = medInfo && medInfo.interactions.length > 0;

                  return (
                    <div
                      key={medication.id}
                      className="p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {medication.commercialName}
                          </h3>
                          <p className="text-sm text-gray-600">{medication.activeIngredient}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <span className="text-gray-600">
                              {medication.dosage} • {medication.frequency}
                            </span>
                            <span className="text-gray-600">
                              {medication.timeOfDay.join(', ')}
                            </span>
                          </div>
                          {hasInteractions && (
                            <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="text-xs font-semibold text-yellow-800 mb-1">
                                  Interações com exercício:
                                </p>
                                {medInfo.interactions.map((interaction, i) => (
                                  <p key={i} className="text-xs text-yellow-700">
                                    • {interaction}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeMedication(medication.id)}
                          className="text-red-600 hover:text-red-700 p-2"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Alerta geral */}
        {medications.some((m) => {
          const medInfo = medicationsDatabase.find((db) => db.commercial === m.commercialName);
          return medInfo && medInfo.interactions.length > 0;
        }) && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">
                  Atenção às Interações Medicamento-Exercício
                </h3>
                <p className="text-sm text-blue-800">
                  Alguns medicamentos podem afetar sua resposta ao exercício. Revise os alertas
                  específicos acima e consulte seu médico para ajustes no plano de treino se
                  necessário.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
