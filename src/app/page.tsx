"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Mission } from "@/components/mission";
import { LogoShowcase } from "@/components/logo";
import { Treasures } from "@/components/treasures";
import { Shelves } from "@/components/shelves";
import { KindnessWall } from "@/components/kindness-wall";
import { Pledge } from "@/components/pledge";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  useEffect(() => {
    axios.get("/api/users/me")
      .then((res) => setUsername(res.data.data.username))
      .catch(() => setUsername(""));
  }, []);

  const onLogout = async () => {
    await axios.get("/api/users/logout");
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <SiteHeader username={username} onLogout={onLogout} />
     <main>
  <Hero />
  <Mission />
  <LogoShowcase />
  <Treasures />
  <Shelves />
  <KindnessWall />
  <Pledge username={username} />
    </main>
      <SiteFooter />
    </div>
  );
}