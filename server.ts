import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ShieldAlert, Camera, Lock, Unlock, Eye, Ghost, UserCheck, Loader2 } from 'lucide-react';
import { loadFaceModels, getFaceDescriptor, compareFaces } from '../lib/biometrics';

interface BiometricAuthProps {
  onVerified: () => void;
  onEnroll: (descriptor: Float32Array) => void;
  storedDescriptor: Float32Array | null;
  isEnrolled: boolean;
}

export default function BiometricAuth({ onVerified, onEnroll, storedDescriptor, isEnrolled }: BiometricAuthProps) {
  const [scanState, setScanState] = useState<'idle' | 'loading_models' | 'camera_ready' | 'scanning' | 'verifying' | 'granted' | 'denied' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [camPermission, setCamPermission] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const init = async () => {
      setScanState('loading_models');
      try {
        await loadFaceModels();
        setScanState('idle');
      } catch (err) {
        setErrorMessage('Failed to load neural models.');
        setScanState('error');
      }
    };
    init();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setCamPermission(true);
        setScanState('camera_ready');
      }
    } catch (err) {
      setCamPermission(false);
      setErrorMessage('Camera access denied or unavailable.');
      setScanState('error');
    }
  };

  const handleProcess = async () => {
    if (!videoRef.current) return;
    setScanState('verifying');
    setProgress(0);

    const interval = setInterval(() => setProgress(p => Math.min(p + 5, 95)), 100);

    try {
      const descriptor = await getFaceDescriptor(videoRef.current);
      clearInterval(interval);
      setProgress(100);

      if (!descriptor) {
        setErrorMessage('No face detected. Please position your face clearly in the frame.');
        setScanState('denied');
        setTimeout(() => setScanState('camera_ready'), 2000);
        return;
      }

      if (!isEnrolled) {
        // Enrollment mode
        onEnroll(descriptor);
        setScanState('granted');
        setTimeout(onVerified, 2000);
      } else if (storedDescriptor) {
        // Verification mode
        const isMatch = compareFaces(descriptor, storedDescriptor);
        if (isMatch) {
          setScanState('granted');
          setTimeout(onVerified, 1500);
        } else {
          setScanState('denied');
          setAttempts(prev => prev + 1);
          setTimeout(() => setScanState('camera_ready'), 2000);
        }
      }
    } catch (err) {
      clearInterval(interval);
      setErrorMessage('Neural processing error.');
      setScanState('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#020617] flex items-center justify-center overflow-hidden font-sans">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 1px)', backgroundSize: '64px 64px' }} 
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sia-accent/10 blur-[150px] rounded-full opacity-30 animate-pulse" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-2xl p-8 flex flex-col items-center z-10"
      >
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-sia-accent/10 rounded-xl border border-sia-accent/20">
              <ShieldCheck className="text-sia-accent" size={24} />
            </div>
            <h2 className="text-4xl font-serif text-white tracking-tight">Sia <span className="text-sia-accent opacity-50">v3</span></h2>
          </div>
          <p className="text-[10px] text-sia-accent/60 uppercase font-bold tracking-[0.5em] mb-2">Neural Biometric Security Protocol</p>
          <div className="h-[1px] w-48 mx-auto bg-gradient-to-r from-transparent via-sia-accent/30 to-transparent" />
        </header>

        <div className="relative w-80 h-80 mb-10 group">
          {/* Scanning Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            className="absolute -inset-6 border border-dashed border-white/10 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="absolute -inset-10 border border-sia-accent/20 rounded-full"
          />
          
          {/* Main Visual Container */}
          <div className={`relative w-full h-full rounded-full overflow-hidden border-2 transition-all duration-700 ${
            scanState === 'granted' ? 'border-sia-neon shadow-[0_0_50px_rgba(34,197,94,0.3)]' :
            scanState === 'denied' ? 'border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]' :
            'border-white/10 shadow-[0_0_50px_rgba(168,85,247,0.1)]'
          }`}>
            <AnimatePresence mode="wait">
              {scanState === 'idle' && (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-white/[0.02]"
                >
                  <Camera className="text-white/20 mb-4" size={64} />
                  <button 
                    onClick={startCamera}
                    className="px-6 py-2 bg-sia-accent text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform"
                  >
                    Initialize Neural Link
                  </button>
                </motion.div>
              )}

              {(scanState === 'camera_ready' || scanState === 'verifying' || scanState === 'scanning' || scanState === 'denied' || scanState === 'granted') && (
                <motion.div 
                  key="camera"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0"
                >
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    muted 
                    playsInline 
                    className={`w-full h-full object-cover scale-x-[-1] transition-all duration-1000 ${
                      scanState === 'verifying' ? 'brightness-125 contrast-125' : 
                      scanState === 'granted' ? 'grayscale-[0.5] sepia-[0.2]' : ''
                    }`}
                  />
                  
                  {/* HUD Elements */}
                  <div className="absolute inset-0 border-[40px] border-[#020617]/40 pointer-events-none" />
                  <div className="absolute inset-x-0 top-1/4 bottom-1/4 border-y border-sia-accent/20 pointer-events-none" />
                  <div className="absolute inset-y-0 left-1/4 right-1/4 border-x border-sia-accent/20 pointer-events-none" />
                  
                  {/* Scanning Bar */}
                  {scanState === 'verifying' && (
                    <motion.div 
                      initial={{ top: '0%' }}
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="absolute left-0 right-0 h-0.5 bg-sia-accent shadow-[0_0_15px_var(--color-sia-accent)] z-20"
                    />
                  )}
                </motion.div>
              )}

              {scanState === 'loading_models' && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center"
                >
                  <Loader2 className="text-sia-accent animate-spin mb-4" size={48} />
                  <span className="text-[10px] font-mono text-sia-accent/60 uppercase tracking-widest">Calibrating Synapses...</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Verification Status Overlay */}
          <AnimatePresence>
            {scanState === 'granted' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center z-30"
              >
                <div className="bg-sia-neon rounded-full p-8 shadow-[0_0_50px_var(--color-sia-neon)]">
                  <ShieldCheck className="text-white" size={64} />
                </div>
              </motion.div>
            )}
            {scanState === 'denied' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center z-30"
              >
                <div className="bg-red-500 rounded-full p-8 shadow-[0_0_50px_rgba(239,68,68,0.5)]">
                  <ShieldAlert className="text-white" size={64} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="text-center w-full">
          <AnimatePresence mode="wait">
            {scanState === 'camera_ready' && (
              <motion.div 
                key="action"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <button 
                  onClick={handleProcess}
                  className="w-full max-w-sm py-4 bg-linear-to-r from-sia-accent to-sia-secondary text-white rounded-2xl font-bold uppercase tracking-[0.3em] text-[10px] shadow-lg shadow-sia-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {isEnrolled ? "Authenticate Identity" : "Enroll Facial Data"}
                </button>
                <p className="text-[9px] text-white/30 uppercase tracking-[0.2em]">Position your face within the perimeter</p>
              </motion.div>
            )}

            {scanState === 'verifying' && (
              <motion.div 
                key="verifying"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="w-full max-w-sm mx-auto h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-sia-accent"
                  />
                </div>
                <p className="text-[9px] text-sia-accent uppercase tracking-[0.5em] font-mono animate-pulse">Analyzing Neural Descriptors... {Math.floor(progress)}%</p>
              </motion.div>
            )}

            {scanState === 'denied' && (
              <motion.div key="denied" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <p className="text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Neural Mismatch Detected</p>
                <p className="text-white/20 text-[9px] tracking-widest">{errorMessage || "Identity could not be verified."}</p>
              </motion.div>
            )}

            {scanState === 'granted' && (
              <motion.div key="granted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <p className="text-sia-neon text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Identity Confirmed</p>
                <p className="text-white/20 text-[9px] tracking-widest">Neural Link Established | Mode: Admin</p>
              </motion.div>
            )}

            {scanState === 'idle' && (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-white/20 text-[9px] uppercase tracking-[0.3em] font-bold">Waiting for Neural Initialization</p>
              </motion.div>
            )}

            {scanState === 'error' && (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                <p className="text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">System Error</p>
                <p className="text-white/20 text-[9px] tracking-widest mb-4">{errorMessage}</p>
                <button onClick={() => window.location.reload()} className="text-[10px] text-sia-accent underline tracking-widest">Restart Nucleus</button>
              </motion.div>
            )}
          </AnimatePresence>
        </footer>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 opacity-10">
          <div className="flex items-center gap-2"><Ghost size={12} /><span className="text-[7px] font-bold uppercase tracking-widest">Stealth Logic</span></div>
          <div className="flex items-center gap-2"><UserCheck size={12} /><span className="text-[7px] font-bold uppercase tracking-widest">Admin Proxy</span></div>
          <div className="flex items-center gap-2"><Lock size={12} /><span className="text-[7px] font-bold uppercase tracking-widest">AES-256</span></div>
        </div>
      </motion.div>
    </div>
  );
}
