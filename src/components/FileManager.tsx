"use client";

import { FileText, Image as ImageIcon, MoreVertical, UploadCloud } from "lucide-react";

export default function FileManager() {
    const files = [
        { name: "Contrato_Cliente_A.pdf", type: "pdf", date: "20 Dic, 2023", size: "2.4 MB" },
        { name: "Factura_Dic_2023.pdf", type: "pdf", date: "19 Dic, 2023", size: "1.1 MB" },
        { name: "Logo_Empresa.png", type: "image", date: "15 Dic, 2023", size: "4.5 MB" },
        { name: "Presupuesto_2024.xlsx", type: "sheet", date: "10 Dic, 2023", size: "850 KB" },
        { name: "Notas_Reunion.docx", type: "doc", date: "05 Dic, 2023", size: "12 KB" },
        { name: "Inventario.xlsx", type: "sheet", date: "01 Dic, 2023", size: "1.2 MB" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800">Mis Archivos</h2>
                <button className="btn-primary flex items-center gap-2">
                    <UploadCloud size={20} />
                    <span>Subir Archivo</span>
                </button>
            </div>

            {/* Upload Area */}
            <div className="glass-panel border-2 border-dashed border-indigo-300 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/60 transition-colors">
                <div className="bg-indigo-100 p-4 rounded-full mb-3 text-indigo-500">
                    <UploadCloud size={32} />
                </div>
                <p className="text-lg font-medium text-gray-700">Arrastra archivos aquí o haz clic para subir</p>
                <p className="text-sm text-gray-500">Soporta PDF, DOCX, PNG, JPG (Máx 10MB)</p>
            </div>

            {/* Files Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {files.map((file, idx) => (
                    <div key={idx} className="glass-card p-4 flex flex-col justify-between h-48 group relative">
                        <button className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                            <MoreVertical size={20} />
                        </button>

                        <div className="mt-2 text-indigo-500 group-hover:scale-110 transition-transform duration-300 origin-top-left">
                            {file.type === 'pdf' || file.type === 'doc' || file.type === 'sheet' ?
                                <FileText size={48} className={file.type === 'pdf' ? 'text-red-400' : file.type === 'doc' ? 'text-blue-400' : 'text-green-500'} /> :
                                <ImageIcon size={48} className="text-purple-400" />
                            }
                        </div>

                        <div>
                            <h3 className="font-semibold text-gray-700 truncate mb-1" title={file.name}>{file.name}</h3>
                            <div className="flex justify-between text-xs text-gray-500">
                                <span>{file.date}</span>
                                <span>{file.size}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
