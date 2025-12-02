'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

import { X } from 'lucide-react'
import api from '@/app/lib/api'

const blogSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(50, 'Content must be at least 50 characters'),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters'),
  imageUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  category: z.string().min(1, 'Category is required'),
  tags: z.string().optional(),
  published: z.boolean().optional(),
})

type BlogFormData = z.infer<typeof blogSchema>

interface BlogFormProps {
  blog?: any
  onSuccess: () => void
  onCancel: () => void
}

export default function BlogForm({ blog, onSuccess, onCancel }: BlogFormProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<BlogFormData>({
    resolver: zodResolver(blogSchema),
    defaultValues: blog ? {
      ...blog,
      tags: blog.tags?.join(', ') || '',
    } : {
      published: false,
    },
  })

  const onSubmit = async (data: BlogFormData) => {
    setLoading(true)
    setError('')

    try {
      const formattedData = {
        ...data,
        tags: data.tags ? data.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      }

      if (blog) {
        await api.put(`/blogs/${blog._id}`, formattedData)
      } else {
        await api.post('/blogs', formattedData)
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
          <h2 className="text-2xl font-bold">{blog ? 'Edit Blog' : 'Add New Blog'}</h2>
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
            <input {...register('title')} className="input-field" placeholder="Blog title" />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Excerpt *</label>
            <textarea {...register('excerpt')} rows={2} className="textarea-field" placeholder="Short description" />
            {errors.excerpt && <p className="text-red-500 text-sm mt-1">{errors.excerpt.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Content *</label>
            <textarea {...register('content')} rows={8} className="textarea-field" placeholder="Full content" />
            {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <input {...register('category')} className="input-field" placeholder="Technology, Design, etc." />
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
            <input {...register('tags')} className="input-field" placeholder="react, nodejs, web" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Image URL</label>
            <input {...register('imageUrl')} className="input-field" placeholder="https://example.com/image.jpg" />
            {errors.imageUrl && <p className="text-red-500 text-sm mt-1">{errors.imageUrl.message}</p>}
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" {...register('published')} id="published" className="w-4 h-4" />
            <label htmlFor="published" className="text-sm font-medium">Published</label>
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Saving...' : blog ? 'Update Blog' : 'Create Blog'}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
