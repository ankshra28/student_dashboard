// "use client";

// import { useEffect, useState } from "react";
// import { supabase } from "@/lib/supabase";

// export default function Settings() {
//   const [user, setUser] = useState(null);
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     getProfile();
//   }, []);

//   async function getProfile() {
//     const {
//       data: { user },
//     } = await supabase.auth.getUser();

//     if (!user) return;

//     setUser(user);
//     setEmail(user.email);

//     const { data } = await supabase
//       .from("profiles")
//       .select("*")
//       .eq("id", user.id)
//       .single();

//     if (data) {
//       setFullName(data.full_name || "");
//     }

//     setLoading(false);
//   }

//   async function updateProfile() {
//     try {
//       await supabase.from("profiles").upsert({
//         id: user.id,
//         full_name: fullName,
//         email,
//       });

//       alert("Profile Updated Successfully");
//     } catch (error) {
//       console.error(error);
//     }
//   }

//   async function changePassword() {
//     if (!newPassword) return;

//     const { error } = await supabase.auth.updateUser({
//       password: newPassword,
//     });

//     if (error) {
//       alert(error.message);
//     } else {
//       alert("Password Updated");
//       setNewPassword("");
//     }
//   }

//   async function logout() {
//     await supabase.auth.signOut();
//     window.location.href = "/login";
//   }

//   if (loading) {
//     return (
//       <div className="p-10 text-white">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-black text-white p-8">
//       <h1 className="text-4xl font-bold mb-8">
//         Settings
//       </h1>

//       {/* Profile Card */}
//       <div className="bg-zinc-900 p-6 rounded-2xl mb-6">
//         <h2 className="text-2xl font-semibold mb-4">
//           Profile Information
//         </h2>

//         <div className="space-y-4">
//           <input
//             value={fullName}
//             onChange={(e) => setFullName(e.target.value)}
//             placeholder="Full Name"
//             className="w-full p-3 rounded-lg bg-zinc-800"
//           />

//           <input
//             value={email}
//             disabled
//             className="w-full p-3 rounded-lg bg-zinc-800 opacity-70"
//           />

//           <button
//             onClick={updateProfile}
//             className="bg-purple-600 px-6 py-3 rounded-lg"
//           >
//             Save Changes
//           </button>
//         </div>
//       </div>

//       {/* Password Card */}
//       <div className="bg-zinc-900 p-6 rounded-2xl mb-6">
//         <h2 className="text-2xl font-semibold mb-4">
//           Change Password
//         </h2>

//         <input
//           type="password"
//           value={newPassword}
//           onChange={(e) => setNewPassword(e.target.value)}
//           placeholder="New Password"
//           className="w-full p-3 rounded-lg bg-zinc-800 mb-4"
//         />

//         <button
//           onClick={changePassword}
//           className="bg-blue-600 px-6 py-3 rounded-lg"
//         >
//           Update Password
//         </button>
//       </div>

//       {/* Account Card */}
//       <div className="bg-zinc-900 p-6 rounded-2xl">
//         <h2 className="text-2xl font-semibold mb-4">
//           Account
//         </h2>

//         <button
//           onClick={logout}
//           className="bg-red-600 px-6 py-3 rounded-lg"
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { Bell, Moon, User, Lock } from "lucide-react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">Settings</h1>

      {/* Profile */}
      <div className="bg-zinc-900 rounded-2xl p-6 mb-6 border border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <User />
          <h2 className="text-xl font-semibold">Profile Information</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="bg-zinc-800 p-3 rounded-lg outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-zinc-800 p-3 rounded-lg outline-none"
          />
        </div>

        <button className="mt-4 bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700">
          Save Changes
        </button>
      </div>

      {/* Password */}
      <div className="bg-zinc-900 rounded-2xl p-6 mb-6 border border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <Lock />
          <h2 className="text-xl font-semibold">Change Password</h2>
        </div>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Current Password"
            className="w-full bg-zinc-800 p-3 rounded-lg outline-none"
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full bg-zinc-800 p-3 rounded-lg outline-none"
          />
        </div>

        <button className="mt-4 bg-purple-600 px-6 py-2 rounded-lg hover:bg-purple-700">
          Update Password
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-zinc-900 rounded-2xl p-6 border border-white/10">
        <h2 className="text-xl font-semibold mb-6">Preferences</h2>

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <Moon />
            <span>Dark Mode</span>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="w-5 h-5"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell />
            <span>Notifications</span>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="w-5 h-5"
          />
        </div>
      </div>
    </div>
  );
}