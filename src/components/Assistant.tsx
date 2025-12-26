"use client";

import { Bot, Lightbulb, CheckCircle2 } from "lucide-react";

export default function Assistant() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-4 shadow-lg animate-bounce-slow">
                    <Bot size={40} />
                </div>
                <h2 className="text-3xl font-bold text-gray-800">Asistente Inteligente</h2>
                <p className="text-gray-500 text-lg">¿En qué puedo ayudarte hoy con tu negocio?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6 border-l-4 border-indigo-500">
                    <h3 className="flex items-center gap-2 font-bold text-xl text-gray-800 mb-3">
                        <Lightbulb className="text-yellow-500" />
                        Consejo del Día
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                        Para mejorar el flujo de caja, intenta enviar recordatorios de pago 3 días antes de la fecha de vencimiento. Las empresas que hacen esto reducen los pagos tardíos en un 25%.
                    </p>
                </div>

                <div className="glass-card p-6 border-l-4 border-pink-500">
                    <h3 className="flex items-center gap-2 font-bold text-xl text-gray-800 mb-3">
                        <CheckCircle2 className="text-green-500" />
                        Tareas Sugeridas
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3 text-gray-700">
                            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                            <span>Revisar facturas pendientes de Nov.</span>
                        </li>
                        <li className="flex items-center gap-3 text-gray-700">
                            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                            <span>Actualizar inventario de productos.</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="glass-panel p-6 mt-8">
                <h3 className="font-bold text-lg text-gray-700 mb-4">Preguntas Frecuentes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['¿Cómo calculo mis impuestos?', 'Plantilla de cotización', 'Organizar empleados'].map((q, i) => (
                        <button key={i} className="p-4 rounded-xl bg-white/50 border border-indigo-100 hover:bg-indigo-50 text-indigo-700 font-medium transition-colors text-left">
                            {q}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
