import { Feature } from "@/types/feature";
import Image from "next/image";

const featuresData: Feature[] = [
  {
    id: 1,
    icon: <Image src="/iconecoracao.png" alt="Coração" width={40} height={40} />,
    title: "+ de 3.000 vidas transformadas",
    paragraph:
      "Cada doação leva esperança e faz diferença real na vida de famílias que enfrentam momentos difíceis.",
  },
  {
    id: 2,
    icon: <Image src="/iconelocal.png" alt="Local" width={40} height={40} />,
    title: "36 locais parceiros",
    paragraph:
      "Uma rede crescente de pontos de coleta facilita o acesso e aproxima quem quer ajudar de quem precisa.",
  },
  {
    id: 3,
    icon: <Image src="/iconeitem.png" alt="Itens arrecadados" width={40} height={40} />,
    title: "+ de 12.350 itens arrecadados",
    paragraph:
      "Alimentos, roupas e itens essenciais chegam a quem mais precisa e fazem parte de histórias de recomeço.",
  },
  {
    id: 4,
    icon: <Image src="/iconeongs.png" alt="ONGs e parcerias" width={40} height={40} />,
    title: "Prefeituras, ONGs e empresas unidas",
    paragraph:
      "A colaboração com instituições confiáveis potencializa nossas campanhas e amplia o impacto social.",
  },
  {
    id: 5,
    icon: <Image src="/iconeseguro.png" alt="Seguro" width={40} height={40} />,
    title: "Simples e segura",
    paragraph:
      "Criada para facilitar doações e conectar pessoas de forma rápida, intuitiva e totalmente transparente.",
  },
  {
    id: 6,
    icon: <Image src="/iconepessoas.png" alt="Pessoas engajadas" width={40} height={40} />,
    title: "Milhares de pessoas engajadas",
    paragraph:
      "Uma rede que cresce todos os dias, unindo pessoas que acreditam no poder da solidariedade.",
  },
];

export default featuresData;
