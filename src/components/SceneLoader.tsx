"use client";

import { useState, useEffect } from "react";

export default function SceneLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="scene-loader">
      <div className="loader-content">
        <div className="loader-text">GBC</div>
        <div className="loader-bar">
          <div 
            className="loader-progress" 
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="loader-percentage">{Math.round(Math.min(progress, 100))}%</div>
      </div>
    </div>
  );
}
