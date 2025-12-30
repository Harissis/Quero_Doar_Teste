"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

const Header = () => {
  const router = useRouter();

  // ============================================================
  // ESTADO DO LOGIN
  // ============================================================
  const [user, setUser] = useState({
    isLogged: false,
    nome: "",
    role: "",
  });

  useEffect(() => {
    const atualizar = () => {
      const token = localStorage.getItem("token");
      const nome = localStorage.getItem("nome");
      const role = localStorage.getItem("role");

      setUser({
        isLogged: !!token,
        nome: nome || "",
        role: role || "",
      });
    };

    atualizar();
    window.addEventListener("userUpdated", atualizar);
    return () => window.removeEventListener("userUpdated", atualizar);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("nome");
    localStorage.removeItem("role");

    setUser({
      isLogged: false,
      nome: "",
      role: "",
    });

    router.push("/");
  };

  // ============================================================
  // NAVBAR / STICKY
  // ============================================================
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => setNavbarOpen(!navbarOpen);

  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => setSticky(window.scrollY >= 80);

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
    return () => window.removeEventListener("scroll", handleStickyNavbar);
  }, []);

  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index: number) =>
    setOpenIndex(openIndex === index ? -1 : index);

  const pathname = usePathname();

  // ============================================================
  // PERFIL / DROPDOWN
  // ============================================================
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <>
      <header
        className={`header top-0 left-0 z-40 flex w-full items-center ${
          sticky
            ? "dark:bg-[#262626] dark:shadow-sticky-dark shadow-sticky fixed z-9999 bg-white/80 backdrop-blur-xs transition"
            : "absolute bg-transparent"
        }`}
      >
        <div className="container">
          <div className="relative -mx-4 flex items-center justify-between">
            {/* LOGO */}
            <div className="w-60 max-w-full px-4 xl:mr-12">
              <Link
                href="/"
                className={`header-logo block w-full ${
                  sticky ? "py-5 lg:py-2" : "py-8"
                }`}
              >
                {!sticky ? (
                  <Image
                    src="/images/logo/logo.png"
                    alt="logo"
                    width={140}
                    height={30}
                    className="w-[130px] block dark:hidden"
                  />
                ) : (
                  <Image
                    src="/images/logo/logo2.png"
                    alt="logo"
                    width={140}
                    height={30}
                    className="w-[130px] block dark:hidden"
                  />
                )}

                <Image
                  src="/images/logo/logo.png"
                  alt="logo"
                  width={140}
                  height={30}
                  className="hidden w-[130px] dark:block"
                />
              </Link>
            </div>

            {/* MENU */}
            <div className="flex w-full items-center justify-between px-4">
              <div>
                {/* BOTÃO MOBILE */}
                <button
                  onClick={navbarToggleHandler}
                  id="navbarToggler"
                  aria-label="Mobile Menu"
                  className="bg-[#fa525b] absolute top-1/2 right-4 block translate-y-[-50%] rounded-lg px-3 py-[6px] focus:ring-2 lg:hidden"
                >
                  <span className="relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300 dark:bg-white" />
                  <span className="relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300 dark:bg-white" />
                  <span className="relative my-1.5 block h-0.5 w-[30px] bg-black transition-all duration-300 dark:bg-white" />
                </button>

                {/* NAVIGATION */}
                <nav
                  id="navbarCollapse"
                  className={`navbar border-body-color/50 dark:border-body-color/20 dark:bg-dark 
                    absolute right-0 z-30 w-[250px] rounded border-[.5px] bg-white px-6 py-4 duration-300 
                    lg:visible lg:static lg:w-auto lg:border-none lg:!bg-transparent lg:p-0 lg:opacity-100
                    ${
                      navbarOpen
                        ? "visibility top-full opacity-100"
                        : "invisible top-[120%] opacity-0"
                    }`}
                >
                  <ul className="block lg:flex lg:space-x-12">
                    {menuData.map((menuItem, index) => (
                      <li key={index} className="group relative">
                        <Link
                          href={menuItem.path}
                          className={`flex py-2 text-base lg:inline-flex lg:px-0 lg:py-6
                            ${
                              sticky
                                ? pathname === menuItem.path
                                  ? "text-[#fa525b] dark:text-white"
                                  : "text-dark hover:text-[#fa525b] dark:text-white/70 dark:hover:text-white"
                                : "text-white hover:text-[#fa525b] dark:text-white"
                            }`}
                        >
                          {menuItem.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* ============================================================
                  ÁREA DO LOGIN (AJUSTE FINAL)
              ============================================================ */}
              <div className="flex items-center justify-end pr-16 lg:pr-0 gap-4">
                {user.isLogged ? (
                  <div ref={profileRef} className="relative">
                    {/* BOTÃO PERFIL (SOMENTE ÍCONE) */}
                    <button
                      onClick={() => setProfileOpen(!profileOpen)}
                      className="flex items-center hover:opacity-80 transition"
                    >
                      <Image
                        src={
                          sticky
                            ? "/gerenciar/iconeperfil.png"
                            : "/gerenciar/iconeperfilbranco.png"
                        }
                        alt="Perfil"
                        width={24}
                        height={24}
                      />
                    </button>

                    {/* DROPDOWN */}
                    {profileOpen && (
                      <div
                        className="absolute right-0 mt-3 w-64 rounded-2xl
                        bg-white text-dark shadow-lg z-50
                        dark:bg-[#2b2b2b] dark:text-white"
                      >
                        {/* TOPO */}
                        <div className="mb-2 rounded-xl bg-gray-100 px-4 py-3 dark:bg-[#3a3a3a]">
                          <p className="text-sm font-semibold">
                            Olá, {user.nome}
                          </p>
                        </div>

                        {/* AJUDA */}
                        <button
                          onClick={() => {
                            setProfileOpen(false);
                            router.push("/contact");
                          }}
                          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-100 transition dark:hover:bg-white/10"
                        >
                          <Image
                            src="/ajudaicone.png"
                            alt=""
                            width={18}
                            height={18}
                          />
                          Ajuda
                        </button>

                        {/* ADMIN */}
                        {user.role === "Admin" && (
                          <button
                            onClick={() => {
                              setProfileOpen(false);
                              router.push("/gerenciar");
                            }}
                            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-100 transition dark:hover:bg-white/10"
                          >
                            <Image
                              src="/gerenciaricone.png"
                              alt=""
                              width={18}
                              height={18}
                            />
                            Gerenciar Doações
                          </button>
                        )}

                        {/* SAIR */}
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm hover:bg-gray-100 transition dark:hover:bg-white/10"
                        >
                          <Image
                            src="/sairicone.png"
                            alt=""
                            width={18}
                            height={18}
                          />
                          Sair
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <Link
                      href="/signin"
                      className={`hidden px-7 py-3 text-base font-medium hover:opacity-70 md:block 
                        ${
                          sticky
                            ? "text-dark dark:text-white"
                            : "text-white dark:text-white"
                        }
                      `}
                    >
                      Entrar
                    </Link>

                    <Link
                      href="/signup"
                      className="ease-in-up shadow-btn hover:shadow-btn-hover bg-[#fa525b] hover:bg-[#fa525b]/90 hidden rounded-xs px-8 py-3 text-base font-medium text-white transition md:block md:px-9 lg:px-6 xl:px-9"
                    >
                      Cadastrar
                    </Link>
                  </>
                )}

                <ThemeToggler />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
