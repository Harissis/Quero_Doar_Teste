export const metadata = {
  title: "Pontos | Quero Doar!",
  description: "Encontre pontos de doação próximos a você.",
  icons: {
    icon: "/logocolorida.png",
  },
};

export default function PontosLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        /* oculta completamente header/footer globais */
        header.header { display: none !important; }
        footer.footer { display: none !important; }
      `}</style>s

      {children}
    </>
  );
}
