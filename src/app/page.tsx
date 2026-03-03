'use client';

import { useState, useRef, useEffect } from 'react';
import { Zap, Send, TrendingUp, Shield, BookOpen, AlertTriangle, ChevronRight } from 'lucide-react';

// Tipos
interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Analogy {
  electric: string;
  bitcoin: string;
  icon: string;
}

// Analogías eléctricas
const analogies: Analogy[] = [
  { electric: "Generación eléctrica", bitcoin: "Minería Bitcoin", icon: "⚡" },
  { electric: "Red eléctrica nacional", bitcoin: "Red descentralizada", icon: "🌐" },
  { electric: "Subestaciones", bitcoin: "Nodos", icon: "🏭" },
  { electric: "Transmisión alta tensión", bitcoin: "Blockchain", icon: "🔗" },
  { electric: "Medidor individual", bitcoin: "Wallet", icon: "📱" },
  { electric: "Control del interruptor", bitcoin: "Autocustodia", icon: "🔐" },
];

// Respuestas del mentor (simuladas - en producción usarías OpenAI API)
const mentorResponses: Record<string, string> = {
  default: `¡Hola! Soy **BitWatt** ⚡, tu mentor de Bitcoin con enfoque energético.

Imagina que Bitcoin es como un sistema eléctrico descentralizado:
- En lugar de una sola planta generadora (banco central), hay miles de "generadores" (mineros) en todo el mundo
- La energía (valor) fluye por cables de alta tensión (la blockchain)
- Cada casa tiene su propio medidor (wallet) que tú controlas

¿Qué te gustaría aprender hoy? Puedo explicarte:
• Cómo funciona la "generación" de Bitcoin (minería)
• Qué es una wallet y cómo es tu "medidor personal"
• Cómo ahorrar de forma responsable (DCA)
• Riesgos y cómo protegerte de "cortos circuitos" (estafas)`,

  mineria: `⚡ **Minería = Generación Eléctrica**

Piensa en una planta generadora: usa combustible para producir electricidad que alimenta toda la red.

En Bitcoin:
- Los **mineros** son como plantas generadoras distribuidas
- En lugar de combustible, usan **poder de cómputo** (energía eléctrica real)
- Producen nuevos bitcoins y **validan transacciones** (como verificar que la electricidad llegue correcta)

🔌 La diferencia clave: no hay "CFE" que controle todo. Miles de generadores independientes compiten y se verifican entre sí.

**Dato técnico:** La red Bitcoin consume energía porque eso es lo que le da seguridad. Es como decir "¿por qué las plantas eléctricas gastan combustible?" - porque así producen algo valioso.`,

  wallet: `📱 **Wallet = Tu Medidor Personal**

En tu casa tienes un medidor eléctrico que registra TU consumo. Solo tú deberías tener acceso a él.

Una **wallet de Bitcoin** funciona igual:
- Registra TUS bitcoins
- Solo tú tienes las "llaves" (clave privada)
- Nadie más puede "desconectarte" si tú controlas el interruptor

🔐 **Tipos de wallet:**
- **Custodia** (exchange): Como rentar - el dueño tiene llave maestra
- **Autocustodia**: Tú eres dueño absoluto - tú tienes el único interruptor

⚠️ **Importante:** "Not your keys, not your coins" = Si no controlas el interruptor, no controlas la energía.`,

  dca: `📊 **DCA = Ahorro Disciplinado**

DCA significa "Dollar Cost Averaging" - comprar una cantidad fija regularmente, sin importar el precio.

⚡ **Analogía eléctrica:** Es como pagar tu recibo de luz cada mes. No esperas a que "baje el precio de la electricidad" - simplemente pagas lo que necesitas, consistentemente.

**Ejemplo educativo (NO es recomendación):**
- Supón que ahorras $500 MXN semanales
- Algunas semanas el precio está alto, otras bajo
- Al final del año, tu "costo promedio" se balancea

📈 **Escenarios posibles:**
- Alcista: El precio sube → tu ahorro vale más
- Base: El precio lateral → mantienes poder adquisitivo  
- Bajista: El precio baja → compras más barato pero vale menos temporalmente

⚠️ **Recuerda:** Esto es educación, no consejo financiero. Nunca inviertas lo que no puedes perder.`,

  riesgos: `🚨 **Riesgos = Cortos Circuitos**

En electricidad, un corto circuito puede dañar todo tu sistema. En Bitcoin hay riesgos similares:

⚠️ **Riesgos reales:**
1. **Volatilidad** - El precio sube y baja bruscamente (como picos de voltaje)
2. **Pérdida de llaves** - Si pierdes tu clave privada, pierdes acceso para siempre
3. **Estafas** - "Dobla tu Bitcoin" es SIEMPRE fraude
4. **Exchanges quebrados** - Si no es tu wallet, no es tu dinero

🛡️ **Protecciones (como un regulador de voltaje):**
- Nunca inviertas dinero que necesitas para vivir
- Ten un fondo de emergencia PRIMERO (3-6 meses de gastos)
- Usa autocustodia cuando tengas montos importantes
- Desconfía de "rendimientos garantizados"

**Regla de oro:** Si suena demasiado bueno para ser verdad, es una estafa.`,

  autocustodia: `🔐 **Autocustodia = Control del Interruptor**

Imagina que CFE pudiera cortarte la luz cuando quisiera, sin razón. ¿Te gustaría?

En el sistema bancario tradicional:
- El banco puede congelar tu cuenta
- El gobierno puede ordenar bloqueos
- Tú "pides permiso" para usar TU dinero

Con **autocustodia Bitcoin:**
- Tú tienes el interruptor principal
- Nadie puede "cortarte la energía"
- La responsabilidad es 100% tuya

🔧 **Cómo hacerlo:**
1. Usa una wallet de autocustodia (BlueWallet, Muun, etc.)
2. Guarda tu "semilla" (12-24 palabras) en papel, NUNCA digital
3. Haz pruebas con montos pequeños primero

⚡ **Recuerda:** Con gran poder viene gran responsabilidad. Perder tu semilla = perder acceso para siempre.`
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  
  if (lower.includes('miner') || lower.includes('minería') || lower.includes('minar')) {
    return mentorResponses.mineria;
  }
  if (lower.includes('wallet') || lower.includes('cartera') || lower.includes('medidor')) {
    return mentorResponses.wallet;
  }
  if (lower.includes('dca') || lower.includes('ahorro') || lower.includes('ahorrar') || lower.includes('invertir')) {
    return mentorResponses.dca;
  }
  if (lower.includes('riesgo') || lower.includes('estafa') || lower.includes('peligro') || lower.includes('seguro')) {
    return mentorResponses.riesgos;
  }
  if (lower.includes('custodia') || lower.includes('llave') || lower.includes('semilla') || lower.includes('control')) {
    return mentorResponses.autocustodia;
  }
  
  return mentorResponses.default;
}

