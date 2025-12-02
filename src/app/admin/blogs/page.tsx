// 'use client'

// import { useEffect, useState } from 'react'
// import { Plus, Edit, Trash2, Eye } from 'lucide-react'

// import Image from 'next/image'

// import BlogForm from '@/components/admin/BlogForm'
// import { apiClient } from '@/app/lib/api.js'


// export default function BlogsPage() {
//   const [blogs, setBlogs] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [showForm, setShowForm] = useState(false)
//   const [editingBlog, setEditingBlog] = useState(null)

//   useEffect(() => {
//     fetchBlogs()
//   }, [])

//   const fetchBlogs = async () => {
//     try {
//       const response = await apiClient.get('/blogs')
//       setBlogs(response.data)
//     } catch (error) {
//       console.error('Failed to fetch blogs:', error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleDelete = async (id: string) => {
//     if (!confirm('Are you sure you want to delete this blog?')) return
//     try {
//       await api.delete(`/blogs/${id}`)
//       fetchBlogs()
//     } catch (error) {
//       console.error('Failed to delete blog:', error)
//     }
//   }

//   const handleEdit = (blog: any) => {
//     setEditingBlog(blog)
//     setShowForm(true)
//   }

//   const handleFormSuccess = () => {
//     setShowForm(false)
//     setEditingBlog(null)
//     fetchBlogs()
//   }

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[--color-primary-500]"></div>
//       </div>
//     )
//   }

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Blogs</h1>
//           <p className="text-gray-600 dark:text-gray-400">Manage your blog posts</p>
//         </div>
//         <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
//           <Plus size={20} />
//           Add Blog
//         </button>
//       </div>

//       <div className="space-y-4">
//         {blogs.map((blog: any) => (
//           <div key={blog._id} className="card p-6">
//             <div className="flex gap-6">
//               {blog.imageUrl && (
//                 <Image src={blog.imageUrl} alt={blog.title} className="w-48 h-32 object-cover rounded-lg" />
//               )}
              
//               <div className="flex-1">
//                 <div className="flex items-start justify-between mb-2">
//                   <div>
//                     <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
//                       {blog.title}
//                     </h3>
//                     <p className="text-sm text-gray-500 dark:text-gray-400">
//                       {blog.category} • {new Date(blog.createdAt).toLocaleDateString()}
//                     </p>
//                   </div>
//                   <span className={`px-3 py-1 rounded-full text-sm ${
//                     blog.published 
//                       ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
//                       : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
//                   }`}>
//                     {blog.published ? 'Published' : 'Draft'}
//                   </span>
//                 </div>

//                 <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
//                   {blog.excerpt}
//                 </p>

//                 <div className="flex gap-2">
//                   <button onClick={() => handleEdit(blog)} className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
//                     <Edit size={16} />
//                     Edit
//                   </button>
//                   <button onClick={() => handleDelete(blog._id)} className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
//                     <Trash2 size={16} />
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {blogs.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-600 dark:text-gray-400">No blogs yet. Create your first blog post!</p>
//         </div>
//       )}

//       {showForm && (
//         <BlogForm
//           blog={editingBlog}
//           onSuccess={handleFormSuccess}
//           onCancel={() => {
//             setShowForm(false)
//             setEditingBlog(null)
//           }}
//         />
//       )}
//     </div>
//   )
// }