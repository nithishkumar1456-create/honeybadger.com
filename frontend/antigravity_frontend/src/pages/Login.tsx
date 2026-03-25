import React, { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { Lock, Mail } from 'lucide-react';
import * as THREE from 'three';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormInput = z.infer<typeof loginSchema>;

function FloatingBoxes() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      groupRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 30 }).map((_, i) => (
        <Box
          key={i}
          position={[
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
          ]}
          scale={Math.random() * 0.8 + 0.2}
        >
          <meshStandardMaterial color={new THREE.Color().setHSL(Math.random() * 0.1 + 0.35, 0.8, 0.5)} wireframe />
        </Box>
      ))}
    </group>
  );
}

export const Login = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormInput) => {
    setAuth('mock-jwt-token', {
      id: '1',
      email: data.email,
      name: 'System Admin',
      role: 'Admin',
    });
    navigate('/');
  };

  return (
    <div className="relative w-full h-screen bg-gray-950 overflow-hidden flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-80">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <FloatingBoxes />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900/30 to-gray-900/90 backdrop-blur-[2px] z-10" />

      {/* Login Form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 w-full max-w-md p-8"
      >
        <div className="bg-gray-900/70 backdrop-blur-2xl border border-gray-800 rounded-[2rem] p-10 shadow-[0_0_50px_rgba(22,163,74,0.1)]">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent mb-3">
              HoneyBadger
            </h1>
            <p className="text-gray-400">Sign in to your dashboard</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:border-transparent focus:ring-brand-500/50 transition-all"
                />
              </div>
              {errors.email && <p className="text-red-400 text-sm mt-1.5 ml-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  {...register('password')}
                  type="password"
                  placeholder="Password"
                  className="w-full bg-gray-950/50 border border-gray-800 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:border-transparent focus:ring-brand-500/50 transition-all"
                />
              </div>
              {errors.password && <p className="text-red-400 text-sm mt-1.5 ml-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3.5 rounded-2xl transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:shadow-[0_0_25px_rgba(34,197,94,0.4)] mt-4"
            >
              Sign In
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
