import { Metadata } from "next";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "Cadastrar | Quero Doar!",
  description: "",
};

export default function SignupPage() {
  return (
    <section
      className="relative z-10 overflow-hidden min-h-screen pt-24 md:pt-20 lg:pt-[120px]
      pb-16 md:pb-20 lg:pb-28 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/signup/fundo-principal-signup.jpg')",
      }}
    >
      <div className="container">
        <div className="-mx-4 flex justify-end flex-wrap">
          <div className="w-full px-4 md:w-2/3 lg:w-1/2">
            <SignupForm />
          </div>
        </div>
      </div>
    </section>
  );
}
