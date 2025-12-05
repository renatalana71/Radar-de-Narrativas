import { useState } from 'react'
import { Card, Badge, Button } from '../components/ui/Primitives'
import { 
  TrendingUp, 
  AlertTriangle, 
  ThumbsUp, 
  BarChart2, 
  Calendar, 
  MapPin, 
  Filter, 
  Mic,
  Image as ImageIcon,
  FileText
} from 'lucide-react'
import { Narrativa } from '../lib/supabase'

// Mock data to simulate backend response when Supabase is empty or connection fails
const MOCK_NARRATIVAS: Partial<Narrativa>[] = [
  {
    id: '1',
    tipo_arquivo: 'audio',
    conteudo_texto: '"Tão falando que o candidato não cumpriu a promessa da creche..."',
    sentimento: 'ataque',
    tema: 'Educação',
    cidade: 'Zona Norte',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    transcricao_ia: 'Áudio de Cabo Eleitoral'
  },
  {
    id: '2',
    tipo_arquivo: 'audio',
    conteudo_texto: '"O pessoal tá elogiando muito a nova UPA que inaugurou..."',
    sentimento: 'apoio',
    tema: 'Saúde',
    cidade: 'Centro',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    transcricao_ia: 'Áudio de Cabo Eleitoral'
  },
  {
    id: '3',
    tipo_arquivo: 'text',
    conteudo_texto: '"Moradores reclamam de buracos na rua principal..."',
    sentimento: 'alerta',
    tema: 'Infraestrutura',
    cidade: 'Zona Sul',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    transcricao_ia: 'Texto de Campo'
  },
  {
    id: '4',
    tipo_arquivo: 'image',
    conteudo_texto: '"Registro de evento comunitário sem conotação política"',
    sentimento: 'neutro',
    tema: 'Geral',
    cidade: 'Zona Leste',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
    transcricao_ia: 'Imagem de Campo'
  }
]

export const Dashboard = () => {
  const [filter, setFilter] = useState<'all' | 'ataque' | 'apoio' | 'alerta' | 'neutro'>('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredNarrativas = MOCK_NARRATIVAS.filter(n => filter === 'all' || n.sentimento === filter)

  const formatTime = (iso: string) => {
    const date = new Date(iso)
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60))
    return `há cerca de ${hours} horas`
  }

  const getNarrativeStyle = (sentiment?: string, type?: string) => {
    // Prioritize sentiment for colors
    if (sentiment === 'ataque') return { iconColor: 'text-red-400', bg: 'bg-red-500/10' }
    if (sentiment === 'apoio') return { iconColor: 'text-green-400', bg: 'bg-green-500/10' }
    if (sentiment === 'alerta') return { iconColor: 'text-amber-400', bg: 'bg-amber-500/10' }
    if (sentiment === 'neutro') return { iconColor: 'text-slate-400', bg: 'bg-slate-500/10' }
    
    // Fallback based on type if sentiment is missing (although mock data has it)
    if (type === 'image') return { iconColor: 'text-blue-400', bg: 'bg-blue-500/10' }
    if (type === 'audio') return { iconColor: 'text-rose-400', bg: 'bg-rose-500/10' }
    return { iconColor: 'text-amber-400', bg: 'bg-amber-500/10' }
  }

  const getIcon = (type: string, className: string) => {
    if (type === 'audio') return <Mic className={`w-5 h-5 ${className}`} />
    if (type === 'image') return <ImageIcon className={`w-5 h-5 ${className}`} />
    return <FileText className={`w-5 h-5 ${className}`} />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <p className="text-slate-400">Visão geral das narrativas eleitorais</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-600">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Total Narrativas</p>
              <h3 className="text-3xl font-bold text-white mt-1">247</h3>
              <p className="text-xs text-blue-400 mt-1">+12% vs ontem</p>
            </div>
            <TrendingUp className="text-blue-500 w-5 h-5" />
          </div>
        </Card>

        <Card className="border-l-4 border-l-red-500 bg-red-950/10">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Ataques</p>
              <h3 className="text-3xl font-bold text-white mt-1">89</h3>
              <p className="text-xs text-red-400 mt-1 font-medium">Alta criticidade</p>
            </div>
            <AlertTriangle className="text-red-500 w-5 h-5" />
          </div>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Apoio</p>
              <h3 className="text-3xl font-bold text-white mt-1">142</h3>
              <p className="text-xs text-green-400 mt-1">Tendência positiva</p>
            </div>
            <ThumbsUp className="text-green-500 w-5 h-5" />
          </div>
        </Card>

        <Card className="border-l-4 border-l-slate-500">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 uppercase font-semibold">Neutro</p>
              <h3 className="text-3xl font-bold text-white mt-1">16</h3>
              <p className="text-xs text-slate-500 mt-1">Sem polarização</p>
            </div>
            <BarChart2 className="text-slate-500 w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Strategic Summary */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800/50 border-blue-900/30">
        <div className="flex items-start gap-4">
          <div className="bg-blue-600/20 p-2 rounded-lg mt-1">
            <Calendar className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Resumo Estratégico - Hoje</h3>
            <p className="text-slate-300 mt-2 text-sm leading-relaxed">
              Identificamos aumento de 45% em narrativas negativas nos bairros da Zona Norte, principalmente relacionadas a infraestrutura. 
              Recomenda-se ação imediata com conteúdo de resposta focado em obras realizadas na região.
            </p>
            <div className="flex gap-2 mt-4">
              <span className="text-xs font-medium bg-red-500/20 text-red-300 px-2 py-1 rounded border border-red-500/20">3 Cidades em Risco</span>
              <span className="text-xs font-medium bg-blue-500/20 text-blue-300 px-2 py-1 rounded border border-blue-500/20">5 Temas Prioritários</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Feed de Narrativas</h3>
            <div className="flex gap-2">
                <Button 
                    variant={showFilters ? 'primary' : 'outline'} 
                    className={`gap-2 h-8 text-xs ${!showFilters && 'border-slate-700'}`}
                    onClick={() => setShowFilters(!showFilters)}
                >
                    <Filter className="w-3 h-3" /> Filtros
                </Button>
            </div>
        </div>

        {showFilters && (
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {(['all', 'ataque', 'apoio', 'alerta', 'neutro'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors ${
                            filter === f 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                    >
                        {f === 'all' ? 'Todos' : f}
                    </button>
                ))}
            </div>
        )}

        <div className="space-y-3">
            {filteredNarrativas.map((item) => {
                const style = getNarrativeStyle(item.sentimento, item.tipo_arquivo)
                return (
                    <Card key={item.id} className="p-4 hover:bg-slate-800/50 transition-colors">
                        <div className="flex gap-4">
                            <div className={`p-3 rounded-full h-fit flex-shrink-0 ${style.bg}`}>
                                {getIcon(item.tipo_arquivo || 'text', style.iconColor)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="text-sm font-semibold text-white truncate">{item.transcricao_ia}</h4>
                                    <span className="text-xs text-slate-500 whitespace-nowrap">{formatTime(item.created_at || '')}</span>
                                </div>
                                <p className="text-sm text-slate-400 mb-3 line-clamp-2 italic">
                                    {item.conteudo_texto}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <Badge variant={item.sentimento || 'neutro'}>
                                        {item.sentimento?.charAt(0).toUpperCase() + item.sentimento!.slice(1)}
                                    </Badge>
                                    <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 flex items-center gap-1">
                                        {item.tema}
                                    </span>
                                    <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 flex items-center gap-1">
                                        <MapPin className="w-3 h-3" /> {item.cidade}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Card>
                )
            })}
        </div>
      </div>
    </div>
  )
}