"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { UserDashboard } from "@/components/dashboard/user-dashboard";

export default function DashboardPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/users/me")
      .then((res) => {
        setUsername(res.data.data.username);
        setLoading(false);
      })
      .catch(() => {
        router.push("/login");
      });
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <p>Loading...</p>
      </div>
    );
  }

  return <UserDashboard userName={username} />;
}