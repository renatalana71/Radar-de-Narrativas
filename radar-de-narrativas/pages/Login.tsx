import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Button, Input, Card } from '../components/ui/Primitives'
import { BarChart3, AlertCircle } from 'lucide-react'
import { Toaster, toast } from 'sonner'

export const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const onSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (error) throw error
      navigate('/dashboard')
    } catch (error: any) {
      toast.error('Erro ao fazer login: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <Toaster theme="dark" position="top-center" />
      <div className="mb-8 text-center">
        <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
          <BarChart3 className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Radar de Narrativas</h1>
        <p className="text-slate-400">Plataforma de Inteligência Eleitoral</p>
      </div>

      <Card className="w-full max-w-md bg-slate-900 border-slate-800">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email</label>
            <Input 
              {...register('email', { required: true })}
              type="email" 
              placeholder="seu@email.com"
            />
            {errors.email && <span className="text-xs text-red-400">Campo obrigatório</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Senha</label>
            <Input 
              {...register('password', { required: true })}
              type="password" 
              placeholder="••••••••"
            />
            {errors.password && <span className="text-xs text-red-400">Campo obrigatório</span>}
          </div>

          <Button type="submit" fullWidth disabled={isLoading}>
            {isLoading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-500">Não tem uma conta? </span>
          <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-medium">
            Cadastre-se
          </Link>
        </div>
      </Card>
      
      <div className="mt-8 p-4 bg-slate-900/50 border border-slate-800 rounded-lg max-w-md flex gap-3 text-sm text-slate-400">
        <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
        <p>Ambiente de demonstração. Se a autenticação falhar (sem chaves configuradas), o app pode não funcionar corretamente.</p>
      </div>
    </div>
  )
}

export const Signup = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
  
    const onSubmit = async (data: any) => {
      if (data.password !== data.confirmPassword) {
        toast.error('As senhas não coincidem')
        return
      }
      
      setIsLoading(true)
      try {
        const { error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
        })
  
        if (error) throw error
        toast.success('Conta criada! Verifique seu email ou faça login.')
        setTimeout(() => navigate('/login'), 2000)
      } catch (error: any) {
        toast.error('Erro ao criar conta: ' + error.message)
      } finally {
        setIsLoading(false)
      }
    }
  
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <Toaster theme="dark" position="top-center" />
        <div className="mb-8 text-center">
        <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/20">
          <BarChart3 className="w-7 h-7 text-white" />
        </div>
          <h1 className="text-2xl font-bold text-white mb-2">Criar Conta</h1>
          <p className="text-slate-400">Comece a monitorar narrativas eleitorais</p>
        </div>
  
        <Card className="w-full max-w-md bg-slate-900 border-slate-800">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email</label>
              <Input 
                {...register('email', { required: true })}
                type="email" 
                placeholder="seu@email.com"
              />
            </div>
  
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Senha</label>
              <Input 
                {...register('password', { required: true })}
                type="password" 
                placeholder="••••••••"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Confirmar Senha</label>
              <Input 
                {...register('confirmPassword', { required: true })}
                type="password" 
                placeholder="••••••••"
              />
            </div>
  
            <Button type="submit" fullWidth disabled={isLoading} className="mt-2">
              {isLoading ? 'Criando...' : 'Criar Conta'}
            </Button>
          </form>
  
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-500">Já tem uma conta? </span>
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
              Faça login
            </Link>
          </div>
        </Card>
      </div>
    )
  }