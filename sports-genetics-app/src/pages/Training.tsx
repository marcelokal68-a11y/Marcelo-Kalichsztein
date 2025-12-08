import Layout from '../components/Layout';
import { Activity, Zap, Calendar, TrendingUp, AlertCircle, Play } from 'lucide-react';

export default function Training() {
  const weekPlan = [
    {
      day: 'Segunda',
      type: 'Força',
      duration: '60min',
      intensity: 'Alta',
      exercises: ['Agachamento', 'Supino', 'Levantamento Terra'],
      color: 'bg-red-500',
    },
    {
      day: 'Terça',
      type: 'Aeróbio Zona 2',
      duration: '45min',
      intensity: 'Moderada',
      exercises: ['Corrida contínua', '60-70% FCmax'],
      color: 'bg-green-500',
    },
    {
      day: 'Quarta',
      type: 'Recuperação Ativa',
      duration: '30min',
      intensity: 'Baixa',
      exercises: ['Caminhada', 'Mobilidade', 'Alongamento'],
      color: 'bg-blue-500',
    },
    {
      day: 'Quinta',
      type: 'HIIT',
      duration: '40min',
      intensity: 'Muito Alta',
      exercises: ['6x 400m', 'Recuperação 2min entre tiros'],
      color: 'bg-orange-500',
    },
    {
      day: 'Sexta',
      type: 'Força + Potência',
      duration: '60min',
      intensity: 'Alta',
      exercises: ['Desenvolvimento', 'Pliometria', 'Core'],
      color: 'bg-purple-500',
    },
    {
      day: 'Sábado',
      type: 'Endurance',
      duration: '90min',
      intensity: 'Moderada',
      exercises: ['Long run', 'Zona 2-3'],
      color: 'bg-green-500',
    },
    {
      day: 'Domingo',
      type: 'Descanso',
      duration: '--',
      intensity: '--',
      exercises: ['Recuperação total'],
      color: 'bg-gray-400',
    },
  ];

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Plano de Treino</h1>
          <p className="text-gray-600 mt-1">Personalizado com base no seu perfil genético</p>
        </div>

        {/* Genetic-Based Recommendations */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6" />
              <h3 className="font-bold text-lg">Seu Perfil</h3>
            </div>
            <p className="text-white/90 text-sm mb-4">
              Baseado na análise do gene ACTN3, você tem alta capacidade para força e potência
            </p>
            <div className="bg-white/20 rounded-lg p-3">
              <p className="text-sm font-semibold">Recomendação:</p>
              <p className="text-xs text-white/90 mt-1">
                3-4x treino de força/semana + 1-2x condicionamento
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="w-6 h-6" />
              <h3 className="font-bold text-lg">Zonas de Treino</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Zona 1 (Recuperação):</span>
                <span className="font-semibold">120-135 bpm</span>
              </div>
              <div className="flex justify-between">
                <span>Zona 2 (Base):</span>
                <span className="font-semibold">135-150 bpm</span>
              </div>
              <div className="flex justify-between">
                <span>Zona 3 (Limiar):</span>
                <span className="font-semibold">150-165 bpm</span>
              </div>
              <div className="flex justify-between">
                <span>Zona 4 (VO₂max):</span>
                <span className="font-semibold">165-180 bpm</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-500 rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-6 h-6" />
              <h3 className="font-bold text-lg">Carga Semanal</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Carga Aguda</span>
                  <span className="font-semibold">850 AU</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div>
                <p className="text-sm">
                  <span className="font-semibold">Ratio A:C:</span> 1.1
                </p>
                <p className="text-xs text-white/90 mt-1">
                  ✓ Zona ideal (0.8-1.3) • Baixo risco de lesão
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Week Plan */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 rounded-lg p-2">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Semana 1 - Acumulação</h2>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition">
              <Play className="w-4 h-4" />
              Iniciar Treino
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {weekPlan.map((day, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{day.day}</h3>
                  <span className={`w-3 h-3 rounded-full ${day.color}`}></span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700">{day.type}</p>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>{day.duration}</span>
                    <span>{day.intensity}</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    {day.exercises.map((exercise, i) => (
                      <p key={i} className="text-xs text-gray-600">
                        • {exercise}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Periodization */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Semana 1-2: Acumulação</h3>
            <p className="text-sm text-gray-600 mb-3">Volume alto, intensidade moderada</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Volume:</span>
                <span className="font-semibold text-gray-900">Alto</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Intensidade:</span>
                <span className="font-semibold text-gray-900">Moderada</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Foco:</span>
                <span className="font-semibold text-gray-900">Base aeróbia</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Semana 3: Intensificação</h3>
            <p className="text-sm text-gray-600 mb-3">Volume moderado, intensidade alta</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Volume:</span>
                <span className="font-semibold text-gray-900">Moderado</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Intensidade:</span>
                <span className="font-semibold text-gray-900">Alta</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Foco:</span>
                <span className="font-semibold text-gray-900">Potência</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Semana 4: Recuperação</h3>
            <p className="text-sm text-gray-600 mb-3">Volume e intensidade baixos</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Volume:</span>
                <span className="font-semibold text-gray-900">Baixo</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Intensidade:</span>
                <span className="font-semibold text-gray-900">Baixa</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Foco:</span>
                <span className="font-semibold text-gray-900">Adaptação</span>
              </div>
            </div>
          </div>
        </div>

        {/* Genetic Optimization Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">
                Otimizações Baseadas no Seu Genoma
              </h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>
                  • <strong>ACTN3 RR:</strong> Priorize treinos de força/potência (70-95% 1RM) com
                  descansos de 2-5min
                </li>
                <li>
                  • <strong>IL6 GG:</strong> Maior resposta inflamatória - adicione 2-3g ômega-3
                  diariamente
                </li>
                <li>
                  • <strong>COL5A1 CT:</strong> Risco moderado de lesões - reforce aquecimento e
                  mobilidade
                </li>
                <li>
                  • <strong>PER2 GG:</strong> Cronotipo matutino - treinos intensos funcionam melhor
                  pela manhã
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
