import React, { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Flame, ShieldAlert, TrendingUp, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trackEngagement } from "@/lib/telemetry";

interface LiveMandate {
  id: string;
  vertical: "iGaming" | "Forex / Crypto" | "Lending" | "SaaS / IC++";
  country: string;
  title: string;
  rails: string;
  volume: string;
  requirement: string;
}

const LIVE_MANDATES: LiveMandate[] = [
  {
    id: "#001",
    vertical: "iGaming",
    country: "México",
    title: "SPEI 24/7, OXXO Pay & Adquirencia 3DS2",
    rails: "MX — SPEI CLABE dedicada + efectivo + Visa/MC 3DS2",
    volume: "$1.2M – $3.0M USD/mes · ~2,500 tx/día",
    requirement: "Operador permisionario SEGOB busca redundancia multi-PSP y mayor tasa de aprobación sin congelamientos.",
  },
  {
    id: "#002",
    vertical: "iGaming",
    country: "Brasil",
    title: "Pix Exclusivo T+0 vía Institución de Pago BCB",
    rails: "BR — Pix Pay-in / Payout instantáneo + MED 2.0",
    volume: "R$ 15M+/mes · liquidación D+0",
    requirement: "Operador bajo marco SPA/MF busca IP autorizada por BCB con KYC biométrico y conciliación vía webhook.",
  },
  {
    id: "#003",
    vertical: "iGaming",
    country: "Colombia & Perú",
    title: "Bre-B, PSE, Yape/Plin & Liquidación Cross-Border",
    rails: "CO + PE — Rieles A2A + PagoEfectivo + Payout USD/USDT",
    volume: "~$850K USD/mes combinado · ticket prom. $35 USD",
    requirement: "Operador regulado busca unificar pay-ins locales sin abrir entidad bancaria adicional en Perú.",
  },
  {
    id: "#004",
    vertical: "SaaS / IC++",
    country: "México",
    title: "Migración de Agregador (3.5%) a Adquirencia IC++",
    rails: "MX — Adquirente directo + fallback SPEI/CoDi",
    volume: "$250K – $600K USD/mes · B2B y suscripciones",
    requirement: "Busca reducir MDR y obtener depósito el mismo día aprovechando las reglas Banxico DOF Dic 2026.",
  },
  {
    id: "#005",
    vertical: "Forex / Crypto",
    country: "Multi-LATAM",
    title: "Rieles Fiat Locales (BR, MX, CL, PE) sin Entidad Local",
    rails: "LATAM — Pix, SPEI, Khipu/Webpay, Yape + Payouts",
    volume: "~$4.0M USD/mes · FTD prom. $250 USD",
    requirement: "Broker/Exchange regulado requiere cobertura local de pay-ins y retiros en <30 minutos.",
  },
  {
    id: "#006",
    vertical: "Lending",
    country: "Argentina",
    title: "Transferencias 3.0, QR Interoperable & Payouts CVU",
    rails: "AR — CVU/CBU local rails + débito inmediato",
    volume: "~$1.1M USD/mes · >1,000 desembolsos diarios",
    requirement: "Fintech de crédito busca PSP local con scoring antifraude BCRA y alta disponibilidad en horarios pico.",
  },
];

const FILTERS = ["Todos", "iGaming", "Forex / Crypto", "Lending", "SaaS / IC++"] as const;

