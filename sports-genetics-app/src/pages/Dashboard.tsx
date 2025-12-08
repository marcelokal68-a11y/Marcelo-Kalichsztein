import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import {
  Upload,
  TrendingUp,
  Heart,
  Activity,
  AlertTriangle,
  FileText,
  Zap,
  Shield,
} from 'lucide-react';

export default function Dashboard() {
  // Mock data - seria substituído por dados reais
  const hasGeneticData = false;
  const recentAlerts = 3;

  return (
    <Layout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Bem-vindo à sua central de genética esportiva</p>
        </div>

        {/* Upload Genético Banner */}
        {!hasGeneticData && (
          <div className="mb-8 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Complete seu perfil genético</h2>
                <p className="text-white/90 mb-4">
                  Faça upload do seu teste genético para receber análises personalizadas
                </p>
                <Link
                  to="/genetics"
                  className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  <Upload className="w-5 h-5" />
                  Fazer Upload
                </Link>
              </div>
              <div className="hidden md:block">
                <Upload className="w-32 h-32 text-white/20" />
              </div>
            </div>
          </div>
        )}

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Perfil Genético */}
          <Link to="/genetics" className="group">
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-primary/10 rounded-lg p-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                {hasGeneticData && (
                  <span className="text-sm font-semibold text-green-600">Completo</span>
                )}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Perfil Genético</h3>
              <p className="text-sm text-gray-600">
                {hasGeneticData ? 'Ver análise completa' : 'Aguardando upload'}
              </p>
            </div>
          </Link>

          {/* Saúde */}
          <Link to="/health" className="group">
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-100 rounded-lg p-3">
                  <Heart className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Saúde Prévia</h3>
              <p className="text-sm text-gray-600">Comorbidades e medicamentos</p>
            </div>
          </Link>

          {/* Treinamento */}
          <Link to="/training" className="group">
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-secondary/10 rounded-lg p-3">
                  <Activity className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Plano de Treino</h3>
              <p className="text-sm text-gray-600">Personalizado geneticamente</p>
            </div>
          </Link>

          {/* Alertas */}
          <Link to="/alerts" className="group">
            <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-alert/10 rounded-lg p-3">
                  <AlertTriangle className="w-6 h-6 text-alert" />
                </div>
                {recentAlerts > 0 && (
                  <span className="bg-alert text-white text-xs font-bold px-2 py-1 rounded-full">
                    {recentAlerts}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Alertas</h3>
              <p className="text-sm text-gray-600">
                {recentAlerts > 0 ? `${recentAlerts} novos alertas` : 'Nenhum alerta'}
              </p>
            </div>
          </Link>
        </div>

        {/* Análises Rápidas */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Características Genéticas */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 rounded-lg p-2">
                <Zap className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900">Perfil de Performance</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Força/Potência</span>
                  <span className="font-semibold text-gray-900">--</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Resistência</span>
                  <span className="font-semibold text-gray-900">--</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Recuperação</span>
                  <span className="font-semibold text-gray-900">--</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Faça upload do seu teste genético para ver seus scores
            </p>
          </div>

          {/* Risco de Lesões */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-100 rounded-lg p-2">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900">Risco de Lesões</h3>
            </div>
            <div className="text-center py-8">
              <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-3xl font-bold text-gray-400">--</span>
              </div>
              <p className="text-sm text-gray-600">Aguardando dados genéticos</p>
            </div>
          </div>

          {/* Ações Rápidas */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 rounded-lg p-2">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900">Ações Rápidas</h3>
            </div>
            <div className="space-y-3">
              <Link
                to="/genetics"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
              >
                <p className="font-semibold text-sm text-gray-900">Upload Genético</p>
                <p className="text-xs text-gray-600">Comece sua análise</p>
              </Link>
              <Link
                to="/profile"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
              >
                <p className="font-semibold text-sm text-gray-900">Completar Perfil</p>
                <p className="text-xs text-gray-600">Dados antropométricos</p>
              </Link>
              <Link
                to="/health"
                className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
              >
                <p className="font-semibold text-sm text-gray-900">Adicionar Medicamentos</p>
                <p className="text-xs text-gray-600">Identificar interações</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
