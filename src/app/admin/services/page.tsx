// "use client";

// import { useEffect, useState } from "react";

// import api from "@/app/lib/api";
// import ServiceForm from "@/components/admin/ServiceForm";
// import { Edit, Plus, Trash2 } from "lucide-react";

// export default function ServicesPage() {
//   const [services, setServices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingService, setEditingService] = useState(null);

//   useEffect(() => {
//     fetchServices();
//   }, []);

//   const fetchServices = async () => {
//     try {
//       const response = await api.get("/services");
//       setServices(response.data);
//     } catch (error) {
//       console.error("Failed to fetch services:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure?")) return;
//     try {
//       await api.delete(`/services/${id}`);
//       fetchServices();
//     } catch (error) {
//       console.error("Failed to delete service:", error);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[--color-primary-500]"></div>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className="flex items-center justify-between mb-8">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
//             Services
//           </h1>
//           <p className="text-gray-600 dark:text-gray-400">
//             Manage your services
//           </p>
//         </div>
//         <button
//           onClick={() => setShowForm(true)}
//           className="btn-primary flex items-center gap-2"
//         >
//           <Plus size={20} />
//           Add Service
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {services.map((service: any) => (
//           <div key={service._id} className="card p-6">
//             <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
//               {service.title}
//             </h3>
//             <p className="text-gray-600 dark:text-gray-400 mb-4">
//               {service.description}
//             </p>

//             <ul className="space-y-2 mb-4">
//               {service.features
//                 ?.slice(0, 3)
//                 .map((feature: string, index: number) => (
//                   <li
//                     key={index}
//                     className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2"
//                   >
//                     <span className="w-1.5 h-1.5 bg-[--color-primary-500] rounded-full"></span>
//                     {feature}
//                   </li>
//                 ))}
//             </ul>

//             <div className="flex gap-2">
//               <button
//                 onClick={() => {
//                   setEditingService(service);
//                   setShowForm(true);
//                 }}
//                 className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
//               >
//                 <Edit size={16} />
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(service._id)}
//                 className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
//               >
//                 <Trash2 size={16} />
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {services.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-600 dark:text-gray-400">
//             No services yet. Add your first service!
//           </p>
//         </div>
//       )}

//       {showForm && (
//         <ServiceForm
//           service={editingService}
//           onSuccess={() => {
//             setShowForm(false);
//             setEditingService(null);
//             fetchServices();
//           }}
//           onCancel={() => {
//             setShowForm(false);
//             setEditingService(null);
//           }}
//         />
//       )}
//     </div>
//   );
// }
