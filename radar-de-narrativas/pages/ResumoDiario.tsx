import { Card, Badge, Button } from '../components/ui/Primitives'
import { Calendar as CalendarIcon, MapPin, Tag, ArrowRight, AlertTriangle, TrendingUp, ThumbsUp } from 'lucide-react'

export const ResumoDiario = () => {
  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  // Capitalize first letter
  const formattedDate = today.charAt(0).toUpperCase() + today.slice(1)

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Resumo Diário</h2>
          <p className="text-slate-400 capitalize">{formattedDate}</p>
        </div>
        <Button variant="outline" className="gap-2 border-slate-700">
          <CalendarIcon className="w-4 h-4" /> Selecionar Data
        </Button>
      </div>

      {/* Main AI Analysis */}
      <Card className="bg-slate-900/80 border-blue-900/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex gap-4">
          <div className="bg-blue-600/20 p-3 rounded-xl h-fit">
            <CalendarIcon className="w-6 h-6 text-blue-400" />
          </div>
          <div className="space-y-4 max-w-4xl">
            <h3 className="text-xl font-bold text-white">Análise Estratégica do Dia</h3>
            
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                <strong className="text-white">Principais Destaques:</strong> Identificamos um aumento significativo de 45% nas narrativas negativas concentradas na Zona Norte, com foco predominante em questões de infraestrutura urbana.
              </p>
              <p>
                <strong className="text-white">Recomendação Imediata:</strong> Priorizar produção de conteúdo responsivo destacando obras realizadas e em andamento na região norte. Sugerimos mobilização de cabos eleitorais para contra-narrativa presencial nos próximos 48 horas.
              </p>
              <p>
                <strong className="text-white">Alerta de Risco:</strong> Tema "Educação" apresenta tendência de crescimento em narrativas de ataque. Monitorar evolução nas próximas 24 horas para possível ação preventiva.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Cities */}
        <Card className="border-slate-800">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-red-500/10 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-white">Cidades em Risco</h3>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Zona Norte', count: 34, risk: 'Alto', color: 'text-red-500' },
              { name: 'Centro', count: 18, risk: 'Medio', color: 'text-amber-500' },
              { name: 'Zona Sul', count: 8, risk: 'Baixo', color: 'text-green-500' },
            ].map((city) => (
              <div key={city.name} className="flex items-center justify-between p-4 rounded-lg bg-slate-950 border border-slate-800/50">
                <div className="flex items-center gap-3">
                  <AlertTriangle className={`w-4 h-4 ${city.color}`} />
                  <span className="text-slate-200 font-medium">{city.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-slate-500">{city.count} narrativas</span>
                  <Badge variant={city.risk === 'Alto' ? 'ataque' : city.risk === 'Medio' ? 'alerta' : 'apoio'}>
                    {city.risk}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Priority Themes */}
        <Card className="border-slate-800">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-blue-500/10 p-2 rounded-lg">
                <Tag className="w-5 h-5 text-blue-500" />
            </div>
            <h3 className="text-lg font-bold text-white">Temas Prioritários</h3>
          </div>

          <div className="space-y-4">
            {[
              { name: 'Infraestrutura', count: 67, status: 'Ataque', icon: TrendingUp },
              { name: 'Saúde', count: 45, status: 'Apoio', icon: ThumbsUp },
              { name: 'Educação', count: 38, status: 'Ataque', icon: TrendingUp },
              { name: 'Segurança', count: 29, status: 'Alerta', icon: AlertTriangle },
              { name: 'Transporte', count: 21, status: 'Neutro', icon: TrendingUp },
            ].map((theme) => (
              <div key={theme.name} className="flex items-center justify-between p-3 border-b border-slate-800 last:border-0">
                <div className="flex items-center gap-3">
                    <theme.icon className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-200 font-medium">{theme.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-500">{theme.count} menções</span>
                  <Badge variant={theme.status.toLowerCase() as any}>
                    {theme.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="flex flex-col items-center justify-center p-6 bg-slate-900 border-slate-800">
                <span className="text-4xl font-bold text-white">247</span>
                <span className="text-sm text-slate-400 mt-2">Total Processado</span>
            </Card>
            <Card className="flex flex-col items-center justify-center p-6 bg-slate-900 border-slate-800">
                <span className="text-4xl font-bold text-red-500">89</span>
                <span className="text-sm text-red-400/80 mt-2">Ataques</span>
            </Card>
            <Card className="flex flex-col items-center justify-center p-6 bg-slate-900 border-slate-800">
                <span className="text-4xl font-bold text-green-500">142</span>
                <span className="text-sm text-green-400/80 mt-2">Apoio</span>
            </Card>
            <Card className="flex flex-col items-center justify-center p-6 bg-slate-900 border-slate-800">
                <span className="text-4xl font-bold text-slate-300">16</span>
                <span className="text-sm text-slate-500 mt-2">Neutro</span>
            </Card>
      </div>
    </div>
  )
}