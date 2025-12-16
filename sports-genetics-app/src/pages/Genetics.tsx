import { useState } from 'react';
import Layout from '../components/Layout';
import { Upload, File, CheckCircle, Loader2, Dna, TrendingUp } from 'lucide-react';
import { generateMockGeneticProfile, categoryNames, categoryColors } from '../data/geneticData';
import { useAuthStore } from '../store/authStore';
import type { GeneticProfile } from '../types';

export default function Genetics() {
  const { user } = useAuthStore();
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [geneticProfile, setGeneticProfile] = useState<GeneticProfile | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      startProcessing(file);
    }
  };

  const startProcessing = async (file: File) => {
    setUploading(true);
    setProgress(0);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setProgress(i);
    }

    setUploading(false);
    setProcessing(true);

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate mock genetic profile
    const profile = generateMockGeneticProfile(user?.id || '1');
    setGeneticProfile(profile);
    setProcessing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 75) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Análise Genética</h1>
          <p className="text-gray-600 mt-1">
            Faça upload do seu teste genético para análise personalizada
          </p>
        </div>

        {!geneticProfile ? (
          <div className="max-w-2xl mx-auto">
            {/* Upload Area */}
            <div className="bg-white rounded-xl p-8 border-2 border-dashed border-gray-300 text-center">
              <div className="mb-6">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  {uploading || processing ? (
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  ) : uploadedFile ? (
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  ) : (
                    <Upload className="w-10 h-10 text-primary" />
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {uploading
                    ? 'Enviando arquivo...'
                    : processing
                    ? 'Processando dados genéticos...'
                    : uploadedFile
                    ? 'Arquivo enviado!'
                    : 'Upload de Teste Genético'}
                </h3>

                <p className="text-gray-600 mb-6">
                  {uploading
                    ? `${progress}% concluído`
                    : processing
                    ? 'Analisando SNPs e gerando perfil...'
                    : 'Formatos aceitos: .txt, .csv, .json, .vcf (23andMe, AncestryDNA, etc.)'}
                </p>

                {uploading && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                )}

                {processing && (
                  <div className="space-y-2 text-left bg-gray-50 p-4 rounded-lg mb-6">
                    <p className="text-sm text-gray-700">✓ Validando formato do arquivo</p>
                    <p className="text-sm text-gray-700">✓ Extraindo SNPs relevantes</p>
                    <p className="text-sm text-gray-700">✓ Analisando genes de performance</p>
                    <p className="text-sm text-gray-700">⏳ Gerando recomendações personalizadas...</p>
                  </div>
                )}

                {!uploading && !processing && (
                  <label className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition cursor-pointer font-semibold">
                    <Upload className="w-5 h-5" />
                    {uploadedFile ? 'Fazer novo upload' : 'Selecionar Arquivo'}
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      accept=".txt,.csv,.json,.vcf"
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {uploadedFile && !processing && !uploading && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <File className="w-5 h-5 text-green-600" />
                  <div className="text-left flex-1">
                    <p className="text-sm font-semibold text-green-900">{uploadedFile.name}</p>
                    <p className="text-xs text-green-700">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-semibold text-blue-900 mb-3">Sobre a Análise</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Analisamos mais de 40 SNPs relacionados à performance esportiva</li>
                <li>• Seus dados são criptografados e mantidos em segurança</li>
                <li>• O processamento leva aproximadamente 2-3 minutos</li>
                <li>• Você receberá análises detalhadas e recomendações personalizadas</li>
              </ul>
            </div>
          </div>
        ) : (
          /* Results */
          <div>
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white mb-8">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Análise Completa!</h2>
              </div>
              <p className="text-white/90">
                Processado em {new Date(geneticProfile.processedAt).toLocaleDateString('pt-BR')} •{' '}
                {geneticProfile.snps.length} SNPs analisados
              </p>
            </div>

            {/* Scores Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {Object.entries(geneticProfile.overallScores).map(([category, score]) => (
                <div key={category} className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">
                      {categoryNames[category as keyof typeof categoryNames]}
                    </h3>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: `${categoryColors[category as keyof typeof categoryColors]}20`,
                      }}
                    >
                      <Dna
                        className="w-6 h-6"
                        style={{ color: categoryColors[category as keyof typeof categoryColors] }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-4xl font-bold ${getScoreColor(score)}`}>
                        {score}
                      </span>
                      <span className="text-gray-500">/100</span>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${getScoreBgColor(score)} h-2 rounded-full transition-all`}
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>

                  <p className="text-xs text-gray-600 mt-3">
                    {score >= 75
                      ? 'Excelente predisposição genética'
                      : score >= 50
                      ? 'Predisposição moderada'
                      : 'Foco em otimização de treino'}
                  </p>
                </div>
              ))}
            </div>

            {/* Top Genes */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-100 rounded-lg p-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Principais Genes Analisados</h3>
              </div>

              <div className="space-y-4">
                {geneticProfile.snps.slice(0, 10).map((snp) => (
                  <div key={snp.rsid} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-gray-900">
                          {snp.gene}
                          <span className="ml-2 text-sm text-gray-500">({snp.rsid})</span>
                        </h4>
                        <span className="inline-block mt-1 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded">
                          Genótipo: {snp.genotype}
                        </span>
                      </div>
                      <span className={`text-2xl font-bold ${getScoreColor(snp.score)}`}>
                        {snp.score}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2">{snp.interpretation}</p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition font-semibold">
                Ver Todos os {geneticProfile.snps.length} SNPs Analisados
              </button>
            </div>

            {/* Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <button className="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition text-left">
                <h4 className="font-bold text-gray-900 mb-2">Ver Recomendações</h4>
                <p className="text-sm text-gray-600">
                  Treino, nutrição e suplementação personalizados
                </p>
              </button>

              <button className="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition text-left">
                <h4 className="font-bold text-gray-900 mb-2">Gerar Plano de Treino</h4>
                <p className="text-sm text-gray-600">Baseado no seu perfil genético</p>
              </button>

              <button className="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-lg transition text-left">
                <h4 className="font-bold text-gray-900 mb-2">Exportar Relatório</h4>
                <p className="text-sm text-gray-600">PDF completo com todas as análises</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
