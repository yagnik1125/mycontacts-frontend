import {
    Mail,
    Phone,
    Trash2,
    Pencil,
    UserCircle2,
    PhoneCall,
} from "lucide-react";

export default function ContactCard({
    contact,
    onDelete,
    onEdit,
}) {
    return (
        <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 hover:border-blue-500/30 transition-all hover:-translate-y-1">

            <div className="absolute inset-0 bg-linear-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all" />

            <div className="relative z-10">

                <div className="flex items-start justify-between">

                    <div className="flex items-center gap-4">

                        <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">
                            <UserCircle2 size={30} className="text-blue-400" />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold">
                                {contact.name}
                            </h2>

                            <p className="text-slate-400 text-md">
                                {contact.phone}
                            </p>
                        </div>
                    </div>
                </div>

                {/* <div className="space-y-4 mt-8">

                    <div className="flex items-center gap-3 text-slate-300">
                        <Phone size={18} className="text-cyan-400" />
                        <span>{contact.phone}</span>
                    </div>
                </div> */}

                <div className="grid grid-cols-3 gap-4 mt-8">

                    <a
                        href={`tel:${contact.phone}`}
                        className="bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 py-3 rounded-2xl flex items-center justify-center transition-all"
                    >
                        <PhoneCall size={18} className="text-green-400" />
                    </a>

                    <button
                        onClick={() => onEdit(contact)}
                        className="bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-500/20 py-3 rounded-2xl flex items-center justify-center transition-all"
                    >
                        <Pencil size={18} className="text-yellow-400" />
                    </button>

                    <button
                        onClick={() => onDelete(contact._id)}
                        className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 py-3 rounded-2xl flex items-center justify-center transition-all"
                    >
                        <Trash2 size={18} className="text-red-400" />
                    </button>
                </div>
            </div>
        </div>
    );
}