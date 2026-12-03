import React, { useRef } from "react";
import { ArrowRight, ShieldCheck, Fingerprint, Database, Network, Zap, Lock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { HolographicCard3D } from "@/components/HolographicCard3D";
import { trackLinkedInClick } from "@/lib/telemetry";

export function HeroParallax({
  onExplore,
  onLiveMandates,
  onApis,
}: {
  onExplore: () => void;
  onLiveMandates?: () => void;
  onApis?: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20
  });

  // Parallax Transforms
  const yText = useTransform(smoothProgress, [0, 1], [0, 60]);
  const opacityText = useTransform(smoothProgress, [0, 0.6], [1, 0.3]);
  
  const yCardLeft = useTransform(smoothProgress, [0, 1], [0, -30]);
  const yCardCenter = useTransform(smoothProgress, [0, 1], [0, -50]);
  const yCardRight = useTransform(smoothProgress, [0, 1], [0, -25]);

  return (
    <section 
      ref={containerRef} 
      className="relative z-10 overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 flex flex-col items-center justify-start bg-[#F3F3F4] text-[#000000] border-b border-[#E5E6EA]"
    >
      {/* Subtle Pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute inset-0 bg-[radial-gradient(#E5E6EA_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Main Content Area */}
      <motion.div 
        style={{ y: yText, opacity: opacityText }}
        className="max-w-[1296px] mx-auto text-center space-y-6 z-20 relative px-4 sm:px-6"
      >
        {/* Pill Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.12 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] text-[#0000EE] border border-[#E5E6EA] shadow-xs"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-widest uppercase font-mono">
            Cero Costo · Bajo y Alto Riesgo · iGaming, Fintech & E-Commerce LATAM
          </span>
        </motion.div>
        
        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.12, delay: 0.05 }}
          className="text-4xl sm:text-6xl lg:text-[68px] font-black tracking-[-0.03em] leading-[1.04] text-[#000000] max-w-5xl mx-auto"
        >
          La Forma Inteligente de Encontrar tu{" "}
          <span className="text-[#0000EE]">
            Solución de Pagos
          </span>{" "}
          en LATAM.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.12, delay: 0.1 }}
          className="text-base sm:text-xl text-[#4B5563] max-w-3xl mx-auto font-normal leading-[1.45]"
        >
          Conectamos comercios de <strong className="text-[#000000] font-semibold">bajo y alto riesgo</strong> (iGaming, Crypto, Forex, SaaS y Retail) con <strong className="text-[#000000] font-semibold">+50 adquirentes, PSPs y rieles locales</strong> (SPEI, Pix, Bre-B, Yape/Plin) a <strong className="text-[#0000EE] font-bold">costo cero</strong> para tu empresa.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.12, delay: 0.15 }}
          className="flex flex-col items-center gap-3.5 pt-3"
        >
          <div className="flex flex-col sm:flex-row gap-3 justify-center w-full sm:w-auto">
            <button 
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-2.5 bg-[#0000EE] hover:bg-[#0000BE] text-white transition-all duration-[0.12s] rounded-[12px] h-12 px-8 text-sm font-bold cursor-pointer shadow-xs"
            >
              <span>Solicitar Matching Gratis</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
            
            <button 
              onClick={onLiveMandates || onApis}
              className="inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#E5E6EA] border border-[#D4D6DC] text-[#000000] transition-all duration-[0.12s] rounded-[12px] h-12 px-8 text-sm font-bold cursor-pointer"
            >
              <span>Ver Mandatos en Vivo (iGaming / B2B)</span>
              <Network className="w-4 h-4 text-[#0000EE]" />
            </button>
          </div>

          <a
            href="https://www.linkedin.com/in/antoniogtzj/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackLinkedInClick('Hero Principal')}
            className="group inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F0F7FF] border border-[#0A66C2]/30 hover:border-[#0A66C2] text-[#0F172A] transition-all duration-[0.15s] rounded-full py-2 px-4 text-xs font-semibold cursor-pointer shadow-xs"
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0A66C2] text-white shrink-0">
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </span>
            <span>Fundador: <strong className="font-bold text-[#000000]">Antonio Gutiérrez</strong></span>
            <span className="text-[#0A66C2] font-bold group-hover:translate-x-0.5 transition-transform">Conectar en LinkedIn ↗</span>
          </a>
        </motion.div>

        {/* 3D WebGL Holographic Interactive Showcase (Skill: threeui-catalog) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.2 }}
          className="pt-6 sm:pt-10 flex flex-col items-center justify-center"
        >
          <HolographicCard3D 
            cardTitle="OnlyPayments Multi-Rail"
            brandName="Orquestador A2A LATAM"
            network="SPEI • Pix • Stripe • Clip"
            cardNumber="•••• •••• •••• 2026"
            badgeText="LIVE 3D ENGINE"
          />
          <span className="text-[11px] font-mono text-slate-500 mt-3 flex items-center gap-1.5 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#0000EE]" />
            Mueve el cursor sobre la tarjeta para interactuar con la física 3D en tiempo real
          </span>
        </motion.div>
      </motion.div>

      {/* Structured Bento Grid — 3-Step IceTree LATAM Model (Discovery -> Matching -> Optimisation) */}
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 mt-12 sm:mt-14 z-20 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          
          {/* Card 1: 01 Discovery & Riesgo */}
          <motion.div 
            style={{ y: yCardLeft }}
            className="h-full p-6 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] flex flex-col justify-between transition-all duration-[0.12s]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#E5E6EA] rounded-[8px]">
                  <Fingerprint className="w-5 h-5 text-[#0000EE]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#4B5563] uppercase tracking-wider font-bold">01 · Discovery</div>
                  <div className="text-sm font-bold text-[#000000]">Auditoría Bajo & Alto Riesgo</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-[2px] bg-emerald-100 text-emerald-800 font-bold">
                Costo $0
              </span>
            </div>
            
            <p className="text-xs text-[#4B5563] leading-relaxed mb-3">
              Evaluamos tu MCC (iGaming, Crypto, Forex, SaaS, Retail), volumen mensual, contracargos y jurisdicciones antes de tocar un contrato.
            </p>

            <div className="space-y-2 pt-3 border-t border-[#E5E6EA]">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#4B5563]">Alineación Compliance / KYC</span>
                <span className="text-[#000000] font-bold">Pre-verificado</span>
              </div>
              <div className="h-1.5 w-full bg-[#E5E6EA] rounded-full overflow-hidden">
                <div className="h-full w-[99%] bg-[#0000EE]" />
              </div>
            </div>
          </motion.div>

          {/* Card 2: 02 Matching Neutral */}
          <motion.div 
            style={{ y: yCardCenter }}
            className="h-full p-6 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] flex flex-col justify-between transition-all duration-[0.12s]"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#E5E6EA] rounded-[8px]">
                  <ShieldCheck className="w-5 h-5 text-[#0000EE]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#0000EE] uppercase tracking-wider font-bold">02 · Matching Neutral</div>
                  <div className="text-sm font-bold text-[#000000]">+50 Partners & Rieles A2A</div>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#4B5563] leading-relaxed mb-2">
              Escaneamos adquirentes locales, orquestadores y rieles instantáneos según tu apetito de riesgo, sin empujarte al que más comisión paga.
            </p>

            <div className="p-3 bg-[#F3F3F4] rounded-[6px] border border-[#E5E6EA] flex items-center justify-between font-mono text-xs text-[#000000] my-1">
              <span>Pix • SPEI • Bre-B • Yape</span>
              <span className="text-emerald-700 font-bold text-[10px] bg-emerald-100 px-2 py-0.5 rounded-[2px]">MATCH OK</span>
            </div>

            <div className="text-[11px] text-[#4B5563] flex items-center justify-between pt-1">
              <span>Pay-ins & Payouts</span>
              <span className="text-[#000000] font-mono">20 Países LATAM</span>
            </div>
          </motion.div>

          {/* Card 3: 03 Optimización IC++ */}
          <motion.div 
            style={{ y: yCardRight }}
            className="h-full p-6 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] flex flex-col justify-between transition-all duration-[0.12s]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#E5E6EA] rounded-[8px]">
                  <Database className="w-5 h-5 text-[#0000EE]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#4B5563] uppercase tracking-wider font-bold">03 · Optimización</div>
                  <div className="text-sm font-bold text-[#000000]">Tarifas IC++ & Aprobación</div>
                </div>
              </div>
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>

            <p className="text-xs text-[#4B5563] leading-relaxed mb-3">
              Negociamos directo tasas IC++ (aprovechando topes Banxico DOF Dic 2026) y redundancia multi-adquirente contra rechazos.
            </p>

            <div className="space-y-1.5 pt-3 border-t border-[#E5E6EA]">
              <div className="p-2 bg-[#F3F3F4] rounded-[6px] border border-[#E5E6EA] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#000000]">Riel Primario (IC++ / A2A)</span>
                <span className="text-emerald-700 font-bold">Best Rate</span>
              </div>
              <div className="p-2 bg-[#F3F3F4] rounded-[6px] border border-[#E5E6EA] flex items-center justify-between text-[11px] font-mono opacity-75">
                <span className="text-[#4B5563]">Fallback Adquirente B</span>
                <span className="text-amber-700 font-bold">Standby 3DS2</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
