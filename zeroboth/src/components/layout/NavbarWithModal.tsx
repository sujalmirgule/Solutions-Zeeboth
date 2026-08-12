"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ConsultationModal } from "@/components/home/ConsultationModal";

export function NavbarWithModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Navbar onOpenConsultation={() => setOpen(true)} />
      <ConsultationModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