// Componente de Simulador DCA
function DCASimulator() {
  const [weeklyAmount, setWeeklyAmount] = useState(500);
  const [weeks, setWeeks] = useState(52);
  const [scenario, setScenario] = useState<'bull' | 'base' | 'bear'>('base');
  
  const scenarios = {
    bull: { name: 'Alcista', multiplier: 2.5, color: 'text-green-400' },
    base: { name: 'Base', multiplier: 1.2, color: 'text-yellow-400' },
    bear: { name: 'Bajista', multiplier: 0.6, color: 'text-red-400' }
  };
  
  const totalInvested = weeklyAmount * weeks;
  const finalValue = totalInvested * scenarios[scenario].multiplier;
  
  return (
    <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
      <h3 className="text-lg font-bold text-orange-400 mb-4 flex items-center gap-2">
        <TrendingUp size={20} />
        Simulador DCA Educativo
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm text-zinc-400">Ahorro semanal (MXN)</label>
          <input
            type="range"
            min="100"
            max="2000"
            step="100"
            value={weeklyAmount}
            onChange={(e) => setWeeklyAmount(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
          <span className="text-orange-400 font-bold">${weeklyAmount}</span>
        </div>
        
        <div>
          <label className="text-sm text-zinc-400">Semanas de ahorro</label>
          <input
            type="range"
            min="12"
            max="208"
            step="4"
            value={weeks}
            onChange={(e) => setWeeks(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
          <span className="text-orange-400 font-bold">{weeks} semanas ({Math.round(weeks/52 * 10) / 10} años)</span>
        </div>
        
        <div className="flex gap-2">
          {Object.entries(scenarios).map(([key, { name, color }]) => (
            <button
              key={key}
              onClick={() => setScenario(key as 'bull' | 'base' | 'bear')}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                scenario === key 
                  ? 'bg-zinc-700 ring-2 ring-orange-500' 
                  : 'bg-zinc-800 hover:bg-zinc-700'
              } ${color}`}
            >
              {name}
            </button>
          ))}
        </div>
        
        <div className="bg-zinc-800 rounded-lg p-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-zinc-400">Total ahorrado:</span>
            <span className="font-bold">${totalInvested.toLocaleString()} MXN</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-400">Valor escenario {scenarios[scenario].name.toLowerCase()}:</span>
            <span className={`font-bold ${scenarios[scenario].color}`}>
              ${Math.round(finalValue).toLocaleString()} MXN
            </span>
          </div>
        </div>
        
        <p className="text-xs text-zinc-500 flex items-start gap-1">
          <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
          Simulación educativa. No es predicción ni consejo financiero. El pasado no garantiza resultados futuros.
        </p>
      </div>
    </div>
  );
}

// Componente principal
export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: mentorResponses.default,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'analogies' | 'simulator'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simular delay de respuesta
    setTimeout(() => {
      const response = getResponse(input);
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };
  
  const quickQuestions = [
    "¿Qué es la minería?",
    "¿Cómo funciona una wallet?",
    "Explícame el DCA",
    "¿Cuáles son los riesgos?",
    "¿Qué es autocustodia?"
  ];
  
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-zinc-900/80 backdrop-blur-lg border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center glow-orange">
                <Zap size={24} className="text-black" />
              </div>
              <div>
                <h1 className="font-bold text-lg">BitWatt</h1>
                <p className="text-xs text-zinc-400">Mentor Bitcoin con enfoque energético</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-500">
              <Shield size={14} />
              <span>Educación responsable</span>
            </div>
          </div>
        </div>
      </header>
      
      {/* Tabs */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex gap-1">
            {[
              { id: 'chat', label: 'Chat', icon: Send },
              { id: 'analogies', label: 'Analogías', icon: Zap },
              { id: 'simulator', label: 'Simulador DCA', icon: TrendingUp }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-400'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 max-w-4xl mx-auto w-full">
        {activeTab === 'chat' && (
          <div className="flex flex-col h-[calc(100vh-180px)]">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-orange-600 text-white rounded-br-md'
                        : 'bg-zinc-800 text-zinc-100 rounded-bl-md'
                    }`}
                  >
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">
                      {message.content.split('\n').map((line, i) => (
                        <p key={i} className={line.startsWith('**') ? 'font-bold' : ''}>
                          {line.replace(/\*\*/g, '')}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-zinc-800 rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-zinc-500 rounded-full typing-dot"></span>
                      <span className="w-2 h-2 bg-zinc-500 rounded-full typing-dot"></span>
                      <span className="w-2 h-2 bg-zinc-500 rounded-full typing-dot"></span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
            
            {/* Quick questions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-zinc-500 mb-2">Preguntas rápidas:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map(q => (
                    <button
                      key={q}
                      onClick={() => setInput(q)}
                      className="text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                    >
                      {q}
                      <ChevronRight size={12} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-zinc-900 border-t border-zinc-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta sobre Bitcoin, wallets, ahorro..."
                  className="flex-1 bg-zinc-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:text-zinc-500"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-700 disabled:text-zinc-500 text-white rounded-xl px-4 py-3 transition-colors"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </div>
        )}
        
        {activeTab === 'analogies' && (
          <div className="p-4 space-y-4">
            <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
              <h2 className="text-xl font-bold text-orange-400 mb-2 flex items-center gap-2">
                <BookOpen size={24} />
                Bitcoin explicado con electricidad
              </h2>
              <p className="text-zinc-400 text-sm mb-6">
                Conceptos de Bitcoin traducidos a términos del sistema eléctrico que ya conoces.
              </p>
              
              <div className="grid gap-4 md:grid-cols-2">
                {analogies.map((a, i) => (
                  <div key={i} className="bg-zinc-800 rounded-lg p-4 hover:bg-zinc-750 transition-colors">
                    <div className="text-2xl mb-2">{a.icon}</div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-blue-400 font-medium">{a.electric}</span>
                      <span className="text-zinc-500">→</span>
                      <span className="text-orange-400 font-medium">{a.bitcoin}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-900/30 to-orange-900/30 rounded-xl p-6 border border-zinc-700">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <Zap className="text-yellow-400" size={20} />
                ¿Por qué esta analogía?
              </h3>
              <p className="text-zinc-300 text-sm leading-relaxed">
                Si trabajas en el sector eléctrico, ya entiendes redes distribuidas, generación, 
                transmisión y medición. Bitcoin funciona con principios similares, solo que en lugar 
                de transmitir electricidad, transmite valor de forma descentralizada.
              </p>
            </div>
          </div>
        )}
        
        {activeTab === 'simulator' && (
          <div className="p-4 space-y-4">
            <DCASimulator />
            
            <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
              <h3 className="font-bold text-orange-400 mb-3 flex items-center gap-2">
                <Shield size={20} />
                Antes de ahorrar en Bitcoin...
              </h3>
              <ul className="space-y-2 text-sm text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  Ten un fondo de emergencia (3-6 meses de gastos)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  Paga tus deudas de alto interés primero
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  Nunca inviertas dinero que necesitas para vivir
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  Entiende que el precio puede bajar 50% o más
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  Aprende sobre autocustodia antes de comprar grandes cantidades
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 py-4">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs text-zinc-500">
          <p className="flex items-center justify-center gap-1">
            <AlertTriangle size={12} />
            Contenido educativo. No es asesoría financiera. Investiga por tu cuenta.
          </p>
        </div>
      </footer>
    </main>
  );
}
