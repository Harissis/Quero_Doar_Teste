import { Metadata } from "next";
import SigninForm from "./SigninForm";
import GoogleButton from "./GoogleButton";

export const metadata: Metadata = {
  title: "Entrar | Quero Doar!",
  description: "",
};

export default function SigninPage() {
  return (
    <section
      className="relative z-10 overflow-hidden min-h-screen pt-24 md:pt-20 lg:pt-[120px]
       pb-16 md:pb-20 lg:pb-28 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/signin/fundo-principal-signin.jpg')",
      }}
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="shadow-three dark:bg-[#262626] ml-auto max-w-[500px] rounded-sm bg-white px-6 py-10 sm:p-[60px]">

              <h3 className="mb-3 text-center text-2xl font-bold text-black sm:text-3xl dark:text-white">
                Bem-vindo de volta!
              </h3>

              <p className="text-body-color mb-11 text-center text-base font-medium">
                Entre na sua conta para continuar utilizando todos os recursos.
              </p>

              {/* Botão Google */}
              <GoogleButton />

              {/* Separador */}
              <div className="mb-8 flex items-center justify-center">
                <span className="bg-body-color/50 hidden h-[1px] w-full max-w-[70px] sm:block"></span>
                <p className="text-body-color w-full px-5 text-center text-base font-medium">
                  Ou, entrar com CPF
                </p>
                <span className="bg-body-color/50 hidden h-[1px] w-full max-w-[70px] sm:block"></span>
              </div>

              {/* Formulário CPF + Senha */}
              <SigninForm />

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
