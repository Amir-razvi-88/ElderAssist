import { Search } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelected } from "../../store/helperSlice";
import { toggleUserStatus } from "../../store/authSlice";
import { addToast } from "../../store/uiSlice";

function ManageUsers() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.auth.users);
  const helpers = useSelector((state) => state.helpers.list);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const visibleUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleViewProfile = (user) => {
    if (user.role !== "youth") {
      dispatch(
        addToast({
          type: "success",
          title: "Profile preview unavailable",
          message: "Only helper profiles are fully viewable in this demo.",
        }),
      );
      return;
    }

    const helper = helpers.find((item) => item.email === user.email || item.name === user.name);

    if (!helper) {
      dispatch(
        addToast({
          type: "error",
          title: "Helper not found",
          message: "No matching helper profile was found for this user.",
        }),
      );
      return;
    }

    dispatch(setSelected(helper.id));
    navigate("/helper-profile");
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Users</p>
        <h1 className="mt-3 text-4xl font-bold">Manage platform members</h1>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.6fr]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input
              className="soft-input pl-12"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name or email"
            />
          </label>
          <select
            className="soft-input"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
          >
            <option value="all">All roles</option>
            <option value="elder">Elder</option>
            <option value="youth">Youth</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div className="hidden overflow-hidden rounded-[32px] border border-stone-200 bg-white shadow-soft md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200">
            <thead className="bg-stone-50">
              <tr>
                {["Name", "Role", "Email", "Status", "Joined Date", "Actions"].map((heading) => (
                  <th key={heading} className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 bg-white">
              {visibleUsers.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{user.name}</p>
                  </td>
                  <td className="px-6 py-4 text-sm capitalize text-stone-600">{user.role}</td>
                  <td className="px-6 py-4 text-sm text-stone-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${
                        user.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-stone-600">{user.joinedDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleUserStatus(user.id))}
                        className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700"
                      >
                        {user.status === "active" ? "Suspend" : "Activate"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleViewProfile(user)}
                        className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white"
                      >
                        View Profile
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-4 md:hidden">
        {visibleUsers.map((user) => (
          <div key={user.id} className="panel p-5">
            <p className="text-lg font-bold">{user.name}</p>
            <p className="mt-1 text-sm text-stone-500">
              {user.role} • {user.email}
            </p>
            <p className="mt-1 text-sm text-stone-500">Joined {user.joinedDate}</p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => dispatch(toggleUserStatus(user.id))}
                className="rounded-full bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700"
              >
                {user.status === "active" ? "Suspend" : "Activate"}
              </button>
              <button
                type="button"
                onClick={() => handleViewProfile(user)}
                className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-white"
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageUsers;
