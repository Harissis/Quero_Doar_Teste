import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Campanha do Agasalho",
    paragraph:
      "Cada agasalho doado ajudou famílias a enfrentar o frio com mais dignidade, mostrando como a solidariedade faz diferença.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "UniEVANGÉLICA",
      image: "/images/blog/author-03.png",
      designation: "",
    },
    tags: [""],
    publishDate: "Junho/2025",
  },
  {
    id: 2,
    title: "Mãos que Ajudam",
    paragraph:
      "No evento Mãos que Ajudam, em parceria com a OVG, arrecadamos alimentos e roupas para apoiar famílias necessitadas, reforçando nosso compromisso com a solidariedade.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "OVG Anápolis",
      image: "/images/blog/author-02.png",
      designation: "",
    },
    tags: [""],
    publishDate: "Maio/2025",
  },
  {
    id: 3,
    title: "Multirão da Solidariedade",
    paragraph:
      "No Mutirão da Solidariedade, unimos voluntários e parceiros para arrecadar doações que levaram apoio imediato a famílias em situação de vulnerabilidade.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "CRAS Anápolis",
      image: "/images/blog/author-01.png",
      designation: "",
    },
    tags: [""],
    publishDate: "Outubro/2025",
  },
];
export default blogData;
