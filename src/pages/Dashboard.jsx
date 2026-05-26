import { useEffect, useState } from "react";
import API from "../api/axios";
import ContactCard from "../components/ContactCard";
import toast from "react-hot-toast";
import { Search, Plus, LogOut } from "lucide-react";
import ContactModal from "../components/ContactModal";
import EditContactModal from "../components/EditContactModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import Loader from "../components/Loader";

export default function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedArea, setSelectedArea] = useState("All");
  const areas = [
    "All",
    "લાભદીપ",
    "શ્રીનાથજી",
    "ધરમનગર",
    "પ્રિયદર્શન",
  ];

  const getContacts = async () => {
    try {
      setLoading(true);

      const res = await API.get("/contacts");

      setContacts(res.data);
    } catch (err) {
      toast.error("Failed to fetch contacts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  const deleteContact = (id) => {
    setDeleteId(id);
    setDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await API.delete(`/contacts/${deleteId}`);

      setContacts(
        contacts.filter(
          (contact) => contact._id !== deleteId
        )
      );

      toast.success("Contact deleted");

      setDeleteModal(false);
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = contact.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesArea =
      selectedArea === "All"
        ? true
        : contact.name.includes(selectedArea);

    return matchesSearch && matchesArea;
  });

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-125 h-125 bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10">

        {/* HEADER */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5">

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

              {/* TITLE */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Contacts CRM
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                  Production grade contact management
                </p>
              </div>

              {/* LOGOUT */}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.href = "/";
                }}
                className="
                w-full
                sm:w-auto
                bg-red-500/10
                hover:bg-red-500/20
                border
                border-red-500/20
                px-5
                py-3
                rounded-2xl
                flex
                items-center
                justify-center
                gap-2
                transition-all
              "
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </header>

        {/* MAIN */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

          {/* TOP BAR */}
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between mb-8 sm:mb-10">

            {/* SEARCH */}
            <div className="relative w-full lg:max-w-md">
              <Search
                size={18}
                className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
              />

              <input
                type="text"
                placeholder="Search contacts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
                w-full
                bg-white/5
                border
                border-white/10
                rounded-2xl
                py-3.5
                sm:py-4
                pl-12
                pr-4
                outline-none
                focus:border-blue-500
                transition-all
                placeholder:text-slate-500
              "
              />
            </div>

            {/* ADD BUTTON */}
            <button
              onClick={() => setOpenModal(true)}
              className="
              w-full
              sm:w-auto
              bg-blue-600
              hover:bg-blue-500
              px-6
              py-3.5
              sm:py-4
              rounded-2xl
              font-semibold
              flex
              items-center
              justify-center
              gap-2
              transition-all
              shadow-lg
              shadow-blue-600/20
            "
            >
              <Plus size={20} />
              Add Contact
            </button>
            {/* AREA FILTERS */}
            <div className="flex flex-wrap gap-1 mt-1">
              {areas.map((area) => (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={`
                    px-2.5
                    py-2.5
                    rounded-2xl
                    text-sm
                    font-medium
                    transition-all
                    border
                    ${selectedArea === area
                      ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20"
                      : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }
                  `}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* EMPTY STATE */}
          {filteredContacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24 sm:py-32">

              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-6">
                <Plus size={32} className="text-slate-500" />
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-slate-300">
                No Contacts Found
              </h2>

              <p className="text-slate-500 mt-3 max-w-md">
                Start building your contact list by creating your first contact.
              </p>
            </div>
          ) : (

            /* CONTACT GRID */
            <div
              className="
              grid
              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-3
              gap-5
              sm:gap-7
            "
            >
              {filteredContacts.map((contact) => (
                <ContactCard
                  key={contact._id}
                  contact={contact}
                  onDelete={deleteContact}
                  onEdit={(contact) => {
                    setSelectedContact(contact);
                    setEditModal(true);
                  }}
                />
              ))}
            </div>
          )}

          {/* MODALS */}
          <ContactModal
            isOpen={openModal}
            onClose={() => setOpenModal(false)}
            contacts={contacts}
            setContacts={setContacts}
          />

          <EditContactModal
            isOpen={editModal}
            onClose={() => setEditModal(false)}
            contact={selectedContact}
            contacts={contacts}
            setContacts={setContacts}
          />

          <DeleteConfirmationModal
            isOpen={deleteModal}
            onClose={() => setDeleteModal(false)}
            onConfirm={confirmDelete}
          />
        </main>
      </div>
    </div>
  );
}