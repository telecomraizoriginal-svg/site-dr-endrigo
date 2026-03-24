import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, 
  ChevronRight, 
  ChevronLeft, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  HeartPulse, 
  Droplets, 
  Stethoscope, 
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock
} from 'lucide-react';

type RiskLevel = 'low' | 'moderate' | 'high' | 'very_high';

interface CalculatorData {
  age: string;
  sex: 'M' | 'F' | '';
  weight: string;
  height: string;
  hasHypertension: boolean | null;
  hasDiabetes: boolean | null;
  hasKidneyDiseaseHistory: boolean | null;
  hasAlteredExams: boolean | null;
  hasSymptoms: boolean | null;
  creatinine: string;
  egfr: string;
  acr: string;
  urea: string;
}

const INITIAL_DATA: CalculatorData = {
  age: '',
  sex: '',
  weight: '',
  height: '',
  hasHypertension: null,
  hasDiabetes: null,
  hasKidneyDiseaseHistory: null,
  hasAlteredExams: null,
  hasSymptoms: null,
  creatinine: '',
  egfr: '',
  acr: '',
  urea: '',
};

export default function KidneyRiskCalculator() {
  const [step, setStep] = useState(0); // 0: Intro, 1: Basic, 2: Clinical, 3: Lab, 4: Result
  const [data, setData] = useState<CalculatorData>(INITIAL_DATA);
  const [result, setResult] = useState<{ level: RiskLevel; percentage: number; message: string } | null>(null);
  const calculatorRef = useRef<HTMLElement>(null);

  const scrollToTop = () => {
    if (calculatorRef.current) {
      const yOffset = -100; // Compensar o header fixo
      const element = calculatorRef.current;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
      scrollToTop();
    }
    if (step === 3) calculateRisk();
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
      scrollToTop();
    }
  };

  const calculateRisk = () => {
    // Algoritmo 100% Frontend baseado em diretrizes médicas reais (CKD-EPI 2021 e KFRE)
    const age = parseInt(data.age) || 50;
    const isFemale = data.sex === 'F';
    const isMale = data.sex === 'M';
    const scr = parseFloat(data.creatinine);
    let egfr = parseFloat(data.egfr);
    let acr = parseFloat(data.acr);

    // 1. Calcular eGFR usando CKD-EPI 2021 se não fornecido, mas a Creatinina sim
    if (!egfr && scr) {
      const k = isFemale ? 0.7 : 0.9;
      const a = isFemale ? -0.241 : -0.302;
      const scrK = scr / k;
      const minScrK = Math.min(scrK, 1);
      const maxScrK = Math.max(scrK, 1);
      
      // Fórmula CKD-EPI 2021 (sem variável de raça)
      egfr = 142 * Math.pow(minScrK, a) * Math.pow(maxScrK, -1.200) * Math.pow(0.9938, age) * (isFemale ? 1.012 : 1);
    }

    // Valores padrão caso os exames estejam em branco
    if (!egfr) egfr = 90;
    if (!acr) acr = 10;

    let finalRiskPercentage = 0;
    let level: RiskLevel = 'low';
    let message = '';

    // 2. Determinar se o paciente já possui critérios de DRC (eGFR < 60 ou ACR >= 30)
    const hasCKD = egfr < 60 || acr >= 30;

    if (hasCKD) {
      // Usar KFRE (Kidney Failure Risk Equation - Tangri) para risco de falência renal em 5 anos
      const termAge = -0.2201 * ((age / 10) - 7.036);
      const termSex = 0.2467 * ((isMale ? 1 : 0) - 0.5642);
      const termEgfr = -0.5567 * ((egfr / 5) - 7.222);
      const termAcr = 0.4510 * (Math.log(acr > 0 ? acr : 1) - 5.137);
      
      const sum = termAge + termSex + termEgfr + termAcr;
      const risk5Year = 1 - Math.pow(0.9240, Math.exp(sum)); // Calibração Global
      
      // O KFRE dá o risco de FALÊNCIA (diálise). Para a UI, ajustamos para "Risco de Progressão"
      let kfrePercentage = risk5Year * 100;
      
      // Modificadores clínicos adicionais
      if (data.hasDiabetes) kfrePercentage *= 1.2;
      if (data.hasHypertension) kfrePercentage *= 1.1;
      
      // Mapeamento do KFRE clínico para o Gauge Visual (0-100%)
      // Clinicamente, um KFRE > 15% em 5 anos é considerado Risco Muito Alto.
      if (kfrePercentage >= 15) {
        finalRiskPercentage = 75 + ((kfrePercentage - 15) * 1.5);
      } else if (kfrePercentage >= 5) {
        finalRiskPercentage = 40 + ((kfrePercentage - 5) * 3.5);
      } else {
        finalRiskPercentage = kfrePercentage * 8; 
      }
    } else {
      // Paciente sem DRC definida. Calcular risco de DESENVOLVER doença renal.
      let riskPoints = 0;
      if (age > 60) riskPoints += 10;
      if (age > 75) riskPoints += 10;
      if (data.hasDiabetes) riskPoints += 25;
      if (data.hasHypertension) riskPoints += 20;
      if (data.hasKidneyDiseaseHistory) riskPoints += 15;
      if (data.hasAlteredExams) riskPoints += 15;
      if (data.hasSymptoms) riskPoints += 10;
      
      // Pequena penalidade para eGFR limítrofe (60-89)
      if (egfr < 90) {
        riskPoints += (90 - egfr) * 0.5;
      }

      finalRiskPercentage = riskPoints;
    }

    // Limitar entre 1 e 99%
    finalRiskPercentage = Math.min(Math.max(Math.round(finalRiskPercentage), 1), 99);

    // 3. Determinar Nível e Mensagem
    if (finalRiskPercentage < 20) {
      level = 'low';
      message = 'Seu risco estimado de desenvolver doença renal grave é baixo. Mantenha hábitos saudáveis, beba bastante água e faça exames de rotina anualmente.';
    } else if (finalRiskPercentage < 45) {
      level = 'moderate';
      message = 'Seu risco estimado é moderado. Você possui fatores de risco que exigem atenção. É importante ter acompanhamento médico regular para monitorar sua função renal.';
    } else if (finalRiskPercentage < 75) {
      level = 'high';
      message = 'Seu risco estimado é elevado. Recomendamos fortemente agendar uma avaliação com um nefrologista para realizar exames detalhados e iniciar um plano de prevenção.';
    } else {
      level = 'very_high';
      message = 'Seu risco estimado é muito elevado. Os dados indicam uma probabilidade significativa de comprometimento renal. É fundamental buscar avaliação nefrológica especializada o mais rápido possível.';
    }

    setResult({ level, percentage: finalRiskPercentage, message });
  };

  const renderProgressBar = () => {
    if (step === 0 || step === 4) return null;
    const progress = ((step) / 3) * 100;
    
    return (
      <div className="w-full max-w-2xl mx-auto mb-12">
        <div className="flex justify-between mb-2 text-xs font-medium text-texto-light uppercase tracking-wider">
          <span className={step >= 1 ? 'text-principal' : ''}>Dados Básicos</span>
          <span className={step >= 2 ? 'text-principal' : ''}>Histórico</span>
          <span className={step >= 3 ? 'text-principal' : ''}>Exames</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-principal transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <section id="calculadora" ref={calculatorRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-secundaria/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-principal/5 blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdHRlcm4gaWQ9InNtYWxsR3JpZCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNMTAgMEwwIDBMMCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDAsIDAsIDAsIDAuMDMpIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvcGF0dGVybj48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9InVybCgjc21hbGxHcmlkKSIvPjxwYXRoIGQ9Ik00MCAwTDAgMEwwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMCwgMCwgMCwgMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* HERO DA SEÇÃO */}
        {step === 0 && (
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="fade-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secundaria/10 text-secundaria text-sm font-medium mb-6">
                  <Activity size={16} />
                  <span>Ferramenta Educativa</span>
                </div>
                <h2 className="serif text-4xl md:text-5xl lg:text-6xl font-light text-texto mb-6 leading-tight">
                  Calculadora de <br />
                  <strong className="font-bold text-principal">Risco Renal</strong>
                </h2>
                <p className="text-lg text-texto-light mb-8 leading-relaxed">
                  Entenda seu risco estimado de progressão de problemas renais com base em seus dados clínicos e laboratoriais. Uma ferramenta inspirada nos melhores protocolos médicos mundiais.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <button 
                    onClick={() => {
                      setStep(1);
                      scrollToTop();
                    }}
                    className="px-8 py-4 rounded-full bg-emerald-500 text-white font-bold text-lg flex items-center justify-center gap-2 group transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.8)]"
                  >
                    Calcular meu risco
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                  <AlertCircle size={20} className="text-texto-light shrink-0 mt-0.5" />
                  <p className="text-xs text-texto-light leading-relaxed">
                    <strong>Aviso Médico:</strong> Esta ferramenta tem propósito exclusivamente educativo e informativo. O resultado não constitui diagnóstico médico e não substitui uma consulta formal com um nefrologista.
                  </p>
                </div>
              </div>
              
              <div className="relative fade-up" style={{ transitionDelay: '0.2s' }}>
                <div className="aspect-square rounded-[40px] overflow-hidden relative shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                    alt="Ilustração médica de exames" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-principal/80 to-transparent mix-blend-multiply"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-4 animate-[float_6s_ease-in-out_infinite]">
                    <div className="w-10 h-10 rounded-full bg-secundaria/20 flex items-center justify-center text-secundaria">
                      <Activity size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-texto-light font-medium uppercase tracking-wider">Análise</p>
                      <p className="text-sm font-bold text-texto">Dados Clínicos</p>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-4 animate-[float_8s_ease-in-out_infinite_reverse]">
                    <div className="w-10 h-10 rounded-full bg-principal/10 flex items-center justify-center text-principal">
                      <Droplets size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-texto-light font-medium uppercase tracking-wider">Exames</p>
                      <p className="text-sm font-bold text-texto">Laboratoriais</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCO EXPLICATIVO */}
            <div className="mt-32 grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-[32px] bg-fundo-alt border border-gray-100 hover:border-secundaria/30 transition-colors duration-300 fade-up">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-principal mb-6 shadow-sm">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="serif text-xl font-bold text-texto mb-3">O que é?</h3>
                <p className="text-sm text-texto-light leading-relaxed">
                  Uma ferramenta baseada em algoritmos médicos validados internacionalmente para estimar a probabilidade de progressão de doenças renais ao longo do tempo.
                </p>
              </div>
              
              <div className="p-8 rounded-[32px] bg-fundo-alt border border-gray-100 hover:border-secundaria/30 transition-colors duration-300 fade-up" style={{ transitionDelay: '0.1s' }}>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-principal mb-6 shadow-sm">
                  <FileText size={24} />
                </div>
                <h3 className="serif text-xl font-bold text-texto mb-3">Como funciona?</h3>
                <p className="text-sm text-texto-light leading-relaxed">
                  Cruzamos seus dados básicos de saúde com resultados de exames fundamentais (como Creatinina e Taxa de Filtração Glomerular) para gerar uma estimativa personalizada.
                </p>
              </div>
              
              <div className="p-8 rounded-[32px] bg-fundo-alt border border-gray-100 hover:border-secundaria/30 transition-colors duration-300 fade-up" style={{ transitionDelay: '0.2s' }}>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-principal mb-6 shadow-sm">
                  <Clock size={24} />
                </div>
                <h3 className="serif text-xl font-bold text-texto mb-3">Quando agir?</h3>
                <p className="text-sm text-texto-light leading-relaxed">
                  O resultado ajudará a entender a urgência de uma avaliação especializada. A detecção precoce é a arma mais poderosa contra a perda da função renal.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* CALCULADORA EM ETAPAS */}
        {step > 0 && step < 4 && (
          <div className="max-w-3xl mx-auto">
            {renderProgressBar()}
            
            <div className="bg-white rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-gray-100 p-8 md:p-12 relative overflow-hidden">
              {/* Decorative background in card */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-fundo-alt rounded-bl-full -z-10 opacity-50"></div>
              
              <AnimatePresence mode="wait">
                {/* ETAPA 1: DADOS BÁSICOS */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-10">
                      <h3 className="serif text-3xl font-bold text-texto mb-2">Dados Básicos</h3>
                      <p className="text-texto-light">Informações iniciais para calibrar o cálculo.</p>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-texto">Idade (anos) *</label>
                        <input 
                          type="number" 
                          value={data.age}
                          onChange={(e) => setData({...data, age: e.target.value})}
                          className="w-full px-5 py-4 rounded-2xl bg-fundo-alt border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all"
                          placeholder="Ex: 55"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-texto">Sexo Biológico *</label>
                        <div className="relative">
                          <select
                            value={data.sex}
                            onChange={(e) => setData({...data, sex: e.target.value as 'M' | 'F' | ''})}
                            className="w-full px-5 py-4 rounded-2xl bg-fundo-alt border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all appearance-none text-texto font-medium"
                          >
                            <option value="" disabled>Selecione...</option>
                            <option value="F">Feminino</option>
                            <option value="M">Masculino</option>
                          </select>
                          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-texto">Peso (kg) <span className="text-gray-400 font-normal">(Opcional)</span></label>
                        <input 
                          type="number" 
                          value={data.weight}
                          onChange={(e) => setData({...data, weight: e.target.value})}
                          className="w-full px-5 py-4 rounded-2xl bg-fundo-alt border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all"
                          placeholder="Ex: 75"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-texto">Altura (cm) <span className="text-gray-400 font-normal">(Opcional)</span></label>
                        <input 
                          type="number" 
                          value={data.height}
                          onChange={(e) => setData({...data, height: e.target.value})}
                          className="w-full px-5 py-4 rounded-2xl bg-fundo-alt border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all"
                          placeholder="Ex: 170"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ETAPA 2: HISTÓRICO CLÍNICO */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-10">
                      <h3 className="serif text-3xl font-bold text-texto mb-2">Histórico Clínico</h3>
                      <p className="text-texto-light">Fatores de risco que influenciam a saúde renal.</p>
                    </div>
                    
                    <div className="space-y-6">
                      {[
                        { id: 'hasHypertension', label: 'Possui diagnóstico de Hipertensão (Pressão Alta)?' },
                        { id: 'hasDiabetes', label: 'Possui diagnóstico de Diabetes?' },
                        { id: 'hasKidneyDiseaseHistory', label: 'Possui histórico familiar de doença renal?' },
                        { id: 'hasAlteredExams', label: 'Já teve alguma alteração prévia em exames dos rins?' },
                        { id: 'hasSymptoms', label: 'Apresenta inchaço frequente, espuma na urina ou fadiga excessiva?' },
                      ].map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-fundo-alt border border-gray-100">
                          <span className="text-sm font-medium text-texto">{item.label}</span>
                          <div className="flex gap-2 shrink-0">
                            <button 
                              onClick={() => setData({...data, [item.id]: true})}
                              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${data[item.id as keyof CalculatorData] === true ? 'bg-secundaria text-white shadow-md' : 'bg-white border border-gray-200 text-texto hover:border-secundaria'}`}
                            >
                              Sim
                            </button>
                            <button 
                              onClick={() => setData({...data, [item.id]: false})}
                              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${data[item.id as keyof CalculatorData] === false ? 'bg-gray-800 text-white shadow-md' : 'bg-white border border-gray-200 text-texto hover:border-gray-800'}`}
                            >
                              Não
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ETAPA 3: DADOS LABORATORIAIS */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-10">
                      <h3 className="serif text-3xl font-bold text-texto mb-2">Exames Laboratoriais</h3>
                      <p className="text-texto-light">Insira os valores dos seus exames mais recentes. Se não souber algum, deixe em branco.</p>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="p-6 rounded-3xl bg-blue-50/50 border border-blue-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-6 opacity-10">
                          <Activity size={100} />
                        </div>
                        <div className="relative z-10 grid md:grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-texto flex items-center gap-2">
                              Creatinina no sangue
                              <div className="group relative cursor-help">
                                <Info size={14} className="text-secundaria" />
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 text-center">
                                  Principal marcador da função renal. Geralmente entre 0.7 e 1.2 mg/dL.
                                </div>
                              </div>
                            </label>
                            <div className="relative">
                              <input 
                                type="number" 
                                step="0.01"
                                value={data.creatinine}
                                onChange={(e) => setData({...data, creatinine: e.target.value})}
                                className="w-full px-5 py-4 rounded-2xl bg-white border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all pr-16"
                                placeholder="Ex: 1.1"
                              />
                              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">mg/dL</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-texto flex items-center gap-2">
                              Taxa de Filtração Glomerular (TFG)
                            </label>
                            <div className="relative">
                              <input 
                                type="number" 
                                value={data.egfr}
                                onChange={(e) => setData({...data, egfr: e.target.value})}
                                className="w-full px-5 py-4 rounded-2xl bg-white border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all pr-20"
                                placeholder="Ex: 85"
                              />
                              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">mL/min</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 rounded-3xl bg-fundo-alt border border-gray-100">
                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-texto flex items-center gap-2">
                              Relação Albumina/Creatinina
                              <span className="text-gray-400 font-normal text-xs">(Opcional)</span>
                            </label>
                            <div className="relative">
                              <input 
                                type="number" 
                                value={data.acr}
                                onChange={(e) => setData({...data, acr: e.target.value})}
                                className="w-full px-5 py-4 rounded-2xl bg-white border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all pr-16"
                                placeholder="Ex: 15"
                              />
                              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">mg/g</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-texto flex items-center gap-2">
                              Ureia
                              <span className="text-gray-400 font-normal text-xs">(Opcional)</span>
                            </label>
                            <div className="relative">
                              <input 
                                type="number" 
                                value={data.urea}
                                onChange={(e) => setData({...data, urea: e.target.value})}
                                className="w-full px-5 py-4 rounded-2xl bg-white border border-gray-200 focus:border-principal focus:ring-2 focus:ring-principal/20 outline-none transition-all pr-16"
                                placeholder="Ex: 35"
                              />
                              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium">mg/dL</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="mt-12 flex items-center justify-between pt-8 border-t border-gray-100">
                <button 
                  onClick={handlePrev}
                  className={`flex items-center gap-2 text-texto font-medium hover:text-principal transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                >
                  <ChevronLeft size={20} />
                  Voltar
                </button>
                
                <button 
                  onClick={handleNext}
                  disabled={step === 1 && (!data.age || !data.sex)}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {step === 3 ? 'Ver meu resultado' : 'Próxima etapa'}
                  {step !== 3 && <ChevronRight size={20} />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RESULTADO VISUAL PREMIUM */}
        {step === 4 && result && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="serif text-4xl md:text-5xl font-light text-texto mb-4">
                Seu Resultado <strong className="font-bold text-principal">Estimado</strong>
              </h2>
              <p className="text-texto-light max-w-2xl mx-auto">
                Com base nos dados fornecidos, calculamos uma estimativa do seu risco atual. Lembre-se que esta é uma ferramenta de triagem e não um diagnóstico definitivo.
              </p>
            </div>

            <div className="bg-white rounded-[40px] shadow-[0_30px_80px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden mb-16">
              <div className="grid md:grid-cols-5">
                {/* Gauge Area */}
                <div className={`md:col-span-2 p-10 flex flex-col items-center justify-center text-white relative overflow-hidden ${
                  result.level === 'low' ? 'bg-emerald-500' :
                  result.level === 'moderate' ? 'bg-amber-500' :
                  result.level === 'high' ? 'bg-orange-500' : 'bg-red-600'
                }`}>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                  
                  <div className="relative z-10 text-center">
                    <span className="text-white/80 text-sm font-medium uppercase tracking-widest mb-2 block">Risco Estimado</span>
                    <div className="flex items-baseline justify-center gap-1 mb-2">
                      <span className="text-7xl font-bold tracking-tighter">{result.percentage}</span>
                      <span className="text-3xl font-light">%</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white font-medium text-sm">
                      {result.level === 'low' && 'Risco Baixo'}
                      {result.level === 'moderate' && 'Risco Moderado'}
                      {result.level === 'high' && 'Risco Elevado'}
                      {result.level === 'very_high' && 'Risco Muito Elevado'}
                    </div>
                  </div>
                </div>

                {/* Interpretation Area */}
                <div className="md:col-span-3 p-10 md:p-12 flex flex-col justify-center">
                  <h3 className="serif text-2xl font-bold text-gray-900 mb-4">O que isso significa?</h3>
                  <p className="text-gray-800 font-medium leading-relaxed mb-8 text-lg">
                    {result.message}
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-secundaria shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-800 font-medium">Mantenha a pressão arterial controlada (idealmente abaixo de 130/80 mmHg).</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-secundaria shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-800 font-medium">Controle rigoroso da glicemia, especialmente se for diabético.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-secundaria shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-800 font-medium">Evite anti-inflamatórios não esteroides (como ibuprofeno, diclofenaco) sem orientação médica.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-secundaria shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-800 font-medium">Mantenha-se hidratado conforme a orientação do seu médico.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOCO QUANDO PROCURAR NEFROLOGISTA */}
            <div className="mb-16">
              <div className="text-center mb-10">
                <span className="text-[10px] uppercase tracking-[0.3em] text-secundaria font-bold mb-4 block">
                  ATENÇÃO AOS SINAIS
                </span>
                <h3 className="serif text-3xl md:text-4xl font-light text-texto">
                  Quando procurar o <strong className="font-bold text-principal">Nefrologista?</strong>
                </h3>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Creatinina Elevada', desc: 'Qualquer alteração acima dos valores de referência no exame de sangue.', icon: <Activity size={24} /> },
                  { title: 'Proteína na Urina', desc: 'Presença de espuma persistente na urina ou albuminúria nos exames.', icon: <Droplets size={24} /> },
                  { title: 'Pressão Resistente', desc: 'Hipertensão de difícil controle mesmo usando 3 ou mais medicações.', icon: <HeartPulse size={24} /> },
                  { title: 'Inchaço Frequente', desc: 'Edema nas pernas, tornozelos ou ao redor dos olhos, especialmente pela manhã.', icon: <Info size={24} /> },
                  { title: 'Diabetes Longo', desc: 'Pacientes diabéticos há mais de 5 anos precisam de rastreio renal anual.', icon: <ShieldCheck size={24} /> },
                  { title: 'Histórico Familiar', desc: 'Parentes de primeiro grau com doença renal crônica ou em diálise.', icon: <FileText size={24} /> },
                ].map((item, i) => (
                  <div key={i} className="p-8 rounded-[32px] bg-fundo-alt border border-gray-100 hover:border-secundaria/30 hover:shadow-lg transition-all duration-300 group">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-principal mb-6 shadow-sm group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <h4 className="serif text-xl font-bold text-texto mb-3">{item.title}</h4>
                    <p className="text-sm text-texto-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* BLOCO DE CONVERSÃO */}
            <div className="relative rounded-[40px] overflow-hidden bg-principal text-white p-10 md:p-16 text-center shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551076805-e18690c5e561?q=80&w=2070&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-principal to-transparent"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto mb-8 border border-white/20">
                  <Stethoscope size={36} className="text-secundaria" />
                </div>
                <h3 className="serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  A prevenção é o melhor tratamento.
                </h3>
                <p className="text-white/80 mb-10 text-lg leading-relaxed">
                  A calculadora oferece uma estimativa, mas apenas uma avaliação clínica detalhada pode proteger sua saúde renal de forma efetiva. Não espere os sintomas aparecerem para cuidar dos seus rins.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://wa.me/5567366844442?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Endrigo." target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-secundaria text-white font-bold hover:bg-secundaria-dark transition-colors shadow-[0_0_20px_rgba(96,165,250,0.4)] hover:shadow-[0_0_30px_rgba(96,165,250,0.6)] hover:-translate-y-1">
                    Agendar Consulta Presencial
                  </a>
                  <a href="https://wa.me/5567366844442?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Endrigo." target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-transparent text-white font-bold hover:bg-white/10 transition-colors backdrop-blur-sm border border-white/30">
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <button 
                onClick={() => {
                  setStep(0);
                  setData(INITIAL_DATA);
                  setResult(null);
                  scrollToTop();
                }}
                className="text-texto-light hover:text-principal font-medium transition-colors underline underline-offset-4 flex items-center gap-2 mx-auto"
              >
                <ChevronLeft size={16} />
                Refazer cálculo
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
