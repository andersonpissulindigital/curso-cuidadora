import React from 'react';
import { BadgeCheck, HeartPulse, Stethoscope, ArrowRight, CheckCircle2, Phone, Instagram, Mail, HandHeart, Users, Banknote, Search, Briefcase, Clock, MapPin } from 'lucide-react';

const WhatsAppLink = ({ phone, text, children, className = '', style = {} }) => {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {children}
    </a>
  );
};

const Hero = () => {
  return (
    <section style={{
      position: 'relative',
      backgroundColor: 'var(--bg-alt)', /* Base background white */
      padding: '2rem 0 6rem 0',
      overflow: 'hidden',
      backgroundImage: 'linear-gradient(135deg, var(--bg-main) 0%, rgba(251,230,232,0) 40%)', /* faint salmon diagonal graphic */
      minHeight: '600px',
      display: 'flex',
      alignItems: 'center'
    }}>  <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Logo Replacement similar to DIRETRIZ but for Impacta Care */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: 'white', border: '1px solid #eee', padding: '0.5rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HandHeart size={40} color="var(--primary)" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--primary)', lineHeight: '1', margin: 0 }}>IMPACTA CARE</h1>
            <p style={{ fontSize: '0.65rem', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase', margin: 0 }}>CURSOS E TREINAMENTOS | SAÚDE E CUIDADO</p>
          </div>
        </div>

        <div className="hero-wrapper">
          {/* Main Content Box - Now using responsive classes */}
          <div className="hero-box">
            {/* Left Content Area (Text) */}
            <div className="hero-text-area">
              <h2 className="hero-title">
                Torne-se cuidadora de idosos e comece a ganhar até R$ 5.000 por mês
              </h2>
              <p className="hero-subtitle">
                Aprenda na prática, mesmo sem experiência, e conquiste uma profissão <strong style={{ color: 'var(--primary)' }}>valorizada</strong>, com <strong style={{ color: 'var(--primary)' }}>alta demanda</strong> e <strong style={{ color: 'var(--primary)' }}>excelente remuneração</strong>.
              </p>

              <WhatsAppLink
                phone="5511943823252"
                text="Olá! Cheguei pela página do Curso de Cuidador de Idosos e gostaria de receber mais informações sobre a próxima turma"
                style={{
                  display: 'inline-block',
                  backgroundColor: 'var(--primary)',
                  color: 'white',
                  padding: '1.25rem 2.5rem',
                  borderRadius: '0.5rem',
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  boxShadow: '0 4px 15px rgba(201, 76, 93, 0.3)',
                  transition: 'background-color 0.3s'
                }}
              >
                Quero garantir minha vaga
              </WhatsAppLink>

              <p className="hero-stats">
                <strong style={{ color: 'var(--primary)' }}>+940 alunos</strong> já formados pela professora Mirian, em todo o Brasil
              </p>
            </div>
          </div>

          {/* Right Overlapping Image */}
          <div className="hero-image-area">
            <img
              src="https://pages.greatpages.com.br/mkt.diretrizprofissionalizante.com.br-cuidadora-de-idosos/1769111319/imagens/desktop/3448125_1_176557127873191367.png"
              alt="Cuidadora de idosos na prática"
              style={{
                maxWidth: '120%',
                height: 'auto',
                display: 'block'
                /* If the image above is NOT the transparent one, we will use the desktop exact image 
                   We initially grabbed a mobile image, let's use a placeholder if that one fails or use the exact transparent one if known.
                   Actually, checking the site, the main transparent image URL ends with '176556773466794952.png' or similar.
                   Let's use the one that is known to be the hero image. */
              }}
              ref={img => {
                /* Quick fallback if the desktop image is the bonus instead: 
                   The bonus image is the '176557127873191367.png' (we used it in Bonuses).
                   Wait! In a previous step I wrote: 
                   "Hero Image: 176556773466794952.png"
                */
                if (img) img.src = "https://pages.greatpages.com.br/mkt.diretrizprofissionalizante.com.br-cuidadora-de-idosos/1769111319/imagens/desktop/3448125_1_176556773466794952.png"
              }}
            />
          </div>
        </div>
      </div>
      {/* Background large watermark text (optional, to match the huge 'D I') */}
      <div style={{
        position: 'absolute',
        bottom: '-2rem',
        right: '5%',
        fontSize: '15rem',
        fontWeight: '900',
        color: 'rgba(0,0,0,0.02)',
        zIndex: 1,
        pointerEvents: 'none',
        letterSpacing: '-5px',
        fontFamily: 'sans-serif'
      }}>
        IMPACTA
      </div>
    </section>
  );
};

