// "use client";

// import { contactAPI } from "@/app/lib/api";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Mail, MapPin, Phone } from "lucide-react";
// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// const contactSchema = z.object({
//   name: z.string().min(1, "Name is required"),
//   email: z.string().email("Invalid email address"),
//   subject: z.string().optional(),
//   message: z.string().min(10, "Message must be at least 10 characters"),
//   phone: z.string().optional(),
//   company: z.string().optional(),
// });

// type ContactFormData = z.infer<typeof contactSchema>;

// export default function Contact() {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState<{
//     type: "success" | "error";
//     message: string;
//   } | null>(null);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm<ContactFormData>({
//     resolver: zodResolver(contactSchema),
//   });

//   const onSubmit = async (data: ContactFormData) => {
//     setIsSubmitting(true);
//     setSubmitStatus(null);

//     try {
//       await contactAPI.create(data);
//       setSubmitStatus({
//         type: "success",
//         message: "Thank you! We will get back to you soon.",
//       });
//       reset();
//     } catch (error: any) {
//       setSubmitStatus({
//         type: "error",
//         message: error.response?.data?.message || "Failed to send message",
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section id="contact" className="py-20 bg-gray-50">
//       <div className="container-custom">
//         <h2 className="section-title">Get In Touch</h2>
//         <p className="section-subtitle">
//           Have a project in mind? Let's discuss how we can help
//         </p>

//         <div className="grid md:grid-cols-2 gap-12">
//           {/* Contact Info */}
//           <div>
//             <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
//             <div className="space-y-6">
//               <div className="flex items-start gap-4">
//                 <div className="bg-primary text-white p-3 rounded-lg">
//                   <Mail size={24} />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Email</h4>
//                   <p className="text-gray-600">info@zbportfolio.com</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-4">
//                 <div className="bg-primary text-white p-3 rounded-lg">
//                   <Phone size={24} />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Phone</h4>
//                   <p className="text-gray-600">+1 (555) 123-4567</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-4">
//                 <div className="bg-primary text-white p-3 rounded-lg">
//                   <MapPin size={24} />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold mb-1">Address</h4>
//                   <p className="text-gray-600">
//                     123 Business Street
//                     <br />
//                     City, State 12345
//                     <br />
//                     Country
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="bg-white rounded-lg shadow-lg p-8">
//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//               <div>
//                 <input
//                   {...register("name")}
//                   type="text"
//                   placeholder="Your Name *"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
//                 />
//                 {errors.name && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.name.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <input
//                   {...register("email")}
//                   type="email"
//                   placeholder="Your Email *"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
//                 />
//                 {errors.email && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.email.message}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <input
//                   {...register("phone")}
//                   type="tel"
//                   placeholder="Phone Number"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
//                 />
//               </div>

//               <div>
//                 <input
//                   {...register("company")}
//                   type="text"
//                   placeholder="Company Name"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
//                 />
//               </div>

//               <div>
//                 <input
//                   {...register("subject")}
//                   type="text"
//                   placeholder="Subject"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
//                 />
//               </div>

//               <div>
//                 <textarea
//                   {...register("message")}
//                   rows={4}
//                   placeholder="Your Message *"
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
//                 />
//                 {errors.message && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.message.message}
//                   </p>
//                 )}
//               </div>

//               {submitStatus && (
//                 <div
//                   className={`p-4 rounded-lg ${
//                     submitStatus.type === "success"
//                       ? "bg-green-50 text-green-800"
//                       : "bg-red-50 text-red-800"
//                   }`}
//                 >
//                   {submitStatus.message}
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isSubmitting ? "Sending..." : "Send Message"}
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
