import React, { createContext, useContext, useState } from 'react';
import { toast } from "react-toastify";

const AuthContext = createContext();
export const useAuth = ()=> useContext(AuthContext);

export function AuthProvider({children}){
  const [user,setUser]=useState(()=>{
    try{ return JSON.parse(localStorage.getItem('user')); }catch{ return null; }
  });

  const login = (email, password)=>{
    const role = (email==='admin@admin.com' || email==='admin@example.com') ? 'admin' : 'user';
    const fake = { id: Date.now(), name: email.split('@')[0], email, role };
    localStorage.setItem('user', JSON.stringify(fake));
    setUser(fake);

    toast.success(`Bienvenido ${fake.name} 👋`);
    return fake;
  };

  const logout = ()=>{
    localStorage.removeItem('user');
    setUser(null);
    toast.info("Sesión cerrada");
  };

  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
}
