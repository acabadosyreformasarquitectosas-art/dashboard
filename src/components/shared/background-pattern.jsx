import React from 'react'

export default function BackgroundPattern() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Main gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />

      {/* Geometric patterns */}
      <div className="absolute inset-0">
        {/* Large circles */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary/5 to-secondary/5 blur-3xl animate-pulse-slow" />
        <div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-secondary/5 to-accent/5 blur-3xl animate-pulse-slow"
          style={{ animationDelay: "1s" }}
        />

        {/* Medium floating elements */}
        <div
          className="absolute top-1/4 left-1/4 h-32 w-32 rounded-full bg-gradient-to-r from-primary/10 to-transparent blur-2xl animate-bounce-in"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 h-24 w-24 rounded-full bg-gradient-to-l from-secondary/10 to-transparent blur-2xl animate-bounce-in"
          style={{ animationDelay: "3s" }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(30, 58, 138, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(30, 58, 138, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Subtle diagonal lines */}
        <div
          className="absolute inset-0 opacity-[0.01]"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 100px,
                rgba(99, 102, 241, 0.1) 100px,
                rgba(99, 102, 241, 0.1) 101px
              )
            `,
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/20 animate-pulse-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}