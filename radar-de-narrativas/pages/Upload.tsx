import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import { Card, Button, Input, Textarea } from '../components/ui/Primitives'
import { UploadCloud, FileAudio, FileImage, FileText, CheckCircle2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Toaster, toast } from 'sonner'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export const UploadPage = () => {
    const { user } = useAuth()
    const { register, handleSubmit, reset, formState: { errors } } = useForm()
    const [dragActive, setDragActive] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleDrag = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true)
        } else if (e.type === "dragleave") {
            setDragActive(false)
        }
    }

    const handleDrop = (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0])
        }
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0])
        }
    }

    const onSubmit = async (data: any) => {
        setUploading(true)
        try {
            // NOTE: This logic simulates the upload. 
            // In a real app with Supabase Storage, we would upload the file to a bucket, 
            // get the public URL, and then insert the record into the 'narrativas' table.
            
            // Simulating API latency
            await new Promise(resolve => setTimeout(resolve, 2000))

            // Check if N8N webhook is present (for backend automation)
            const env = (import.meta as any).env || {}
            const webhookUrl = env.VITE_N8N_WEBHOOK_URL
            
            if (webhookUrl) {
                // Trigger automation
                console.log('Triggering N8N webhook:', webhookUrl)
            }

            toast.success('Narrativa enviada com sucesso! O processamento por IA iniciará em breve.')
            reset()
            setFile(null)

        } catch (error) {
            toast.error('Erro ao enviar narrativa')
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto">
            <Toaster theme="dark" position="top-right" />
            <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-white">Enviar Nova Narrativa</h2>
                <p className="text-slate-400">Áudio, imagem ou texto de campo para análise</p>
            </div>

            <Card className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Drag and Drop Zone */}
                    <div 
                        className={`relative border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-colors cursor-pointer
                            ${dragActive 
                                ? 'border-blue-500 bg-blue-500/10' 
                                : 'border-slate-700 bg-slate-900/50 hover:bg-slate-800'
                            }
                        `}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current?.click()}
                    >
                        <input 
                            ref={inputRef}
                            type="file" 
                            className="hidden" 
                            accept="audio/*,image/*,.txt"
                            onChange={handleChange}
                        />

                        {file ? (
                            <div className="flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
                                <div className="bg-green-500/20 p-4 rounded-full mb-3">
                                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                                </div>
                                <p className="text-white font-medium">{file.name}</p>
                                <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    className="mt-2 text-red-400 hover:text-red-300 hover:bg-red-950/30"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        setFile(null)
                                    }}
                                >
                                    Remover
                                </Button>
                            </div>
                        ) : (
                            <>
                                <div className="bg-slate-800 p-4 rounded-full mb-4">
                                    <UploadCloud className="w-8 h-8 text-blue-500" />
                                </div>
                                <h3 className="text-lg font-medium text-white mb-1">Arraste arquivos aqui</h3>
                                <p className="text-slate-400 text-sm mb-4">ou clique para selecionar</p>
                                <div className="flex gap-4 text-xs text-slate-500 uppercase font-semibold">
                                    <span className="flex items-center gap-1"><FileAudio className="w-3 h-3" /> MP3, WAV</span>
                                    <span className="flex items-center gap-1"><FileImage className="w-3 h-3" /> PNG, JPG</span>
                                    <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> Texto</span>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Cidade de Origem</label>
                            <Input 
                                {...register('cidade', { required: true })}
                                placeholder="Ex: São Paulo - Zona Norte"
                            />
                            {errors.cidade && <span className="text-xs text-red-400">Obrigatório</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Observações (Opcional)</label>
                            <Textarea 
                                {...register('observacoes')}
                                placeholder="Contexto adicional sobre esta narrativa..."
                            />
                        </div>
                    </div>

                    <Button 
                        type="submit" 
                        fullWidth 
                        disabled={uploading} 
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 h-12 text-base shadow-lg shadow-blue-900/20"
                    >
                        {uploading ? (
                            <span className="flex items-center gap-2">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                Processando...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <span className="text-lg">✨</span> Processar com IA
                            </span>
                        )}
                    </Button>
                </form>
            </Card>
        </div>
    )
}