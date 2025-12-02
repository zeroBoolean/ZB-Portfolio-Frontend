'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

import { X } from 'lucide-react'
import api from '@/app/lib/api'

const serviceSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  icon: z.string().min(1, 'Icon name is required'),
  features: z.string().min(1, 'Features are required'),
})

type ServiceFormData = z.infer<typeof serviceSchema>

interface ServiceFormProps {
  service?: any
  onSuccess: () => void
  onCancel: () => void
}

export default function ServiceForm({ service, onSuccess, onCancel }: ServiceFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: service ? {
      ...service,
      features: service.features?.join(', ') || '',
    } : undefined,
  })

  const onSubmit = async (data: ServiceFormData) => {
    setLoading(true)
    setError('')

    try {
      const formattedData = {
        ...data,
        features: data.features.split(',').map(f => f.trim()).filter(Boolean),
      }

      if (service) {
        await api.put(`/services/${service._id}`, formattedData)
      } else {
        await api.post('/services', formattedData)
      }

      onSuccess()
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-[--color-dark-card] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-[--color-dark-border]">
          <h2 className="text-2xl font-bold">{service ? 'Edit Service' : 'Add New Service'}</h2>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input {...register('title')} className="input-field" placeholder="Service title" />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea {...register('description')} rows={4} className="textarea-field" placeholder="Service description" />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Icon * (Lucide icon name)</label>
            <input {...register('icon')} className="input-field" placeholder="Code, Palette, Smartphone" />
            {errors.icon && <p className="text-red-500 text-sm mt-1">{errors.icon.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Features * (comma-separated)</label>
            <input {...register('features')} className="input-field" placeholder="Feature 1, Feature 2, Feature 3" />
            {errors.features && <p className="text-red-500 text-sm mt-1">{errors.features.message}</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Saving...' : service ? 'Update Service' : 'Create Service'}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
