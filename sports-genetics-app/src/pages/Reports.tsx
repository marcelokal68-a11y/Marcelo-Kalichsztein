import Layout from '../components/Layout';
import { FileText, Download, Eye, Calendar, Dna, Activity, Utensils, FileBarChart } from 'lucide-react';

export default function Reports() {
  const reports = [
    {
      id: '1',
      type: 'genetic',
      title: 'Relatório Genético Completo',
      description: 'Análise detalhada de todos os SNPs, interpretações e referências científicas',
      date: new Date().toISOString(),
      pages: 28,
      icon: Dna,
      color: 'bg-primary',
      available: true,
    },
    {
      id: '2',
      type: 'training',
      title: 'Plano de Treino Mensal',
      description: 'Periodização completa, exercícios específicos e zonas de intensidade',
      date: new Date().toISOString(),
      pages: 12,
      icon: Activity,
      color: 'bg-secondary',
      available: true,
    },
    {
      id: '3',
      type: 'nutrition',
      title: 'Protocolo Nutricional',
      description: 'Necessidades calóricas, macros, timing e suplementação personalizada',
      date: new Date().toISOString(),
      pages: 15,
      icon: Utensils,
      color: 'bg-orange-500',
      available: false,
    },
    {
      id: '4',
      type: 'comprehensive',
      title: 'Relatório para Profissionais',
      description: 'Genótipos completos, scores, evidências científicas e referências',
      date: new Date().toISOString(),
      pages: 45,
      icon: FileBarChart,
      color: 'bg-purple-600',
      available: true,
    },
  ];

  const handleDownload = (reportId: string) => {
    // Simulação de download
    alert(`Download iniciado para relatório ${reportId}`);
  };

  const handlePreview = (reportId: string) => {
    // Simulação de preview
    alert(`Abrindo preview do relatório ${reportId}`);
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Relatórios e Exportação</h1>
          <p className="text-gray-600 mt-1">
            Gere e exporte relatórios personalizados em PDF
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-primary/10 rounded-lg p-2">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-bold text-gray-900">Total</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{reports.length}</p>
            <p className="text-sm text-gray-600 mt-1">Relatórios disponíveis</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 rounded-lg p-2">
                <Download className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Downloads</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-600 mt-1">Este mês</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 rounded-lg p-2">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900">Último</h3>
            </div>
            <p className="text-sm font-bold text-gray-900 mt-2">Hoje</p>
            <p className="text-sm text-gray-600">Relatório Genético</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 rounded-lg p-2">
                <FileBarChart className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900">Páginas</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {reports.reduce((sum, r) => sum + r.pages, 0)}
            </p>
            <p className="text-sm text-gray-600 mt-1">Total de páginas</p>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <div
                key={report.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
              >
                {/* Header */}
                <div className={`${report.color} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 rounded-lg p-3">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">{report.title}</h3>
                        <p className="text-sm text-white/90">{report.pages} páginas</p>
                      </div>
                    </div>
                    {report.available ? (
                      <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                        Disponível
                      </span>
                    ) : (
                      <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                        Em breve
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-700 mb-4">{report.description}</p>

                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                    <Calendar className="w-4 h-4" />
                    <span>Gerado em {new Date(report.date).toLocaleDateString('pt-BR')}</span>
                  </div>

                  {report.available ? (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleDownload(report.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold"
                      >
                        <Download className="w-5 h-5" />
                        Download PDF
                      </button>
                      <button
                        onClick={() => handlePreview(report.id)}
                        className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      disabled
                      className="w-full px-4 py-3 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed font-semibold"
                    >
                      Indisponível
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Report Generator */}
        <div className="bg-gradient-to-br from-primary to-secondary rounded-xl p-8 text-white">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-3">Gerador de Relatórios Personalizados</h2>
            <p className="text-white/90 mb-6">
              Crie relatórios customizados selecionando apenas as seções que você precisa
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 rounded-lg p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" defaultChecked />
                  <div>
                    <p className="font-semibold">Perfil Genético</p>
                    <p className="text-xs text-white/80">Scores e SNPs analisados</p>
                  </div>
                </label>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" defaultChecked />
                  <div>
                    <p className="font-semibold">Recomendações de Treino</p>
                    <p className="text-xs text-white/80">Personalizado por genótipo</p>
                  </div>
                </label>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <div>
                    <p className="font-semibold">Nutrição</p>
                    <p className="text-xs text-white/80">Macros e suplementação</p>
                  </div>
                </label>
              </div>

              <div className="bg-white/10 rounded-lg p-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <div>
                    <p className="font-semibold">Prevenção de Lesões</p>
                    <p className="text-xs text-white/80">Riscos e estratégias</p>
                  </div>
                </label>
              </div>
            </div>

            <button className="flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition font-semibold">
              <FileText className="w-5 h-5" />
              Gerar Relatório Personalizado
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-semibold text-blue-900 mb-3">Sobre os Relatórios</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Todos os relatórios são gerados em formato PDF de alta qualidade</li>
            <li>
              • Os dados incluem referências científicas e estudos peer-reviewed quando aplicável
            </li>
            <li>• Relatórios podem ser compartilhados com profissionais de saúde e treinadores</li>
            <li>• Atualizações automáticas quando novos dados genéticos são processados</li>
            <li>• Histórico completo de todos os relatórios gerados disponível por 12 meses</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
