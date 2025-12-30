"use client";

import { signIn } from "next-auth/react";

export default function GoogleButton() {
  return (
    <button
      onClick={() => signIn("google", { callbackUrl: "/" })}
      className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color hover:border-[#fa525b] hover:bg-primary/5 hover:text-[#fa525b] dark:hover:border-[#fa525b] dark:hover:bg-primary/5 dark:hover:text-[#fa525b] mb-6 flex w-full items-center justify-center rounded-xs border bg-[#f8f8f8] px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#222222] dark:hover:shadow-none"
    >
      <span className="mr-3">
        {/* ÍCONE DO GOOGLE */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19.6 10.23c0-.65-.06-1.27-.17-1.87H10v3.54h5.37c-.23 1.2-.93 2.22-1.98 2.89v2.4h3.2c1.86-1.72 2.93-4.26 2.93-7.06z" fill="#4285F4" />
          <path d="M10 20c2.7 0 4.97-.9 6.63-2.43l-3.2-2.4c-.88.6-2.02.96-3.43.96-2.63 0-4.86-1.77-5.66-4.15H1.04v2.52C2.68 18.2 6.08 20 10 20z" fill="#34A853" />
          <path d="M4.34 12c-.2-.6-.32-1.23-.32-1.88 0-.65.12-1.28.32-1.88V5.72H1.04A9.96 9.96 0 000 10.12c0 1.6.38 3.12 1.04 4.4L4.34 12z" fill="#FBBC05" />
          <path d="M10 3.8c1.47 0 2.79.5 3.83 1.48l2.85-2.85C14.96.92 12.7 0 10 0 6.08 0 2.68 1.8 1.04 4.72l3.3 2.52C5.14 5.58 7.37 3.8 10 3.8z" fill="#EA4335" />
        </svg>
      </span>
      Continuar com Google
    </button>
  );
}
