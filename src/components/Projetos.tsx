import { Stage } from './Stage';
import { Reveal } from './Reveal';
import { ProjectCard } from './ProjectCard';
import { useState } from 'react';
import { projects, whatsappUrl } from '../data/content';
import './Projetos.css';

export function Projetos() {
  const [slot, setSlot] = useState('');
  const clinic = new URL(whatsappUrl);
  clinic.searchParams.set('text', 'Oi, Gabriela! Vi a demonstração do Cuidaris e quero conversar sobre a rotina da minha clínica.');
  return (
    <Stage id="projetos" kicker="STAGE 1" title="PROJETOS">
      <article id="cuidaris" className="clinic-demo">
        <div>
          <small>CUIDARIS · AGENDA DE CLÍNICA</small>
          <h3>Como evitar duas consultas no mesmo horário?</h3>
          <p>Simulação com dados fictícios. Nenhuma consulta será marcada.</p>
          <a href={clinic.href} data-umami-event="whatsapp_Projetos" target="_blank" rel="noopener noreferrer">Conversar sobre minha clínica no WhatsApp ↗</a>
        </div>
        <div>
          <p>Teste um horário na agenda da Dra. Ana</p>
          {['09:00', '09:30'].map(time => (
            <button key={time} type="button" aria-pressed={slot === time}
              onClick={() => setSlot(time)}>{time}</button>
          ))}
          <p role="status">{slot === '09:00' ? 'Conflito de horário. A Dra. Ana já tem uma consulta às 09:00. Tente 09:30.' :
            slot ? '09:30 está livre. A equipe pode seguir com o agendamento.' : 'Comece por 09:00 para ver o alerta de conflito.'}</p>
        </div>
      </article>
      <Reveal>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </Reveal>
      <p className="projects-note">
        <span aria-hidden="true">▸</span> Mais de 10 projetos no ar. Alguns são sob
        confidencialidade e não aparecem aqui.
      </p>
    </Stage>
  );
}
