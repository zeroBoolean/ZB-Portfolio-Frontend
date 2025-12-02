// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { Admin } from "../types/index.js";
// import { authAPI } from "../lib/api.js";

// export const useAuth = () => {
//   const [admin, setAdmin] = useState<Admin | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const router = useRouter();

//   useEffect(() => {
//     // Check if user is already logged in
//     const token = localStorage.getItem("token");
//     const savedAdmin = localStorage.getItem("admin");

//     if (token && savedAdmin) {
//       try {
//         setAdmin(JSON.parse(savedAdmin));
//       } catch (error) {
//         console.error("Failed to parse admin data:", error);
//         logout();
//       }
//     }
//     setIsLoading(false);
//   }, []);

//   const login = async (email: string, password: string) => {
//     try {
//       const response = await authAPI.login(email, password);
//       const { token, admin } = response.data.data;

//       localStorage.setItem("token", token);
//       localStorage.setItem("admin", JSON.stringify(admin));
//       setAdmin(admin);

//       return { success: true };
//     } catch (error: any) {
//       return {
//         success: false,
//         error: error.response?.data?.message || "Login failed",
//       };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("admin");
//     setAdmin(null);
//     router.push("/admin/login");
//   };

//   return {
//     admin,
//     isLoading,
//     isAuthenticated: !!admin,
//     login,
//     logout,
//   };
// };
