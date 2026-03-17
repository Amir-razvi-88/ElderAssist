import { Search } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import HelperCard from "../../components/HelperCard";
import { SERVICE_TYPES } from "../../data/mockData";
import { setSelected } from "../../store/helperSlice";

function FindHelpers() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const helpers = useSelector((state) => state.helpers.list);
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("nearest");

  const filteredHelpers = [...helpers]
    .filter((helper) => {
      const matchesSearch =
        helper.name.toLowerCase().includes(search.toLowerCase()) ||
        helper.bio.toLowerCase().includes(search.toLowerCase()) ||
        helper.location.toLowerCase().includes(search.toLowerCase());
      const matchesService =
        serviceFilter === "all" || helper.services.includes(serviceFilter);

      return matchesSearch && matchesService;
    })
    .sort((left, right) => {
      if (sortBy === "highest-rated") {
        return right.rating - left.rating;
      }

      return left.distance - right.distance;
    });

  const handleViewProfile = (helper) => {
    dispatch(setSelected(helper.id));
    navigate("/helper-profile");
  };

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Nearby support</p>
        <h1 className="mt-3 text-4xl font-bold">Find a helper you feel good about</h1>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input
              className="soft-input pl-12"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, location, or bio"
            />
          </label>
          <select
            className="soft-input"
            value={serviceFilter}
            onChange={(event) => setServiceFilter(event.target.value)}
          >
            <option value="all">All services</option>
            {SERVICE_TYPES.map((service) => (
              <option key={service.key} value={service.label}>
                {service.label}
              </option>
            ))}
          </select>
          <select className="soft-input" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="nearest">Nearest</option>
            <option value="highest-rated">Highest Rated</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {filteredHelpers.map((helper, index) => (
          <HelperCard
            key={helper.id}
            helper={helper}
            index={index}
            onViewProfile={handleViewProfile}
          />
        ))}
      </div>

      {filteredHelpers.length === 0 ? (
        <div className="panel p-10 text-center text-sm text-stone-500">
          No helpers matched your current filters. Try another service or clear the search.
        </div>
      ) : null}
    </div>
  );
}

export default FindHelpers;