export function LiveRequirementsLatam({
  onSelectMandate,
  onOpenPlaybook,
}: {
  onSelectMandate: (mandateSummary: string) => void;
  onOpenPlaybook: (target: "ecosistema" | "latam" | "matcher") => void;
}) {
  const [selectedVertical, setSelectedVertical] = useState<(typeof FILTERS)[number]>("Todos");

  const filtered =
    selectedVertical === "Todos"
      ? LIVE_MANDATES
      : LIVE_MANDATES.filter((m) => m.vertical === selectedVertical);

  return (
    <section
      id="live-requirements"
      className="relative z-10 py-16 bg-[#FFFFFF] border-t border-[#E5E6EA] text-[#000000] scroll-mt-20"
    >
      <div className="max-w-[1296px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Header + Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0000EE] text-[11px] font-mono font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-[#0000EE]" />
              Live Partner Requirements · LATAM
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#000000]">
              Mandatos activos buscando rieles y adquirentes
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Requerimientos reales anonimizados (bajo y alto riesgo). ¿Eres adquirente, PSP o fintech y cubres alguno?{" "}
              <strong className="text-[#000000]">Registra tu interés</strong> o publica el tuyo sin costo.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  setSelectedVertical(filter);
                  trackEngagement(`Filtro Live Requirements: ${filter}`);
                }}
                className={`px-3.5 py-2 rounded-[10px] text-xs font-bold transition-all cursor-pointer border ${
                  selectedVertical === filter
                    ? "bg-[#0000EE] text-white border-[#0000EE] shadow-xs"
                    : "bg-[#F3F3F4] text-[#000000] border-[#E5E6EA] hover:bg-[#E5E6EA]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Mandates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className="p-6 rounded-[14px] bg-[#F8FAFC] border border-[#E5E6EA] hover:border-[#0000EE] transition-all flex flex-col justify-between gap-4 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-black text-[#0000EE]">
                    {item.id} · {item.vertical.toUpperCase()}
                  </span>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 font-mono text-[10px] font-bold">
                    ● Abierto · {item.country}
                  </Badge>
                </div>

                <h3 className="text-base font-black text-[#000000] leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-1.5 text-xs">
                  <div className="p-2.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E6EA]">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#4B5563] block">
                      Mercados / Rieles
                    </span>
                    <span className="font-semibold text-[#000000]">{item.rails}</span>
                  </div>
                  <div className="p-2.5 rounded-[8px] bg-[#FFFFFF] border border-[#E5E6EA]">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#4B5563] block">
                      Volumen Estimado
                    </span>
                    <span className="font-mono font-bold text-[#0000EE]">{item.volume}</span>
                  </div>
                </div>

                <p className="text-xs text-[#4B5563] leading-relaxed">
                  {item.requirement}
                </p>
              </div>

              <button
                onClick={() => {
                  trackEngagement(`Mandato seleccionado: ${item.id} ${item.vertical}`);
                  onSelectMandate(
                    `Interés en mandato ${item.id} (${item.vertical} - ${item.country}): ${item.title}. Volumen: ${item.volume}`
                  );
                }}
                className="w-full py-2.5 px-4 rounded-[10px] bg-[#FFFFFF] hover:bg-[#0000EE] text-[#0000EE] hover:text-white border border-[#0000EE]/30 hover:border-[#0000EE] text-xs font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Aplicar / Solicitar Especificación NDA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </Card>
          ))}
        </div>

        {/* Playbooks CFO & High-Risk (Estilo Knowledge Hub IceTree) */}
        <div className="pt-4 border-t border-[#E5E6EA]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0000EE]">
                Playbooks Técnicos & Rentabilidad
              </span>
              <h3 className="text-xl font-black text-[#000000]">
                Domina tu stack antes de negociar contratos
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card
              onClick={() => {
                trackEngagement("Playbook IC++ DOF MX");
                onOpenPlaybook("ecosistema");
              }}
              className="p-5 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] cursor-pointer transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px] font-mono bg-purple-50 text-purple-800 border-purple-200">
                  Adquirencia · DOF Dic 2026
                </Badge>
                <TrendingUp className="w-4 h-4 text-[#0000EE]" />
              </div>
              <h4 className="text-sm font-black text-[#000000]">
                IC++ vs. Tasa Plana en México: Cómo bajar de 3.5% aprovechando Banxico
              </h4>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Desglose del nuevo tope de Cuotas de Intercambio (0.30% débito / 1.00% prom. crédito) y depósito el mismo día.
              </p>
            </Card>

            <Card
              onClick={() => {
                trackEngagement("Playbook iGaming Rieles LATAM");
                onOpenPlaybook("latam");
              }}
              className="p-5 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] cursor-pointer transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px] font-mono bg-amber-50 text-amber-900 border-amber-200">
                  Alto Riesgo · iGaming
                </Badge>
                <ShieldAlert className="w-4 h-4 text-amber-600" />
              </div>
              <h4 className="text-sm font-black text-[#000000]">
                Mapa iGaming LATAM: Licencias SPA/SEGOB/Coljuegos y Rieles A2A
              </h4>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Dónde es obligatorio Pix exclusivo, qué pasa con SEGOB en México y cómo evitar retenciones en payouts.
              </p>
            </Card>

            <Card
              onClick={() => {
                trackEngagement("Playbook Soft Declines y Cascading");
                onOpenPlaybook("matcher");
              }}
              className="p-5 rounded-[12px] bg-[#FFFFFF] border border-[#E5E6EA] hover:border-[#0000EE] cursor-pointer transition-all space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border-emerald-200">
                  Optimización · Orquestación
                </Badge>
                <Zap className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="text-sm font-black text-[#000000]">
                Soft Declines & Doble Adquirencia: Rescata aprobaciones rechazadas
              </h4>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Cómo enrutar rechazos falsos hacia un segundo adquirente local y combinar tarjetas con SPEI, Pix o Bre-B.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
