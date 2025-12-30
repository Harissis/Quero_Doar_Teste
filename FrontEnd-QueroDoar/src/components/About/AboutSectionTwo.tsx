import Image from "next/image";

const AboutSectionTwo = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">

          {/* IMAGEM */}
          <div className="w-full px-4 lg:w-1/2">
            <div
              className="relative mx-auto mb-12 aspect-25/24 max-w-[500px] text-center lg:m-0"
              data-wow-delay=".15s"
            >
              <Image
                src="/images/about/about-image-2-dark.jpg"
                alt="about image"
                fill
                className="drop-shadow-three dark:hidden dark:drop-shadow-none"
              />
              <Image
                src="/images/about/about-image-2-dark.jpg"
                alt="about image"
                fill
                className="hidden drop-shadow-three dark:block dark:drop-shadow-none"
              />
            </div>
          </div>

          {/* NOSSA EQUIPE (texto simples) */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="max-w-[470px]">

              <h2 className="mb-10 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                Nossa Equipe
              </h2>

              {/* Luiz Felipe */}
              <div className="mb-8">
                <p className="text-xl font-semibold text-black dark:text-white">
                  Luiz Felipe
                </p>
                <p className="text-base font-medium text-body-color mt-1">
                  Desenvolvedor Front-End
                </p>
                <p className="text-sm leading-relaxed text-body-color mt-2">
                  Responsável pela interface, usabilidade e implementação das
                  funcionalidades visuais do projeto.
                </p>
              </div>

              {/* Gênnifer Santos */}
              <div className="mb-8">
                <p className="text-xl font-semibold text-black dark:text-white">
                 Gênnifer Santos
                </p>
                <p className="text-base font-medium text-body-color mt-1">
                  Technical Writer
                </p>
                <p className="text-sm leading-relaxed text-body-color mt-2">
                 Atua na organização da documentação, 
                 criação de guias e registro claro dos processos técnicos do projeto.
                </p>
              </div>

              {/* Rafael Harissis*/}
              <div>
                <p className="text-xl font-semibold text-black dark:text-white">
                  Rafael Harissis
                </p>
                <p className="text-base font-medium text-body-color mt-1">
                  Desenvolvedor Back-End
                </p>
                <p className="text-sm leading-relaxed text-body-color mt-2">
                  Responsável pela API, integrações e estrutura que sustenta as
                  funcionalidades do sistema.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
