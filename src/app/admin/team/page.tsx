// "use client";
// import api from "@/app/lib/api";
// import TeamForm from "@/components/admin/TeamForm";
// import { Edit, Github, Linkedin, Plus, Trash2, Twitter } from "lucide-react";
// import Image from "next/image";
// import { useEffect, useState } from "react";

// export default function TeamPage() {
//   const [team, setTeam] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editingMember, setEditingMember] = useState(null);

//   useEffect(() => {
//     fetchTeam();
//   }, []);

//   const fetchTeam = async () => {
//     try {
//       const response = await api.get("/team");
//       setTeam(response.data);
//     } catch (error) {
//       console.error("Failed to fetch team:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure?")) return;
//     try {
//       await api.delete(`/team/${id}`);
//       fetchTeam();
//     } catch (error) {
//       console.error("Failed to delete member:", error);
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
//             Team
//           </h1>
//           <p className="text-gray-600 dark:text-gray-400">
//             Manage team members
//           </p>
//         </div>
//         <button
//           onClick={() => setShowForm(true)}
//           className="btn-primary flex items-center gap-2"
//         >
//           <Plus size={20} />
//           Add Member
//         </button>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {team.map((member: any) => (
//           <div key={member._id} className="card p-6 text-center">
//             {member.imageUrl && (
//               <Image
//                 width={199}
//                 height={199}
//                 src={member.imageUrl}
//                 alt={member.name}
//                 className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
//               />
//             )}

//             <h3 className="text-xl font-bold mb-1 text-gray-900 dark:text-gray-100">
//               {member.name}
//             </h3>
//             <p className="text-[--color-primary-500] mb-3">{member.role}</p>
//             <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-3">
//               {member.bio}
//             </p>

//             {member.socialLinks && (
//               <div className="flex justify-center gap-3 mb-4">
//                 {member.socialLinks.linkedin && (
//                   <a
//                     href={member.socialLinks.linkedin}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 dark:text-gray-400 hover:text-[--color-primary-500]"
//                   >
//                     <Linkedin size={20} />
//                   </a>
//                 )}
//                 {member.socialLinks.github && (
//                   <a
//                     href={member.socialLinks.github}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 dark:text-gray-400 hover:text-[--color-primary-500]"
//                   >
//                     <Github size={20} />
//                   </a>
//                 )}
//                 {member.socialLinks.twitter && (
//                   <a
//                     href={member.socialLinks.twitter}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-600 dark:text-gray-400 hover:text-[--color-primary-500]"
//                   >
//                     <Twitter size={20} />
//                   </a>
//                 )}
//               </div>
//             )}

//             <div className="flex gap-2">
//               <button
//                 onClick={() => {
//                   setEditingMember(member);
//                   setShowForm(true);
//                 }}
//                 className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
//               >
//                 <Edit size={16} />
//                 Edit
//               </button>
//               <button
//                 onClick={() => handleDelete(member._id)}
//                 className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
//               >
//                 <Trash2 size={16} />
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {team.length === 0 && (
//         <div className="text-center py-12">
//           <p className="text-gray-600 dark:text-gray-400">
//             No team members yet!
//           </p>
//         </div>
//       )}

//       {showForm && (
//         <TeamForm
//           member={editingMember}
//           onSuccess={() => {
//             setShowForm(false);
//             setEditingMember(null);
//             fetchTeam();
//           }}
//           onCancel={() => {
//             setShowForm(false);
//             setEditingMember(null);
//           }}
//         />
//       )}
//     </div>
//   );
// }
