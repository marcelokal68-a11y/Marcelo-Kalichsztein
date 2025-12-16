import { useState } from 'react';
import Layout from '../components/Layout';
import { useAuthStore } from '../store/authStore';
import { User, Save, Camera, TrendingUp, Calendar } from 'lucide-react';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    weight: 75,
    height: 175,
    bodyFat: 15,
    muscleMass: 35,
  });

  const bmi = (formData.weight / ((formData.height / 100) ** 2)).toFixed(1);

  const handleSave = () => {
    // Aqui salvaria os dados
    setEditing(false);
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Abaixo do peso', color: 'text-blue-600' };
    if (bmi < 25) return { label: 'Peso normal', color: 'text-green-600' };
    if (bmi < 30) return { label: 'Sobrepeso', color: 'text-yellow-600' };
    return { label: 'Obesidade', color: 'text-red-600' };
  };

  const bmiCategory = getBMICategory(parseFloat(bmi));

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Perfil do Atleta</h1>
          <p className="text-gray-600 mt-1">Gerencie suas informações pessoais e antropométricas</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Informações Pessoais */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              {/* Foto de Perfil */}
              <div className="text-center mb-6">
                <div className="w-32 h-32 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4 relative">
                  <User className="w-16 h-16 text-primary" />
                  <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600 text-sm">{user?.email}</p>
              </div>

              {/* Informações Básicas */}
              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">
                    Data de Nascimento
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <p className="text-gray-900">
                      {user?.dateOfBirth
                        ? new Date(user.dateOfBirth).toLocaleDateString('pt-BR')
                        : '--'}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">Sexo</label>
                  <p className="text-gray-900 mt-1">
                    {user?.sex === 'male' ? 'Masculino' : 'Feminino'}
                  </p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">Esporte</label>
                  <p className="text-gray-900 mt-1">{user?.sport}</p>
                </div>

                <div>
                  <label className="text-xs text-gray-500 uppercase font-semibold">Nível</label>
                  <p className="text-gray-900 mt-1 capitalize">{user?.level}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Dados Antropométricos */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Dados Antropométricos</h3>
                <button
                  onClick={() => (editing ? handleSave() : setEditing(true))}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
                >
                  <Save className="w-4 h-4" />
                  {editing ? 'Salvar' : 'Editar'}
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Peso */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Peso (kg)
                  </label>
                  {editing ? (
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) =>
                        setFormData({ ...formData, weight: parseFloat(e.target.value) })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  ) : (
                    <div className="text-3xl font-bold text-gray-900">{formData.weight} kg</div>
                  )}
                </div>

                {/* Altura */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Altura (cm)
                  </label>
                  {editing ? (
                    <input
                      type="number"
                      value={formData.height}
                      onChange={(e) =>
                        setFormData({ ...formData, height: parseFloat(e.target.value) })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  ) : (
                    <div className="text-3xl font-bold text-gray-900">{formData.height} cm</div>
                  )}
                </div>

                {/* IMC */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IMC (Índice de Massa Corporal)
                  </label>
                  <div className="text-3xl font-bold text-gray-900">{bmi}</div>
                  <p className={`text-sm font-semibold mt-1 ${bmiCategory.color}`}>
                    {bmiCategory.label}
                  </p>
                </div>

                {/* Percentual de Gordura */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gordura Corporal (%)
                  </label>
                  {editing ? (
                    <input
                      type="number"
                      value={formData.bodyFat}
                      onChange={(e) =>
                        setFormData({ ...formData, bodyFat: parseFloat(e.target.value) })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  ) : (
                    <div className="text-3xl font-bold text-gray-900">{formData.bodyFat}%</div>
                  )}
                </div>

                {/* Massa Muscular */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Massa Muscular (kg)
                  </label>
                  {editing ? (
                    <input
                      type="number"
                      value={formData.muscleMass}
                      onChange={(e) =>
                        setFormData({ ...formData, muscleMass: parseFloat(e.target.value) })
                      }
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    />
                  ) : (
                    <div className="text-3xl font-bold text-gray-900">{formData.muscleMass} kg</div>
                  )}
                </div>
              </div>
            </div>

            {/* Objetivos */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-secondary/10 rounded-lg p-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Objetivos</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="goal1"
                    className="w-5 h-5 text-primary rounded"
                    defaultChecked
                  />
                  <label htmlFor="goal1" className="text-gray-900">
                    Aumentar massa muscular
                  </label>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="goal2"
                    className="w-5 h-5 text-primary rounded"
                    defaultChecked
                  />
                  <label htmlFor="goal2" className="text-gray-900">
                    Melhorar resistência aeróbia
                  </label>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input type="checkbox" id="goal3" className="w-5 h-5 text-primary rounded" />
                  <label htmlFor="goal3" className="text-gray-900">
                    Reduzir percentual de gordura
                  </label>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <input type="checkbox" id="goal4" className="w-5 h-5 text-primary rounded" />
                  <label htmlFor="goal4" className="text-gray-900">
                    Aumentar força máxima
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
