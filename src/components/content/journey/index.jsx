import React, { useState } from "react";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

function Journey({ lang }) { 

  const journeyDataEn = [
    {
      id: 4,
      actual: true,
      title: "Senior Development Analyst",
      date: "October 2026 / Present",
      company: "Hospital de Câncer de Pernambuco - HCP",
      description: "I lead the development, modernization, and maintenance of the Hospital de Câncer de Pernambuco's institutional systems, connecting technical decisions with the needs of the hospital's teams.",
      highlights: [
        { title: "Systems and architecture", detail: "Modernize the Invoice and Quality portals, develop custom GLPI plugins, and define development standards and technical documentation." },
        { title: "Quality and security", detail: "Introduce automated tests and code coverage metrics, review code, and identify and fix security vulnerabilities." },
        { title: "Delivery and infrastructure", detail: "Automate tests and deployments with CI/CD, manage application servers, and improve system reliability while reducing technical debt." },
        { title: "Collaboration and leadership", detail: "Refine requirements with stakeholders, organize work using agile methods, and mentor a junior developer." }
      ]
    },
    {
      id: 1,
      title: "Full Stack Developer",
      date: "September 2025 / September 2026",
      company: "VerdanaTech",
      description: "I built and maintained web, mobile, and desktop applications, delivering solutions from requirements through deployment with a focus on performance, scalability, and user experience.",
      highlights: [
        { title: "Back end", detail: "Developed and maintained systems and REST APIs with PHP and Laravel, focusing on security, scalability, and code structure." },
        { title: "Front end", detail: "Built responsive interfaces with JavaScript and Bootstrap, following UI and UX practices." },
        { title: "Cross-platform solutions", detail: "Developed mobile applications with Ionic and desktop applications with Electron, as well as plugins, pages, and services tailored to business requirements." },
        { title: "Delivery and improvement", detail: "Participated in the full development cycle, wrote maintainable code, and improved system performance and processes to support business needs." }
      ]
    },
    {
      id: 2,
      title: "Junior Development Analyst",
      date: "February 2025 / September 2025",
      company: "HCP Gestão",
      description: "I developed and maintained complete web applications across the back end and front end, from planning through production, with a focus on reliable delivery and business needs.",
      highlights: [
        { title: "Back end and APIs", detail: "Built and maintained scalable services and APIs using PHP, Python, and Laravel." },
        { title: "Front end and data", detail: "Created responsive interfaces with JavaScript and Bootstrap, and modeled, optimized, and managed SQL databases." },
        { title: "Training platform", detail: "Planned, developed, and deployed a complete training and course platform, from initial concept to production." },
        { title: "Development cycle", detail: "Worked across the full software lifecycle, strengthening my problem-solving and system architecture skills while delivering maintainable solutions." }
      ]
    },
    {
      id: 3,
      title: "Software Development Intern",
      date: "January 2024 / January 2025",
      company: "HCP Gestão",
      description: "As a software development intern at HCP Gestão, I contributed to web applications and gained hands-on experience across front-end, back-end, and database work.",
      highlights: [
        { title: "Back end", detail: "Developed and maintained application features with PHP and Laravel." },
        { title: "Front end", detail: "Built interactive, responsive interfaces with JavaScript and Bootstrap." },
        { title: "Databases", detail: "Used MySQL to model data, optimize queries, and manage information." },
        { title: "Teamwork and learning", detail: "Collaborated with the development team on scalable solutions and learned about real development workflows and agile practices." }
      ]
    }
  ];

  const journeyDataPt = [
    {
      id: 4,
      actual: true,
      title: "Analista de Desenvolvimento Sênior",
      date: "Outubro 2026 / Atual",
      company: "Hospital de Câncer de Pernambuco - HCP",
      description: "Lidero o desenvolvimento, a modernização e a sustentação de sistemas institucionais do Hospital de Câncer de Pernambuco, alinhando as decisões técnicas às necessidades das equipes do hospital.",
      highlights: [
        { title: "Sistemas e arquitetura", detail: "Modernizo o Portal de Notas Fiscais e o Portal da Qualidade, desenvolvo plugins para o GLPI e defino padrões de desenvolvimento e documentação técnica." },
        { title: "Qualidade e segurança", detail: "Implanto testes automatizados e métricas de cobertura, reviso código e identifico e corrijo vulnerabilidades de segurança." },
        { title: "Entregas e infraestrutura", detail: "Automatizo testes e entregas com CI/CD, administro servidores de aplicações e trabalho na estabilidade dos sistemas e na redução da dívida técnica." },
        { title: "Colaboração e liderança", detail: "Refino requisitos com as áreas de negócio, organizo demandas com metodologias ágeis e acompanho o desenvolvimento de um profissional júnior." }
      ]
    },
    {
      id: 1,
      title: "Desenvolvedor Full Stack",
      date: "Setembro 2025 / Setembro 2026",
      company: "VerdanaTech",
      description: "Desenvolvi e mantive aplicações web, mobile e desktop, participando da entrega de soluções desde o levantamento de requisitos até a implantação, com foco em desempenho, escalabilidade e experiência do usuário.",
      highlights: [
        { title: "Back-end", detail: "Desenvolvi e mantive sistemas e APIs RESTful com PHP e Laravel, com atenção à segurança, escalabilidade e estrutura do código." },
        { title: "Front-end", detail: "Construí interfaces responsivas com JavaScript e Bootstrap, seguindo boas práticas de UI e UX." },
        { title: "Soluções multiplataforma", detail: "Desenvolvi aplicações mobile com Ionic e desktop com Electron, além de plugins, páginas e serviços alinhados aos requisitos do negócio." },
        { title: "Entregas e melhoria contínua", detail: "Participei de todo o ciclo de desenvolvimento, escrevi código de fácil manutenção e trabalhei na melhoria do desempenho dos sistemas e dos processos." }
      ]
    },
    {
      id: 2,
      title: "Analista de Desenvolvimento Júnior",
      date: "Fevereiro 2025 / Setembro 2025",
      company: "HCP Gestão",
      description: "Desenvolvi e mantive aplicações web completas, atuando no back-end e no front-end desde o planejamento até a produção, com foco em entregas confiáveis e nas necessidades do negócio.",
      highlights: [
        { title: "Back-end e APIs", detail: "Desenvolvi e mantive serviços e APIs escaláveis com PHP, Python e Laravel." },
        { title: "Front-end e dados", detail: "Criei interfaces responsivas com JavaScript e Bootstrap e modelei, otimizei e gerenciei bancos de dados SQL." },
        { title: "Plataforma de treinamentos", detail: "Planejei, desenvolvi e implantei uma plataforma completa de treinamentos e cursos, da concepção à disponibilização em produção." },
        { title: "Ciclo de desenvolvimento", detail: "Atuei em todas as etapas do desenvolvimento de software, aprimorando minhas habilidades de resolução de problemas e arquitetura de sistemas e entregando soluções de fácil manutenção." }
      ]
    },
    {
      id: 3,
      title: "Estagiário de Desenvolvimento de Software",
      date: "Janeiro 2024 / Janeiro 2025",
      company: "HCP Gestão",
      description: "Como estagiário de desenvolvimento na HCP Gestão, contribuí para aplicações web e adquiri experiência prática em front-end, back-end e bancos de dados.",
      highlights: [
        { title: "Back-end", detail: "Desenvolvi e mantive funcionalidades com PHP e Laravel." },
        { title: "Front-end", detail: "Construí interfaces interativas e responsivas com JavaScript e Bootstrap." },
        { title: "Banco de dados", detail: "Utilizei MySQL na modelagem de dados, otimização de consultas e gerenciamento de informações." },
        { title: "Trabalho em equipe e aprendizado", detail: "Colaborei com a equipe na entrega de soluções escaláveis e conheci fluxos reais de desenvolvimento e práticas ágeis." }
      ]
    }
  ];

  const translations = {
    en: {
      title: "Professional Journey",
      loadMore: "Load More",
      company: "Company"
    },
    pt: {
      title: "Jornada Profissional",
      loadMore: "Carregar Mais",
      company: "Empresa"
    }
  };

  const journeyItems = lang === "en" ? journeyDataEn : journeyDataPt;
  const t = translations[lang] || translations.en;

  const [visibleItems, setVisibleItems] = useState(1);

  const loadMore = () => {
    setVisibleItems(prev => prev + 1);
  };

  return (
    <section className="journey" id="journey">
      <div className="row">
        <div className="col-12 col-lg-4 col-xl-4 col-xxl-4 col-md-12 text-center">
          <div className="journey-img">
            <img src="img/professional-journey.png" alt="img-journey" />
          </div>
        </div>
        <div className="col-12 col-lg-8 col-xl-8 col-xxl-8 col-md-12 journey-inner">
          <h2 className="title-journey">{t.title}</h2>
          <div className="professional-journey-list">
            {journeyItems.slice(0, visibleItems).map(item => (
              <div
                key={item.id}
                className={
                  item.actual
                    ? "professional-journey-item-actual"
                    : "professional-journey-item"
                }
              >
                <h4>
                  {item.title} - <span>{item.date}</span>
                </h4>
                <h6>{t.company}: {item.company}</h6>
                <p>{item.description}</p>
                {item.highlights && (
                  <ul className="journey-highlights">
                    {item.highlights.map(highlight => (
                      <li key={highlight.title}>
                        <strong>{highlight.title}</strong>
                        <span>{highlight.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          {visibleItems < journeyItems.length && (
            <button
              className="btn btn-outline-light load-more-btn"
              onClick={loadMore}
            >
              {t.loadMore}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Journey;
