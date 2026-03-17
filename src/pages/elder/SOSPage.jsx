import { Pencil, PhoneCall, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SOSButton from "../../components/SOSButton";
import {
  addEmergencyContact,
  removeEmergencyContact,
  updateEmergencyContact,
} from "../../store/authSlice";
import { addToast, triggerSOS } from "../../store/uiSlice";

function SOSPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const helpers = useSelector((state) => state.helpers.list);
  const [alertSent, setAlertSent] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    relation: "",
  });

  const contacts = user?.emergencyContacts ?? [];
  const nearestHelper = [...helpers]
    .filter((helper) => helper.available)
    .sort((left, right) => left.distance - right.distance)[0];

  const handleSOS = () => {
    dispatch(triggerSOS());
    dispatch(
      addToast({
        type: "sos",
        title: "SOS activated",
        message: "Emergency alerts have been sent to your contacts and nearby helpers.",
      }),
    );
    setAlertSent(true);
  };

  const submitContact = (event) => {
    event.preventDefault();

    if (editingId) {
      dispatch(
        updateEmergencyContact({
          id: editingId,
          updates: form,
        }),
      );
    } else {
      dispatch(
        addEmergencyContact({
          id: `contact-${Date.now()}`,
          ...form,
        }),
      );
    }

    dispatch(
      addToast({
        type: "success",
        title: editingId ? "Contact updated" : "Contact added",
        message: "Emergency contacts are ready to use.",
      }),
    );
    setEditingId(null);
    setForm({ name: "", phone: "", relation: "" });
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="panel p-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">Emergency support</p>
        <h1 className="mt-3 text-4xl font-bold">One tap for immediate help</h1>
        <div className="mt-8">
          <SOSButton onClick={handleSOS} />
        </div>
        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-stone-600">
          Use SOS when you need immediate help from nearby helpers and your saved emergency contacts.
        </p>
        {alertSent ? (
          <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            Alert sent successfully. Help is on the way.
          </div>
        ) : null}

        {nearestHelper ? (
          <div className="mt-8 rounded-[32px] bg-stone-50 p-5 text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              Nearest available helper
            </p>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-secondary/10 text-3xl">
                {nearestHelper.avatar}
              </div>
              <div>
                <p className="text-xl font-bold">{nearestHelper.name}</p>
                <p className="text-sm text-stone-500">
                  {nearestHelper.distance} km away • {nearestHelper.phone}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="space-y-6">
        <div className="panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Emergency contacts</p>
              <h2 className="mt-2 text-2xl font-bold">Add or update your trusted contacts</h2>
            </div>
            <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              {contacts.length} saved
            </span>
          </div>

          <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={submitContact}>
            <input
              className="soft-input"
              type="text"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Contact name"
              required
            />
            <input
              className="soft-input"
              type="tel"
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              placeholder="Phone number"
              required
            />
            <input
              className="soft-input sm:col-span-2"
              type="text"
              value={form.relation}
              onChange={(event) => setForm((current) => ({ ...current, relation: event.target.value }))}
              placeholder="Relation"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              {editingId ? "Update contact" : "Add contact"}
            </button>
          </form>
        </div>

        <div className="panel p-6">
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div key={contact.id} className="rounded-3xl bg-stone-50 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-lg font-bold">{contact.name}</p>
                    <p className="mt-1 text-sm text-stone-500">
                      {contact.relation} • {contact.phone}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(contact.id);
                        setForm({
                          name: contact.name,
                          phone: contact.phone,
                          relation: contact.relation,
                        });
                      }}
                      className="rounded-full bg-stone-200 px-4 py-2 text-sm font-semibold text-stone-700"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Pencil className="h-4 w-4" />
                        Edit
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(removeEmergencyContact(contact.id))}
                      className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {contacts.length === 0 ? (
              <div className="rounded-3xl bg-stone-50 p-6 text-sm text-stone-500">
                Add at least one emergency contact so SOS alerts reach someone you trust.
              </div>
            ) : null}
          </div>
        </div>

        <div className="panel p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-rose-100 p-3 text-rose-700">
              <PhoneCall className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Emergency guidance</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                Stay where you are if it is safe, keep your phone nearby, and watch for callbacks
                from your contacts or assigned helper.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SOSPage;
