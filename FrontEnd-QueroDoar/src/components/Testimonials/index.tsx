import { Testimonial } from "@/types/testimonial";
import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";

const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "— João Silva",
    designation: "Doador",
    content:
      "Conseguir doar ficou muito mais fácil. Saber que minha contribuição chega a quem precisa me motiva a continuar ajudando.",
    image: "/images/testimonials/auth-01.png",
    star: 5,
  },
  {
    id: 2,
    name: "Ana R. Costa",
    designation: "Coordenadora da OVG",
    content:
      "Graças ao Quero Doar, nossa ONG recebeu mais alimentos em um mês do que antes recebíamos em três. A plataforma salvou nossas campanhas.",
    image: "/images/testimonials/auth-02.png",
    star: 5,
  },
  {
    id: 3,
    name: "Maria Santos",
    designation: "Beneficiada",
    content:
      "Recebi roupas e alimentos no momento em que mais precisava. Pessoas que nem me conhecem mudaram o meu mês.",
    image: "/images/testimonials/auth-03.png",
    star: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="dark:bg-[#262626] bg-[#F6F6F6] relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Feedback da comunidade"
          paragraph="A opinião de quem faz parte da nossa rede de solidariedade."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonialData.map((testimonial) => (
            <SingleTestimonial key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
     
    </section>
  );
};

export default Testimonials;
