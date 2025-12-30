QueroDoar
Obs: A pasta 'TELAS TEMPORAIAS' possui telas em desenvolvimento . implementação do back-end nos próximos dias.
✨ Sobre o aplicativo

O Quero Doar! é um sistema criado para ajudar pessoas em situação de vulnerabilidade por meio da solidariedade. Ele conecta doadores, pontos de coleta e beneficiários, tornando o processo de doação simples, rápido e eficiente.

O backend foi desenvolvido em Spring Boot, com autenticação JWT e banco de dados MySQL, garantindo segurança e escalabilidade.

🛠️ Tecnologias utilizadas
Categoria	Tecnologias
Backend	Spring Boot, Spring Security, JWT, Lombok
Banco de Dados	MySQL
Ferramentas	Postman, Insomnia, Maven
🧩 Funcionalidades principais
✅ Cadastro e login de usuários

✅ Autenticação com JWT

✅ Registro de doações vinculadas ao usuário logado

✅ Painel administrativo: listar, editar e excluir doações

✅ Busca de doações por CPF do doador

✅ Controle de acesso por roles (USER / ADMIN)

🔐 Autenticação e segurança
O sistema utiliza JWT (JSON Web Token) para autenticação sem estado.

Cada requisição protegida deve conter o header:

Authorization: Bearer <seu_token_jwt>

Usuários com ROLE_USER podem registrar e listar suas doações.

Usuários com ROLE_ADMIN têm acesso total à gestão de doações.

⚙️ Como rodar o projeto localmente
1️⃣ Clone o repositório ou baixe

git clone https://github.com/Harissis/QueroDoar.git

2️⃣ Configure o banco de dados

Crie um banco de dados MySQL local e ajuste seu arquivo

src/main/resources/application.properties com suas credenciais:

spring.datasource.url=jdbc:mysql://localhost:3306/querodoar

spring.datasource.username=root

spring.datasource.password=123456

spring.jpa.hibernate.ddl-auto=update

Configuração da secret

api.security.token.secret=minha_chave_super_secreta

Você pode usar qualquer banco relacional de sua preferência, desde que ajuste a URL e o driver adequadamente.

3️⃣ Execute o projeto

Rode o servidor backend com Maven:

mvn spring-boot:run

🧠 Estrutura do projeto (backend)
📦 src/main/java/com/projetodoacao/querodoar

┣ 📂 Controllers
┣ 📂 Service
┣ 📂 Repository
┣ 📂 Dto
┗ 📂 Model

💻 Repositórios
Parte Repositório Descrição

🧩 Backend github.com/Harissis/QueroDoar

API REST com Spring Boot
⚛️ Frontend (em desenvolvimento) Interface React conectada ao backend

👨‍💻 Autor
Desenvolvido por Rafael Alves Harissis

💼 LinkedIn https://www.linkedin.com/in/rafaelharissis

🐙 GitHub https://github.com/Harissis

🌟 FrontEnd Quero Doar
Este é o Front-End do projeto Quero Doar, uma plataforma desenvolvida para conectar pessoas que desejam doar com instituições e causas que necessitam de ajuda.

🚀 Tecnologias Utilizadas
React (com Hooks e Componentização)
Vite (para build rápido e leve)
TypeScript
Tailwind CSS (para estilização moderna e responsiva)
React Router DOM (para navegação entre páginas)
Axios (para integração com o backend em Spring Boot)
💡 Sobre o Projeto
O objetivo deste front-end é fornecer uma interface intuitiva e agradável para que usuários possam:

Cadastrar e gerenciar suas doações 👐
Visualizar instituições e campanhas disponíveis 🎯
Realizar login e cadastro de forma simples e segura 🔐
O design é totalmente responsivo, garantindo uma ótima experiência tanto em desktops quanto em dispositivos móveis.

⚙️ Como Executar o Projeto
Clone o repositório:
git clone https://github.com/Harissis/Quero_Doar.git
