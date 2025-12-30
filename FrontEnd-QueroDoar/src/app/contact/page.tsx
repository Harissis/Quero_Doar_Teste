import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato | Quero Doar!",
  description: "",
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Entre em contato"
        description="Precisa de ajuda? Envie uma mensagem para nossa equipe."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
