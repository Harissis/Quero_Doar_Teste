"use client";
import { useState } from "react";
import Link from "next/link";

export default function SignupForm() {
  const [cpf, setCpf] = useState("");
  const [estado, setEstado] = useState("");
  const [cidade, setCidade] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erroSenha, setErroSenha] = useState("");
  const [erroCpf, setErroCpf] = useState("");
  const [erroNome, setErroNome] = useState("");

  const cidades = {
    "Goiás": ["Anápolis", "Goiânia", "Alexânia"],
    "Mato Grosso": ["Cuiabá", "Várzea Grande", "Rondonópolis"],
  };

  const handleCpfChange = (e: any) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 3) value = value.replace(/(\d{3})(\d)/, "$1.$2");
    if (value.length > 6) value = value.replace(/(\d{3})(\d{3})(\d)/, "$1.$2.$3");
    if (value.length > 9)
      value = value.replace(/(\d{3})(\d{3})(\d{3})(\d)/, "$1.$2.$3-$4");
    setCpf(value);
    if (value.replace(/\D/g, "").length < 11) {
      setErroCpf("CPF incompleto");
    } else {
      setErroCpf("");
    }
  };

  const handleNomeChange = (e: any) => {
    const value = e.target.value;
    if (/^[A-Za-zÀ-ÿ\s]*$/.test(value)) {
      e.target.value = value;
      setErroNome("");
    } else {
      setErroNome("Use apenas letras e espaços");
    }
  };

  const handleSenhaChange = (e: any) => {
    const novaSenha = e.target.value;
    setSenha(novaSenha);
    if (confirmarSenha && novaSenha !== confirmarSenha) {
      setErroSenha("As senhas não coincidem");
    } else {
      setErroSenha("");
    }
  };

  const handleConfirmarSenhaChange = (e: any) => {
    const confirm = e.target.value;
    setConfirmarSenha(confirm);
    if (senha && senha !== confirm) {
      setErroSenha("As senhas não coincidem");
    } else {
      setErroSenha("");
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const cpfCnpj = cpf.replace(/\D/g, "");

    if (cpfCnpj.length < 11) {
      setErroCpf("CPF incompleto");
      return;
    }

    if (senha !== confirmarSenha) {
      setErroSenha("As senhas não coincidem");
      return;
    }

    if (erroNome) return;

    const body = {
      nomeCompleto: e.target.nome.value,
      email: e.target.email.value,
      senha: senha,
      cpfCnpj: cpfCnpj,
      cep: "00000-000",
      estado: estado,
      cidade: cidade,
      role: "Users",
    };

    try {
      const response = await fetch("http://localhost:8080/auth/cadastro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        if (response.status === 400) {
          alert("CPF já cadastrado!");
        } else {
          alert("Erro ao criar conta.");
        }
        return;
      }

      alert("Conta criada com sucesso! Você já pode fazer login.");
      window.location.href = "/signin";
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("Erro ao cadastrar usuário.");
    }
  };

  return (
    <div className="shadow-three dark:bg-[#262626] mx-auto max-w-[600px] rounded-sm bg-white px-6 py-10 sm:p-[60px]">
      <h3 className="mb-3 text-center text-2xl font-bold text-black sm:text-3xl dark:text-white">
        Crie sua conta
      </h3>
      <p className="text-body-color mb-11 text-center text-base font-medium">
        Entre para a comunidade que doa amor e esperança.
      </p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
        <div className="col-span-2">
          <label className="text-dark mb-3 block text-sm dark:text-white">
            Nome completo
          </label>
          <input
            type="text"
            name="nome"
            placeholder="Digite seu nome completo"
            required
            onChange={handleNomeChange}
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          />
          <div className="h-5 mt-1">
            {erroNome && <p className="text-red-500 text-sm">{erroNome}</p>}
          </div>
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Digite seu email"
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          />
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">CPF</label>
          <input
            type="text"
            name="cpf"
            placeholder="000.000.000-00"
            maxLength={14}
            value={cpf}
            onChange={handleCpfChange}
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          />
          <div className="h-5 mt-1">
            {erroCpf && <p className="text-red-500 text-sm">{erroCpf}</p>}
          </div>
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">Senha</label>
          <input
            type="password"
            name="senha"
            placeholder="Digite sua senha"
            value={senha}
            onChange={handleSenhaChange}
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          />
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">Confirmar senha</label>
          <input
            type="password"
            name="confirmarSenha"
            placeholder="Confirme sua senha"
            value={confirmarSenha}
            onChange={handleConfirmarSenhaChange}
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          />
          <div className="h-5 mt-1">
            {erroSenha && <p className="text-red-500 text-sm">{erroSenha}</p>}
          </div>
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">Estado</label>
          <select
            value={estado}
            onChange={(e) => {
              setEstado(e.target.value);
              setCidade("");
            }}
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B]"
          >
            <option value="">Selecione o estado</option>
            <option value="Goiás">Goiás</option>
            <option value="Mato Grosso">Mato Grosso</option>
          </select>
        </div>

        <div>
          <label className="text-dark mb-3 block text-sm dark:text-white">Cidade</label>
          <select
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            disabled={!estado}
            required
            className="border-stroke dark:text-body-color-dark dark:shadow-two text-body-color focus:border-[#fa525b]
            dark:focus:border-[#fa525b] w-full rounded-xs border bg-[#f8f8f8]
            px-6 py-3 text-base transition-all duration-300 dark:border-transparent dark:bg-[#2C303B] disabled:opacity-50"
          >
            <option value="">
              {estado ? "Selecione uma cidade" : "Selecione o estado primeiro"}
            </option>
            {estado &&
              cidades[estado].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
        </div>

        <div className="col-span-2 flex items-start">
          <input
            id="termos"
            type="checkbox"
            required
            className="mt-1 mr-3 h-5 w-5 border rounded-sm accent-[#fa525b]"
          />
          <label htmlFor="termos" className="text-sm text-body-color dark:text-white/80">
            Ao criar uma conta, você concorda com os{" "}
            <a href="#0" className="text-[#0066cb] hover:underline">
              Termos e Condições
            </a>{" "}
            e com nossa{" "}
            <a href="#0" className="text-[#0066cb] hover:underline">
              Política de Privacidade
            </a>.
          </label>
        </div>

        <div className="col-span-2">
          <button
            type="submit"
            className="shadow-submit dark:shadow-submit-dark bg-[#fa525b] hover:bg-[#fa525b]/90 cursor-pointer
            flex w-full items-center justify-center rounded-xs px-9 py-4 text-base font-medium
            text-white transition duration-300"
          >
            Criar conta
          </button>
        </div>
      </form>

      <p className="text-body-color text-center text-base font-medium mt-6">
        Já possui uma conta?{" "}
        <Link href="/signin" className="text-[#0066cb] hover:underline">
          Entre agora
        </Link>
      </p>
    </div>
  );
}