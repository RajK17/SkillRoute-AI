import { useEffect, useState } from "react";
import api, { authHeaders, errorMessage } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";

export default function Profile() {
  const { profile: saved, role, token } = useAuth();
  const [account, setAccount] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    api
      .get(role === "admin" ? "/admin/profile" : "/user/profile", authHeaders(token))
      .then((res) => !ignore && setAccount(res.data.profile))
      .catch((e) => !ignore && setError(errorMessage(e, "Could not load your profile.")));
    return () => {
      ignore = true;
    };
  }, [role, token]);

  const rows = [
    ["First name", account?.FirstName],
    ["Last name", account?.LastName],
    ["Email", account?.email || saved?.email],
    ["Role", role],
  ];

  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Profile</h1>
      {error && <p role="alert" className="mb-3 text-sm text-red-600">{error}</p>}
      <Card className="space-y-3 text-left">
        {rows.map(([label, value]) => (
          <div key={label}>
            <p className="text-sm text-gray-600">{label}</p>
            <p className="text-sm font-medium">{value || "—"}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}
