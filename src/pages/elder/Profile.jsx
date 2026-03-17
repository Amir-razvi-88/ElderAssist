import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addEmergencyContact,
  removeEmergencyContact,
  updateEmergencyContact,
  updateProfile,
} from "../../store/authSlice";
import { addToast } from "../../store/uiSlice";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [profileForm, setProfileForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    address: "",
  });
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    relation: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    setProfileForm({
      name: user?.name ?? "",
      age: user?.age ?? "",
      phone: user?.phone ?? "",
      email: user?.email ?? "",
      address: user?.address ?? "",
    });
  }, [user]);

  const saveProfile = (event) => {
    event.preventDefault();
    dispatch(updateProfile({ ...profileForm, age: Number(profileForm.age) }));
    dispatch(
      addToast({
        type: "success",
        title: "Profile updated",
        message: "Your account details were saved successfully.",
      }),
    );
  };

  const saveContact = (event) => {
    event.preventDefault();

    if (editingId) {
      dispatch(updateEmergencyContact({ id: editingId, updates: contactForm }));
    } else {
      dispatch(addEmergencyContact({ id: `contact-${Date.now()}`, ...contactForm }));
    }

    setEditingId(null);
    setContactForm({ name: "", phone: "", relation: "" });
    dispatch(
      addToast({
        type: "success",
        title: "Contacts updated",
        message: "Emergency contact details are now up to date.",
      }),
    );
  };

  const changePassword = (event) => {
    event.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      dispatch(
        addToast({
          type: "error",
          title: "Passwords do not match",
          message: "Please enter the same new password twice.",
        }),
      );
      return;
    }

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    dispatch(
      addToast({
        type: "success",
        title: "Password changed",
        message: "This mock password change has been saved locally.",
      }),
    );
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[32px] bg-primary/10 text-5xl">
            {user?.avatar ?? "👵🏽"}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Profile</p>
            <h1 className="mt-2 text-4xl font-bold">{user?.name}</h1>
            <p className="mt-2 text-sm text-stone-500">
              {user?.age} years old • {user?.phone} • {user?.email}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
        <form className="panel p-6" onSubmit={saveProfile}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Personal details</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-600">Full name</label>
              <input
                className="soft-input"
                type="text"
                value={profileForm.name}
                onChange={(event) =>
                  setProfileForm((current) => ({ ...current, name: event.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-600">Age</label>
              <input
                className="soft-input"
                type="number"
                value={profileForm.age}
                onChange={(event) =>
                  setProfileForm((current) => ({ ...current, age: event.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-600">Phone</label>
              <input
                className="soft-input"
                type="tel"
                value={profileForm.phone}
                onChange={(event) =>
                  setProfileForm((current) => ({ ...current, phone: event.target.value }))
                }
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-stone-600">Email</label>
              <input
                className="soft-input"
                type="email"
                value={profileForm.email}
                onChange={(event) =>
                  setProfileForm((current) => ({ ...current, email: event.target.value }))
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-stone-600">Address</label>
              <input
                className="soft-input"
                type="text"
                value={profileForm.address}
                onChange={(event) =>
                  setProfileForm((current) => ({ ...current, address: event.target.value }))
                }
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-6 rounded-full bg-primary px-5 py-4 text-sm font-semibold text-white"
          >
            Save profile
          </button>
        </form>

        <div className="space-y-6">
          <div className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
              Emergency contacts
            </p>
            <form className="mt-6 grid gap-4" onSubmit={saveContact}>
              <input
                className="soft-input"
                type="text"
                value={contactForm.name}
                onChange={(event) =>
                  setContactForm((current) => ({ ...current, name: event.target.value }))
                }
                placeholder="Contact name"
              />
              <input
                className="soft-input"
                type="tel"
                value={contactForm.phone}
                onChange={(event) =>
                  setContactForm((current) => ({ ...current, phone: event.target.value }))
                }
                placeholder="Phone number"
              />
              <input
                className="soft-input"
                type="text"
                value={contactForm.relation}
                onChange={(event) =>
                  setContactForm((current) => ({ ...current, relation: event.target.value }))
                }
                placeholder="Relation"
              />
              <button
                type="submit"
                className="rounded-full bg-secondary px-5 py-4 text-sm font-semibold text-white"
              >
                {editingId ? "Update contact" : "Add contact"}
              </button>
            </form>

            <div className="mt-6 space-y-3">
              {(user?.emergencyContacts ?? []).map((contact) => (
                <div key={contact.id} className="rounded-3xl bg-stone-50 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">{contact.name}</p>
                      <p className="text-sm text-stone-500">
                        {contact.relation} • {contact.phone}
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(contact.id);
                          setContactForm({
                            name: contact.name,
                            phone: contact.phone,
                            relation: contact.relation,
                          });
                        }}
                        className="rounded-full bg-stone-200 px-4 py-2 text-sm font-semibold text-stone-700"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(removeEmergencyContact(contact.id))}
                        className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form className="panel p-6" onSubmit={changePassword}>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Change password</p>
            <div className="mt-6 space-y-4">
              <input
                className="soft-input"
                type="password"
                value={passwordForm.currentPassword}
                onChange={(event) =>
                  setPasswordForm((current) => ({
                    ...current,
                    currentPassword: event.target.value,
                  }))
                }
                placeholder="Current password"
              />
              <input
                className="soft-input"
                type="password"
                value={passwordForm.newPassword}
                onChange={(event) =>
                  setPasswordForm((current) => ({
                    ...current,
                    newPassword: event.target.value,
                  }))
                }
                placeholder="New password"
              />
              <input
                className="soft-input"
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(event) =>
                  setPasswordForm((current) => ({
                    ...current,
                    confirmPassword: event.target.value,
                  }))
                }
                placeholder="Confirm new password"
              />
            </div>
            <button
              type="submit"
              className="mt-6 rounded-full bg-primary px-5 py-4 text-sm font-semibold text-white"
            >
              Change password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
