/**
 * This file acts as a central hub for all Three.js and React Three Fiber
 * related dependencies. By importing from this single source, we ensure that
 * the entire application uses the exact same instance of these libraries.
 * This is critical for preventing context mismatches and "multiple instances"
 * warnings, which can lead to runtime errors with hooks (e.g., React error #525)
 * in complex rendering environments like React Three Fiber.
 */
import React from 'react';
import * as THREE from 'three';
import * as Fiber from '@react-three/fiber';
import * as Drei from '@react-three/drei';

// Re-exporting modules as namespaces for clarity, to be used in the dynamic component scope.
export { React, THREE, Fiber, Drei };

// Re-exporting commonly used components for easier destructuring in static components.
export const { Canvas } = Fiber;
export const {
  Stage,
  OrbitControls,
  Grid,
} = Drei;