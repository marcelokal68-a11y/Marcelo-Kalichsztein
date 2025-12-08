import { useState } from 'react';
import Layout from '../components/Layout';
import { Bell, AlertTriangle, CheckCircle, Info, TrendingDown, Activity, Moon } from 'lucide-react';

interface Alert {
  id: string;
  type: 'overtraining' | 'adaptation_window' | 'recovery' | 'supplement' | 'sleep' | 'medication_interaction';
  severity: 'low' | 'moderate' | 'high';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable: boolean;
  action?: string;
}

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'overtraining',
      severity: 'high',
      title: 'Alerta de Sobretreinamento',
      message:
        'HRV 15% abaixo do baseline e carga A:C em 1.6. Considere reduzir intensidade em 20-30% nos próximos 3 dias.',
      timestamp: new Date().toISOString(),
      read: false,
      actionable: true,
      action: 'Ajustar treino',
    },
    {
      id: '2',
      type: 'adaptation_window',
      severity: 'moderate',
      title: 'Janela de Adaptação Ideal',
      message:
        'HRV normalizada e sono de qualidade nas últimas 72h. Momento ideal para treino de alta intensidade.',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: false,
      actionable: true,
      action: 'Ver treino sugerido',
    },
    {
      id: '3',
      type: 'supplement',
      severity: 'low',
      title: 'Lembrete de Suplementação',
      message:
        'Não se esqueça do colágeno tipo I (15g) 30min antes do treino de força de hoje.',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: true,
      actionable: false,
    },
    {
      id: '4',
      type: 'medication_interaction',
      severity: 'moderate',
      title: 'Interação Medicamento-Exercício',
      message:
        'Seu beta-bloqueador (Atenolol) pode reduzir FC máxima. Ajuste zonas de treino para percepção de esforço.',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      read: true,
      actionable: true,
      action: 'Revisar zonas',
    },
    {
      id: '5',
      type: 'recovery',
      severity: 'low',
      title: 'Recuperação Completa',
      message: 'Todos os marcadores de recuperação estão ótimos. Pronto para nova carga de treino.',
      timestamp: new Date(Date.now() - 259200000).toISOString(),
      read: true,
      actionable: false,
    },
    {
      id: '6',
      type: 'sleep',
      severity: 'moderate',
      title: 'Qualidade de Sono Reduzida',
      message:
        'Sono total de 5.5h nas últimas 2 noites. Seu genótipo PER2 requer 7-8h para recuperação adequada.',
      timestamp: new Date(Date.now() - 345600000).toISOString(),
      read: true,
      actionable: true,
      action: 'Ver dicas de sono',
    },
  ]);

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'overtraining':
        return <TrendingDown className="w-6 h-6" />;
      case 'adaptation_window':
        return <CheckCircle className="w-6 h-6" />;
      case 'recovery':
        return <Activity className="w-6 h-6" />;
      case 'supplement':
        return <Info className="w-6 h-6" />;
      case 'sleep':
        return <Moon className="w-6 h-6" />;
      case 'medication_interaction':
        return <AlertTriangle className="w-6 h-6" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high':
        return {
          bg: 'bg-red-100',
          border: 'border-red-200',
          text: 'text-red-600',
          icon: 'text-red-600',
        };
      case 'moderate':
        return {
          bg: 'bg-yellow-100',
          border: 'border-yellow-200',
          text: 'text-yellow-600',
          icon: 'text-yellow-600',
        };
      case 'low':
        return {
          bg: 'bg-green-100',
          border: 'border-green-200',
          text: 'text-green-600',
          icon: 'text-green-600',
        };
    }
  };

  const markAsRead = (id: string) => {
    setAlerts(alerts.map((alert) => (alert.id === id ? { ...alert, read: true } : alert)));
  };

  const unreadCount = alerts.filter((a) => !a.read).length;

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Alertas e Notificações</h1>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                {unreadCount} novos
              </span>
            )}
          </div>
          <p className="text-gray-600">Sistema inteligente de monitoramento e recomendações</p>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 rounded-lg p-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="font-bold text-gray-900">Alta Prioridade</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {alerts.filter((a) => a.severity === 'high' && !a.read).length}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-yellow-100 rounded-lg p-2">
                <Bell className="w-5 h-5 text-yellow-600" />
              </div>
              <h3 className="font-bold text-gray-900">Moderada</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {alerts.filter((a) => a.severity === 'moderate' && !a.read).length}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 rounded-lg p-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Baixa</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {alerts.filter((a) => a.severity === 'low' && !a.read).length}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 rounded-lg p-2">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-gray-900">Ações Pendentes</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {alerts.filter((a) => a.actionable && !a.read).length}
            </p>
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.map((alert) => {
            const colors = getSeverityColor(alert.severity);
            return (
              <div
                key={alert.id}
                className={`bg-white rounded-xl p-6 border-2 transition ${
                  alert.read ? 'border-gray-200 opacity-60' : `${colors.border}`
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`${colors.bg} rounded-lg p-3 flex-shrink-0`}>
                    <div className={colors.icon}>{getAlertIcon(alert.type)}</div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{alert.title}</h3>
                        <p className="text-sm text-gray-500">
                          {new Date(alert.timestamp).toLocaleString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}
                        >
                          {alert.severity === 'high'
                            ? 'Alta'
                            : alert.severity === 'moderate'
                            ? 'Moderada'
                            : 'Baixa'}
                        </span>
                        {!alert.read && (
                          <span className="w-3 h-3 bg-primary rounded-full"></span>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4">{alert.message}</p>

                    <div className="flex items-center gap-3">
                      {alert.actionable && alert.action && (
                        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-sm font-semibold">
                          {alert.action}
                        </button>
                      )}
                      {!alert.read && (
                        <button
                          onClick={() => markAsRead(alert.id)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-semibold"
                        >
                          Marcar como lido
                        </button>
                      )}
                      {alert.read && (
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          Lido
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Como funcionam os alertas?</h3>
              <p className="text-sm text-blue-800 mb-3">
                Nosso sistema analisa continuamente seus dados de treino, sono, HRV, carga semanal e
                perfil genético para identificar:
              </p>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• Sinais precoces de sobretreinamento</li>
                <li>• Janelas ideais para treinos de alta intensidade</li>
                <li>• Interações entre medicamentos e exercício</li>
                <li>• Lembretes personalizados de suplementação</li>
                <li>• Qualidade de sono inadequada para recuperação</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
