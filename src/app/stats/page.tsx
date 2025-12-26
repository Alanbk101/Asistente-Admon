"use client";

import { BarChart3 } from "lucide-react";

export default function StatsPage() {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="bg-indigo-100 p-6 rounded-full mb-6">
                <BarChart3 size={64} className="text-indigo-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Estadísticas Detalladas</h2>
            <p className="text-gray-500 text-xl max-w-md">
                Pronto podrás ver análisis profundos de todos tus movimientos financieros y administrativos aquí.
            </p>
        </div>
    );
}
