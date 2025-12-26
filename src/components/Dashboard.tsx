"use client";

import { ArrowUpRight, ArrowDownRight, Users, DollarSign, FileText, BarChart3, LucideIcon } from "lucide-react"; // Using Lucide icons until Recharts is installed/configured

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
    icon: LucideIcon;
    colorClass: string;
}

const StatCard = ({ title, value, change, isPositive, icon: Icon, colorClass }: StatCardProps) => (
    <div className={`glass-card p-6 relative overflow-hidden`}>
        <div className={`absolute top-0 right-0 p-4 opacity-10 ${colorClass}`}>
            <Icon size={80} />
        </div>
        <div className="relative z-10">
            <div className={`p-3 rounded-2xl w-fit mb-4 ${colorClass} text-white shadow-lg`}>
                <Icon size={32} />
            </div>
            <h3 className="text-gray-500 font-medium text-lg mb-1">{title}</h3>
            <p className="text-4xl font-bold text-gray-800 tracking-tight">{value}</p>

            <div className="flex items-center mt-4 gap-2">
                <span className={`flex items-center px-2 py-1 rounded-lg text-sm font-bold ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {isPositive ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
                    {change}
                </span>
                <span className="text-gray-400 text-sm">vs. mes anterior</span>
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-4xl font-bold text-gray-800">Hola, Usuario 👋</h2>
                    <p className="text-xl text-gray-500 mt-2">Aquí está el resumen de tu negocio hoy.</p>
                </div>
                <button className="btn-primary flex items-center gap-2 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
                    <span>+ Nuevo Archivo</span>
                </button>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                    title="Ingresos Totales"
                    value="$12,450"
                    change="+15%"
                    isPositive={true}
                    icon={DollarSign}
                    colorClass="bg-gradient-to-br from-indigo-500 to-purple-500"
                />
                <StatCard
                    title="Archivos Activos"
                    value="128"
                    change="+4"
                    isPositive={true}
                    icon={FileText}
                    colorClass="bg-gradient-to-br from-pink-500 to-rose-500"
                />
                <StatCard
                    title="Clientes Nuevos"
                    value="24"
                    change="-2%"
                    isPositive={false}
                    icon={Users}
                    colorClass="bg-gradient-to-br from-amber-400 to-orange-500"
                />
            </div>

            {/* Main Content Area - Placeholder for Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-96">
                <div className="lg:col-span-2 glass-card p-8 flex flex-col justify-center items-center text-center border-2 border-dashed border-gray-300">
                    <div className="bg-indigo-50 p-6 rounded-full mb-4">
                        <BarChart3 size={48} className="text-indigo-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700">Estadísticas de Rendimiento</h3>
                    <p className="text-gray-500">Los gráficos detallados aparecerán aquí pronto...</p>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Avisos Recientes</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/50 transition-colors cursor-pointer">
                                <div className="w-2 h-2 mt-2 rounded-full bg-pink-500 shrink-0" />
                                <div>
                                    <p className="font-semibold text-gray-700">Recordatorio de Pago</p>
                                    <p className="text-sm text-gray-500">Vence mañana a las 12:00 PM</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
