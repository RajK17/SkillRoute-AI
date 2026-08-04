import { useAuth } from "../context/AuthContext";
import Card from "../components/Card";

export default function Profile() {
  const { profile, role } = useAuth();

  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <h1 className="mb-6 text-lg font-semibold">Profile</h1>
      <Card className="text-left">
        <p className="text-sm text-gray-600">Role</p>
        <p className="mb-3 text-sm font-medium">{role}</p>
        <p className="text-sm text-gray-600">Email</p>
        <p className="text-sm font-medium">{profile?.email || "—"}</p>
      </Card>
    </div>
  );
}
