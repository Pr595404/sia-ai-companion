import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY_LOCKED = 'sia_is_locked';
const STORAGE_KEY_FACE_DATA = 'sia_face_descriptor';
const AUTO_LOCK_TIMEOUT = 10 * 60 * 1000; // 10 minutes

export const useAuth = () => {
  const [isLocked, setIsLocked] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  useEffect(() => {
    // Check initial lock state (session)
    const savedLock = localStorage.getItem(STORAGE_KEY_LOCKED);
    if (savedLock === 'false') {
      setIsLocked(false);
    }

    // Check if enrolled
    const savedFaceData = localStorage.getItem(STORAGE_KEY_FACE_DATA);
    if (savedFaceData) {
      setIsEnrolled(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOCKED, isLocked.toString());
  }, [isLocked]);

  useEffect(() => {
    const checkTimeout = setInterval(() => {
      if (!isLocked && (Date.now() - lastInteraction > AUTO_LOCK_TIMEOUT)) {
        setIsLocked(true);
      }
    }, 30000); // Check every 30s
    return () => clearInterval(checkTimeout);
  }, [isLocked, lastInteraction]);

  const updateInteraction = useCallback(() => {
    setLastInteraction(Date.now());
  }, []);

  const lock = useCallback(() => setIsLocked(true), []);
  const unlock = useCallback(() => {
    setIsLocked(false);
    updateInteraction();
  }, [updateInteraction]);

  const enroll = useCallback((descriptor: Float32Array) => {
    localStorage.setItem(STORAGE_KEY_FACE_DATA, JSON.stringify(Array.from(descriptor)));
    setIsEnrolled(true);
  }, []);

  const clearEnrollment = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_FACE_DATA);
    setIsEnrolled(false);
  }, []);

  const getStoredDescriptor = useCallback(() => {
    const data = localStorage.getItem(STORAGE_KEY_FACE_DATA);
    if (!data) return null;
    return new Float32Array(JSON.parse(data));
  }, []);

  return { 
    isLocked, 
    isEnrolled, 
    lock, 
    unlock, 
    enroll, 
    clearEnrollment, 
    getStoredDescriptor, 
    updateInteraction 
  };
};
