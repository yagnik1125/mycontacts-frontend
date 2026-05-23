import { useState } from "react";
import { X, User, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function ContactModal({
    isOpen,
    onClose,
    setContacts,
    contacts,
}) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await API.post("/contacts", form);

            setContacts([res.data, ...contacts]);

            toast.success("Contact created");

            onClose();

            setForm({
                name: "",
                email: "",
                phone: "",
            });
        } catch (err) {
            toast.error(
                err.response?.data?.message ||
                "Failed to create contact"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="
                        fixed
                        inset-0
                        z-100
                        bg-black/70
                        backdrop-blur-sm
                        flex
                        items-center
                        justify-center
                        p-3
                        sm:p-5
                        overflow-y-auto
                    "
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 40 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 40 }}
                        className="
                            w-fit
                            max-w-fit
                            max-h-[90vh]
                            overflow-y-auto
                            rounded-[28px]
                            sm:rounded-4xl
                            border
                            border-white/10
                            bg-[#0f172a]
                            p-5
                            sm:p-8
                            shadow-2xl
                        "
                    >
                        <div className="flex items-center justify-between mb-6 sm:mb-8">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-black">
                                    Add Contact
                                </h2>

                                <p className="text-slate-400 mt-2">
                                    Create a new contact
                                </p>
                            </div>

                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all"
                                />
                            </div>

                            {/* <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all"
                />
              </div> */}

                            <div className="relative">
                                <Phone
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="text"
                                    placeholder="Phone Number"
                                    required
                                    value={form.phone}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            phone: e.target.value,
                                        })
                                    }
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 sm:py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all"
                                />
                            </div>

                            <button
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-500 rounded-2xl py-3.5 sm:py-4 font-semibold transition-all disabled:opacity-50"
                            >
                                {loading ? "Creating..." : "Create Contact"}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}