const Testimonials = () => {
  const videoIds = ["ODayRFqStLk", "long6vCF6yY", "qiSOMhCGPV4"];

  return (
    <section className="section" style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '5rem 0' }}>
      <div className="container text-center">
        <h2 className="text-3xl font-bold" style={{ marginBottom: '3rem', color: 'white' }}>
          Depoimentos: Veja o que nossas alunas dizem:
        </h2>

        <div className="grid grid-cols-3" style={{ gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
          {videoIds.map((id, index) => (
            <div key={index} style={{
              borderRadius: '1.5rem',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              aspectRatio: '9/16',
              backgroundColor: '#000',
              position: 'relative'
            }}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${id}`}
                title={`Testemunho ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0 }}
              ></iframe>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
};

const PainPoints = () => {
  return (
    <section className="bg-alt section">
      <div className="container">
        <h2 className="text-3xl font-bold text-primary text-center" style={{ marginBottom: '2rem' }}>
          Você merece uma profissão que paga bem e valoriza seu trabalho.
        </h2>
        <p className="text-lg text-center" style={{ maxWidth: '800px', margin: '0 auto 3rem' }}>
          Se você está cansada de instabilidade, baixa renda e portas fechadas no mercado, o Curso de Cuidador de Idosos da Impacta Care é o caminho ideal para mudar isso.
        </p>

        <div className="grid grid-cols-2" style={{ gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
          <div className="flex items-center gap-3">
            <HeartPulse className="text-primary" size={24} />
            <span className="text-lg">A dificuldade de conseguir emprego rápido</span>
          </div>
          <div className="flex items-center gap-3">
            <HeartPulse className="text-primary" size={24} />
            <span className="text-lg">A necessidade urgente de aumentar sua renda</span>
          </div>
          <div className="flex items-center gap-3">
            <HeartPulse className="text-primary" size={24} />
            <span className="text-lg">A insegurança por não ter experiência na área</span>
          </div>
          <div className="flex items-center gap-3">
            <HeartPulse className="text-primary" size={24} />
            <span className="text-lg">O medo de não receber certificado válido</span>
          </div>
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <p className="text-xl font-semibold" style={{ marginBottom: '2rem' }}>
            Com um curso rápido, prático e estruturado, você estará pronta!
          </p>
        </div>
      </div>
    </section>
  );
};

const MarketGrowth = () => {
  return (
    <section className="bg-alt section">
      <div className="container">
        <h2 className="text-3xl font-bold text-center text-primary" style={{ marginBottom: '3rem' }}>
          A área que não para de crescer no Brasil
        </h2>

        {/* Changed to 4 columns, light gray tall cards to match Imagem 2 */}
        <div className="grid grid-cols-4 text-center" style={{ gap: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
          {/* Card 1 */}
          <div style={{
            backgroundColor: '#ecedf0', /* light grayish blue like reference */
            padding: '3rem 1.5rem',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <Users size={64} style={{ color: 'var(--primary)' }} /> {/* Even though Impacta is pink, keeping icon blue-ish to match structure OR we can use Impacta primary. Let's strictly use primary for identity */}
              {/* Wait, user said "mantento a identidade visual, use os ícones". I will use var(--primary) for icons to keep it 100% Impacta */}
            </div>
            <p className="font-medium" style={{ fontSize: '1.1rem', lineHeight: '1.4', color: 'var(--text-dark)' }}>
              +32 milhões de idosos<br />no país
            </p>
          </div>

          {/* Card 2 */}
          <div style={{
            backgroundColor: '#ecedf0',
            padding: '3rem 1.5rem',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <Banknote size={64} style={{ color: 'var(--primary)' }} />
            </div>
            <p className="font-medium" style={{ fontSize: '1.1rem', lineHeight: '1.4', color: 'var(--text-dark)' }}>
              Renda média entre<br />
              <strong style={{ color: 'var(--text-dark)', fontWeight: '800' }}>R$2.500 e R$5.000</strong><br />
              por mês
            </p>
          </div>

          {/* Card 3 */}
          <div style={{
            backgroundColor: '#ecedf0',
            padding: '3rem 1.5rem',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <Search size={64} style={{ color: 'var(--primary)' }} />
            </div>
            <p className="font-medium" style={{ fontSize: '1.1rem', lineHeight: '1.4', color: 'var(--text-dark)' }}>
              Poucos profissionais<br />qualificados
            </p>
          </div>

          {/* Card 4 */}
          <div style={{
            backgroundColor: '#ecedf0',
            padding: '3rem 1.5rem',
            borderRadius: '1rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <Briefcase size={64} style={{ color: 'var(--primary)' }} />
            </div>
            <p className="font-medium" style={{ fontSize: '1.1rem', lineHeight: '1.4', color: 'var(--text-dark)' }}>
              Vagas em hospitais,<br />
              residências, clínicas e<br />
              famílias contratantes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const CourseModules = () => {
  const modules = [
    "Higienização, alimentação e medicação",
    "Mobilização e prevenção de quedas",
    "Sinais vitais",
    "Feridas, curativos, ostomias e sondas",
    "Processo de envelhecimento",
    "Primeiros socorros",
    "Cuidados com TEA",
    "Ética, acolhimento e comunicação",
    "Estágio supervisionado",
    "Empreendedorismo"
  ];

  // Let's reorder them as seen in the image to flow nicely in a zig-zag or columns
  const column1 = [
    "Higienização, alimentação e medicação",
    "Sinais vitais",
    "Processo de envelhecimento",
    "Cuidados com TEA",
    "Estágio supervisionado"
  ];
  const column2 = [
    "Mobilização e prevenção de quedas",
    "Feridas, curativos, ostomias e sondas",
    "Primeiros socorros",
    "Ética, acolhimento e comunicação",
    "Empreendedorismo"
  ];

  return (
    <section className="bg-alt section">
      <div className="container">
        <h2 className="text-3xl font-bold text-center text-primary" style={{ marginBottom: '1.5rem' }}>
          Você aprende tudo o que o mercado exige
        </h2>
        <p className="text-center font-bold" style={{ marginBottom: '4rem', fontSize: '1.15rem', color: 'var(--text-dark)' }}>
          Conteúdo do curso (160 horas):
        </p>

        {/* Layout de pílulas (Pills) da Imagem 3 */}
        <div className="grid grid-cols-2" style={{ gap: '1rem 3rem', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {column1.map((mod, i) => (
              <div key={`c1-${i}`} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                backgroundColor: '#fae9e9', /* Light pink/salmon matching ref 3 */
                padding: '1rem 1.5rem',
                borderRadius: '999px',
                color: '#4a4a4a',
                fontWeight: '500'
              }}>
                <CheckCircle2 color="var(--primary)" size={22} strokeWidth={2.5} />
                <span style={{ fontSize: '1.1rem' }}>{mod}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {column2.map((mod, i) => (
              <div key={`c2-${i}`} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                backgroundColor: '#fae9e9',
                padding: '1rem 1.5rem',
                borderRadius: '999px',
                color: '#4a4a4a',
                fontWeight: '500'
              }}>
                <CheckCircle2 color="var(--primary)" size={22} strokeWidth={2.5} />
                <span style={{ fontSize: '1.1rem' }}>{mod}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Bonuses = () => {
  return (
    <section className="bg-main section">
      <div className="container">
        <h2 className="text-3xl font-bold text-center text-primary" style={{ marginBottom: '3rem' }}>
          E ainda recebe DOIS cursos como presente:
        </h2>

        <div className="grid grid-cols-2" style={{ maxWidth: '900px', margin: '0 auto 3rem', alignItems: 'stretch', gap: '1.5rem' }}>
          <div className="bg-primary text-white" style={{ padding: '2rem', borderRadius: '1rem', background: 'var(--primary)', color: 'white' }}>
            <h3 className="text-2xl font-bold" style={{ color: 'white', marginBottom: '1rem' }}>🎁 Bônus 1</h3>
            <p className="text-lg">Curso de Primeiros Socorros</p>
          </div>
          <div className="bg-primary text-white" style={{ padding: '2rem', borderRadius: '1rem', background: 'var(--primary)', color: 'white' }}>
            <h3 className="text-2xl font-bold" style={{ color: 'white', marginBottom: '1rem' }}>🎁 Bônus 2</h3>
            <p className="text-lg">Especialização em cuidados com idosos com demência</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold" style={{ marginBottom: '2rem', color: 'var(--primary-hover)' }}>
            ➡️ Você faz um curso principal e leva 3 certificados para enriquecer seu currículo.
          </p>
          <WhatsAppLink
            phone="5511943823252"
            text="Olá! Cheguei pela página do Curso e gostaria de mais informações."
            className="btn btn-whatsapp text-xl"
            style={{ padding: '1.25rem 2.5rem' }}
          >
            Quero garantir os 3 certificados
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="bg-alt section text-center">
      <div className="container">
        <h2 className="text-3xl font-bold text-primary" style={{ marginBottom: '1rem' }}>
          Por que escolher a Impacta Care?
        </h2>
        <p className="text-xl font-semibold text-primary-hover" style={{ marginBottom: '3rem' }}>
          "Um grande exemplo que entrega carinho e dedicação"
        </p>

        <div className="grid grid-cols-3" style={{ gap: '2rem' }}>
          <div className="flex flex-col items-center gap-3">
            <Stethoscope className="text-primary" size={48} />
            <h3 className="text-xl font-bold">Profissionais Qualificados</h3>
            <p>Suporte da Mirian de Morais e Dra. Elania Passos em sua formação.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <BadgeCheck className="text-primary" size={48} />
            <h3 className="text-xl font-bold">Prática Real</h3>
            <p>Laboratório completo e acompanhamento próximo mesmo após a formação.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <HandHeart className="text-primary" size={48} />
            <h3 className="text-xl font-bold">Certificado Válido</h3>
            <p>Aceito em todo o Brasil, incluindo estágio supervisionado.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Offer = () => {
  return (
    <section className="bg-main section text-center">
      <div className="container">
        
        <div style={{ 
          backgroundColor: 'var(--primary)', 
          color: 'white', 
          maxWidth: '900px', 
          margin: '0 auto', 
          padding: '3rem 2rem', 
          borderRadius: '1.5rem', 
          boxShadow: '0 20px 40px rgba(201, 76, 93, 0.3)' 
        }}>
          
          <div style={{ marginBottom: '2rem' }}>
            <h2 className="text-3xl font-bold flex items-center justify-center gap-2" style={{ color: 'white', marginBottom: '1rem' }}>
              <span style={{ color: '#FBBF24' }}>⚠️</span> Vagas limitadas
            </h2>
            <p className="text-lg" style={{ marginBottom: '0.5rem' }}>Opções de turmas disponíveis:</p>
            <p className="text-xl font-bold">Quarta-feira | Sábado | Domingo</p>
            
            <div className="flex items-center justify-center gap-6" style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
               <span className="flex items-center gap-2"><Clock size={20} /> Das 9h às 17h</span>
               <span className="flex items-center gap-2"><MapPin size={20} /> 5 encontros presenciais</span>
            </div>
            <p className="text-sm" style={{ marginTop: '1rem', opacity: 0.9 }}>
              Turmas em dias diferentes para se adaptar à sua rotina.
            </p>
          </div>

          <div style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.15)', 
            borderRadius: '1rem', 
            padding: '2rem',
            textAlign: 'left',
            backdropFilter: 'blur(10px)',
            marginBottom: '2rem'
          }}>
             <div className="grid grid-cols-2" style={{ gap: '2rem', alignItems: 'center' }}>
                
                {/* Lado Esquerdo: Preço */}
                <div>
                  <p className="text-xl" style={{ textDecoration: 'line-through', opacity: 0.8 }}>De R$ 1.349 por apenas</p>
                  <h3 className="text-5xl font-bold flex items-baseline" style={{ margin: '0.5rem 0', color: 'white' }}>
                    <span className="text-3xl" style={{ marginRight: '0.25rem' }}>R$</span>
                    779
                    <span className="text-3xl" style={{ marginLeft: '0.25rem' }}>,00</span>
                  </h3>
                  <p className="text-lg font-semibold" style={{ marginBottom: '0.5rem' }}>Em até 5x sem juros.</p>
                  <p className="text-sm" style={{ opacity: 0.8 }}>Matrícula: R$59,00</p>
                </div>

                {/* Lado Direito: Benefícios */}
                <div>
                   <h4 className="text-xl font-bold" style={{ marginBottom: '1rem' }}>Você recebe:</h4>
                   <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <li className="flex items-start gap-2"><CheckCircle2 size={20} style={{ minWidth: '20px', marginTop: '3px' }} /> Curso Presencial de Cuidador de Idosos (160h)</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={20} style={{ minWidth: '20px', marginTop: '3px' }} /> Estágio supervisionado</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={20} style={{ minWidth: '20px', marginTop: '3px' }} /> Apostila digital</li>
                    <li className="flex items-start gap-2"><CheckCircle2 size={20} style={{ minWidth: '20px', marginTop: '3px' }} /> Laboratório prático</li>
                    <li className="flex items-start gap-2" style={{ marginTop: '0.5rem', color: '#FBBF24', fontWeight: 'bold' }}>🎁 Curso Bônus: Primeiros Socorros</li>
                    <li className="flex items-start gap-2" style={{ color: '#FBBF24', fontWeight: 'bold' }}>🎁 Curso Bônus: Especialização em cuidados com idosos com demência</li>
                    <li className="flex items-start gap-2" style={{ marginTop: '0.5rem', fontWeight: 'bold' }}>➡️ Total: até 3 certificados para fortalecer seu currículo.</li>
                   </ul>
                </div>

             </div>
          </div>

          <WhatsAppLink
            phone="5511943823252"
            text="Olá! Gostaria de garantir minha vaga e os 3 certificados no Curso de Cuidador de Idosos."
            className="btn btn-whatsapp text-xl"
            style={{ 
              width: '100%', 
              maxWidth: '600px',
              padding: '1.25rem', 
              backgroundColor: '#65a30d', 
              boxShadow: '0 6px 0 #4d7c0f',
              borderRadius: '0.75rem',
              transition: 'all 0.1s'
            }}
          >
            Quero garantir minha vaga com 3 certificados
          </WhatsAppLink>
          
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "Preciso ter experiência na área?", a: "Não. Você aprende tudo do zero, com prática real." },
    { q: "Quantos certificados eu recebo?", a: "Você se matricula no curso principal e recebe dois cursos extras de presente — totalizando 3 certificados." },
    { q: "O certificado é válido?", a: "Sim! Reconhecido e aceito em todo o Brasil." },
    { q: "Tem estágio?", a: "Sim, estágio supervisionado acompanhado por profissionais." }
  ];

  return (
    <section className="bg-alt section">
      <div className="container text-center">
        <h2 className="text-3xl font-bold text-primary" style={{ marginBottom: '3rem' }}>Perguntas Frequentes</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--bg-main)' }}>
              <h3 className="text-xl font-bold text-primary" style={{ marginBottom: '0.5rem' }}>{faq.q}</h3>
              <p className="text-lg">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-main" style={{ padding: '3rem 0' }}>
      <div className="container text-center">
        <div className="flex flex-col items-center gap-4" style={{ marginBottom: '2rem' }}>
          <div className="flex items-center gap-2">
            <Phone size={20} className="text-primary" />
            <a href="https://wa.me/5511943823252" className="hover:text-primary">(11) 9 4382-3252 - Mirian de Morais</a>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={20} className="text-primary" />
            <a href="https://wa.me/5511983035562" className="hover:text-primary">(11) 9 8303-5562 - Dra. Elania Passos</a>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={20} className="text-primary" />
            <a href="mailto:mirian.demoraes13@gmail.com" className="hover:text-primary">mirian.demoraes13@gmail.com</a>
          </div>
          <div className="flex items-center gap-2">
            <Instagram size={20} className="text-primary" />
            <a href="https://instagram.com/impacta_care" target="_blank" rel="noreferrer" className="hover:text-primary">@impacta_care</a>
          </div>
        </div>
        <p className="text-sm text-text-muted">© 2026 Impacta Care Home Care. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/5511943823252?text=Olá! Cheguei pelo site e gostaria de tirar dúvidas sobre o curso."
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        backgroundColor: 'var(--success)',
        color: 'white',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
        zIndex: 1000,
        transition: 'transform 0.3s'
      }}
      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    </a>
  );
};

function App() {
  return (
    <div className="app-wrapper">
      <Hero />
      <PainPoints />
      <MarketGrowth />
      <CourseModules />
      <Bonuses />
      <Testimonials />
      <WhyChooseUs />
      <Offer />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
