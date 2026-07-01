import { Question } from '../types';

export const curatedQuestions: Question[] = [
  // 1. Access Control
  {
    id: 1,
    category: 'Access Control',
    questionText: 'A visitor arrives at the main gate without an appointment but claims to have urgent business with the Consul. What is your correct immediate response?',
    options: [
      'Allow them in immediately and escort them to the consular office.',
      'Deny entry, ask them to stand back, and instruct them to make an appointment online or contact the consular section by phone.',
      'Take their passport and go inside to look for the Consul yourself.',
      'Ignore the visitor until they decide to leave the gate area.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um visitante chega ao portão principal sem agendamento, mas afirma ter assuntos urgentes com o Cônsul. Qual é a sua resposta imediata correta?',
    explanation: 'Na segurança diplomática, o controle de acesso rígido é essencial. Visitantes sem agendamento prévio não podem entrar nas instalações da Embaixada. Devem ser orientados de forma cortês, porém firme, a agendar um atendimento online ou entrar em contato pelos canais oficiais de telefone, mantendo o perímetro seguro.'
  },
  {
    id: 2,
    category: 'Access Control',
    questionText: 'During a vehicle inspection at the sally port, you notice an undeclared, sealed wooden crate in the trunk of a delivery truck. What should you do?',
    options: [
      'Open the crate immediately with a crowbar without asking any questions.',
      'Refuse vehicle entry, instruct the driver to keep the vehicle in place, and immediately notify the Security Supervisor/Shift Leader.',
      'Let the truck enter and assume the receiving department will inspect it.',
      'Tell the driver to throw the box over the fence into the embassy yard.'
    ],
    correctAnswerIndex: 1,
    translation: 'Durante a inspeção de um veículo na eclusa (sally port), você nota uma caixa de madeira selada e não declarada no porta-malas de um caminhão de entrega. O que você deve fazer?',
    explanation: 'Qualquer item não declarado ou suspeito em um veículo de entrega constitui uma ameaça em potencial. O veículo deve ser retido no ponto de verificação externo, e o Supervisor de Segurança deve ser acionado imediatamente para avaliação de risco antes de qualquer ação.'
  },
  {
    id: 3,
    category: 'Access Control',
    questionText: 'A person wearing a maintenance uniform claims they are here to fix the air conditioning in the Ambassador\'s office but has no official work order. What protocol must you follow?',
    options: [
      'Escort them directly to the Ambassador\'s office since the AC is important.',
      'Give them a temporary badge and let them walk around the facility.',
      'Verify their identity, check the pre-approved visitor log, and contact the facilities manager or the Regional Security Officer (RSO) for verification.',
      'Tell them to go back and return tomorrow with their tools.'
    ],
    correctAnswerIndex: 2,
    translation: 'Uma pessoa vestindo uniforme de manutenção afirma que está aqui para consertar o ar-condicionado no gabinete do Embaixador, mas não possui ordem de serviço oficial. Qual protocolo você deve seguir?',
    explanation: 'Prestadores de serviços sem credenciais ou sem ordem de serviço pré-aprovada representam um risco de engenharia social. A identidade deve ser checada no registro de visitantes e confirmada com o gestor de instalações ou RSO antes de qualquer acesso às áreas reservadas (especialmente o gabinete do Embaixador).'
  },
  {
    id: 4,
    category: 'Access Control',
    questionText: 'What does the term "Sally Port" refer to in the context of embassy security?',
    options: [
      'The designated office where local employees receive their monthly salaries.',
      'A secure, double-gated entry system (lock system) used to inspect vehicles before they enter the inner compound.',
      'The exit door used exclusively by consular officers during an evacuation.',
      'A marine barracks recreation area.'
    ],
    correctAnswerIndex: 1,
    translation: 'A que se refere o termo "Sally Port" no contexto de segurança da embaixada?',
    explanation: 'A "Sally Port" (eclusa de veículos) é uma área de contenção de segurança com dois portões intertravados. O primeiro portão se abre para deixar o veículo entrar e se fecha, mantendo o carro confinado e seguro enquanto a inspeção completa contra explosivos e contrabando é realizada, antes de abrir o segundo portão.'
  },

  // 2. Passport & ID Verification
  {
    id: 5,
    category: 'Passport & ID',
    questionText: 'A visa applicant presents a passport where the photo appears slightly raised and the laminate has bubbles around the edges. What should you do?',
    options: [
      'Accept it because the person looks exactly like the photo.',
      'Politely hold the passport, ask the visitor to wait, and quietly alert the Consular Security Officer or Supervisor about a suspected counterfeit document.',
      'Yell at the applicant and call the local police immediately in front of everyone.',
      'Cut the photo out to see if there is another photo underneath.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um solicitante de visto apresenta um passaporte cuja foto parece ligeiramente saliente e o laminado possui bolhas nas bordas. O que você deve fazer?',
    explanation: 'Foto sobressalente ou bolhas no plástico laminado são sinais clássicos de falsificação ou adulteração física de passaporte. O procedimento correto é reter o documento discretamente e relatar a suspeita ao Oficial de Segurança Consular ou supervisor, evitando causar pânico ou confrontos.'
  },
  {
    id: 6,
    category: 'Passport & ID',
    questionText: 'What is a "Diplomatic Passport" and what privileges does it represent at an embassy gate?',
    options: [
      'A passport that allows any citizen to travel for free on government flights.',
      'A travel document issued to diplomats that, under international law (Vienna Convention), protects them from search or arrest, requiring courteous and prioritized processing.',
      'A special passport that allows visitors to skip security screening entirely without their bags being scanned.',
      'A pass that lets local guards enter the United States without a visa.'
    ],
    correctAnswerIndex: 1,
    translation: 'O que é um "Passaporte Diplomático" e quais privilégios ele representa no portão da embaixada?',
    explanation: 'Sob a Convenção de Viena de 1961, portadores de passaportes diplomáticos possuem imunidade e status oficial. Embora os procedimentos de triagem física da embaixada ainda se apliquem para acesso físico (salvo acordos especiais), eles devem receber um atendimento altamente cortês, prioritário e respeitoso.'
  },
  {
    id: 7,
    category: 'Passport & ID',
    questionText: 'A local Cape Verdean citizen brings a "Cédula de Identidade" that expired five years ago as their only form of identification for an interview. What is the protocol?',
    options: [
      'Accept the expired Cédula because Cabo Verdean documents never really lose validity.',
      'Inform them politely that they must present a valid, unexpired government-issued photo ID (such as a valid CNI, Passport, or Driver\'s License) to gain entry.',
      'Let them in, but keep their mobile phone and shoes at the gate as security deposit.',
      'Call local security to arrest them for carrying an expired ID.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um cidadão cabo-verdiano traz uma Cédula de Identidade que expirou há cinco anos como único documento de identificação para uma entrevista. Qual é o protocolo?',
    explanation: 'Documentos expirados não são aceitos para acesso às instalações da Embaixada devido ao risco de roubo de identidade. O cidadão deve ser instruído educadamente a retornar com um documento de identidade nacional válido e dentro do prazo (como o CNI - Cartão Nacional de Identidade ou Passaporte).'
  },

  // 3. Diplomatic Terms
  {
    id: 8,
    category: 'Diplomatic Terms',
    questionText: 'Which official is the highest-ranking diplomatic representative of the United States in Cabo Verde and resides at the Ambassador\'s Residence?',
    options: [
      'The Chief Marine Guard',
      'The Regional Security Officer (RSO)',
      'The Ambassador (Chief of Mission)',
      'The Consular Section Chief'
    ],
    correctAnswerIndex: 2,
    translation: 'Qual autoridade é o representante diplomático de mais alto escalão dos Estados Unidos em Cabo Verde e reside na Residência do Embaixador?',
    explanation: 'O Embaixador é o Chefe de Missão e o representante oficial pessoal do Presidente dos EUA no país anfitrião (Cabo Verde). Proteger o Embaixador, sua família e sua residência oficial em Praia é uma das prioridades máximas da equipe de segurança.'
  },
  {
    id: 9,
    category: 'Diplomatic Terms',
    questionText: 'What does the term "Diplomatic Pouch" (or Diplomatic Bag) mean, and can a security guard open it to inspect its contents?',
    options: [
      'It is a secure courier bag used to send official government correspondence, and it is legally protected from being opened, searched, or detained by anyone under international treaty.',
      'It is a plastic trash bag used by diplomats that guards must search for recycled items.',
      'It is a personal backpack that any US diplomat carries, which guards can inspect if they suspect it contains food.',
      'It is a special safety pouch for carrying official keys that must be inspected daily.'
    ],
    correctAnswerIndex: 0,
    translation: 'O que significa o termo "Mala Diplomática" e um guarda de segurança pode abri-la para inspecionar seu conteúdo?',
    explanation: 'A Mala Diplomática possui inviolabilidade jurídica garantida pelo artigo 27 da Convenção de Viena. Ela nunca pode ser aberta, inspecionada por raio-X ou retida sob nenhuma circunstância. Qualquer interferência com a mala diplomática representa um grave incidente internacional.'
  },
  {
    id: 10,
    category: 'Diplomatic Terms',
    questionText: 'In an embassy, what is the "RSO" responsible for?',
    options: [
      'Repairing the Office Computers and Servers.',
      'The Regional Security Officer (RSO) is a special agent responsible for all security programs, personnel protection, and physical security of the diplomatic mission.',
      'Running the embassy canteen and organizing local Cape Verdean events.',
      'Recruiting local Cabo Verde citizens for visas.'
    ],
    correctAnswerIndex: 1,
    translation: 'Em uma embaixada, o que é de responsabilidade do "RSO"?',
    explanation: 'O RSO (Regional Security Officer) é o chefe máximo da segurança na Embaixada. Ele gerencia o destacamento de Fuzileiros Navais (MSGs), os guardas locais contratados (LGF), a segurança física das instalações e responde diretamente ao Embaixador por incidentes de segurança.'
  },

  // 4. Patrol & Rounds
  {
    id: 11,
    category: 'Patrol & Rounds',
    questionText: 'During a night patrol of the exterior fence of the embassy in Praia, you notice a section of the barbed wire has been cut and a heavy backpack is lying nearby. What should you do first?',
    options: [
      'Pick up the backpack immediately, open it, and look inside for money.',
      'Use your tactical radio to report your exact location, the cut fence, and the suspicious bag; establish a safe perimeter and do not touch the bag.',
      'Climb through the cut fence to see if you can find the person who did it.',
      'Ignore it and leave it for the morning shift to report.'
    ],
    correctAnswerIndex: 1,
    translation: 'Durante uma ronda noturna na cerca externa da embaixada na Praia, você nota que uma seção do arame farpado foi cortada e há uma mochila pesada caída por perto. O que você deve fazer primeiro?',
    explanation: 'Arame cortado indica uma possível invasão de perímetro, e a mochila pode conter um artefato explosivo improvisado (IED). O procedimento padrão é relatar imediatamente via rádio, não tocar em nenhum objeto suspeito e isolar a área para segurança de todos.'
  },
  {
    id: 12,
    category: 'Patrol & Rounds',
    questionText: 'What is the correct way to communicate a secure status during a routine radio check?',
    options: [
      '"Everything is super cool here, no problems at all!"',
      '"Post 1, Code 4. All secure. Over."',
      '"I am going to sleep now, wake me up later. Out."',
      '"Attention, we have some ghosts near the backyard."'
    ],
    correctAnswerIndex: 1,
    translation: 'Qual é a forma correta de comunicar um status seguro durante um teste de rádio rotineiro?',
    explanation: 'A comunicação via rádio em segurança diplomática deve ser breve, codificada e altamente profissional. "Post 1, Code 4" (ou os códigos específicos estabelecidos pela embaixada) indica que a situação está sob controle e as redondezas estão limpas/seguras.'
  },
  {
    id: 13,
    category: 'Patrol & Rounds',
    questionText: 'You find an unlocked office door inside the embassy during a late-night patrol. What is the standard security protocol?',
    options: [
      'Lock it, leave a security violation notice, report the exact room number to the security control center, and log it in your shift report.',
      'Go inside, use the office computer to browse the web, and leave the door open.',
      'Keep it open so the cleaning staff can enter easily without keys.',
      'Take a nap in the office chair and lock it when you wake up.'
    ],
    correctAnswerIndex: 0,
    translation: 'Você encontra a porta de um escritório destrancada dentro da embaixada durante uma ronda tarde da noite. Qual é o protocolo padrão de segurança?',
    explanation: 'Portas de escritórios destrancadas à noite constituem violações de segurança de informações/dados protegidos. O guarda deve trancar a porta, preencher uma notificação de violação (Security Violation Notice) para o RSO e registrar o fato detalhadamente no relatório de serviço.'
  },

  // 5. Crisis Management
  {
    id: 14,
    category: 'Crisis Management',
    questionText: 'A loud protest begins to form spontaneously directly in front of the main consular gate in Praia. What is your immediate priority as a perimeter guard?',
    options: [
      'Go outside and argue with the protesters to make them go away.',
      'Immediately lock and secure the gate, retreat to a secure defensive post, alert the Security Control Center, and monitor the situation safely.',
      'Open the gate and invite the protest leaders in to discuss their grievances.',
      'Throw tear gas immediately without receiving orders from the supervisor.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um protesto barulhento começa a se formar espontaneamente em frente ao portão consular principal na Praia. Qual é a sua prioridade imediata como guarda do perímetro?',
    explanation: 'Durante uma manifestação espontânea, a segurança física da barreira deve ser garantida imediatamente. O guarda deve trancar o portão, recuar para um ponto seguro de observação/abrigo dentro das instalações, notificar o centro de controle e aguardar instruções da liderança (RSO / Polícia local).'
  },
  {
    id: 15,
    category: 'Crisis Management',
    questionText: 'An active fire alarm goes off in the consular section during public hours. How should you direct the crowded waiting room of local visitors?',
    options: [
      'Tell everyone to run as fast as they can to the nearest windows and jump out.',
      'Calmly and firmly guide the visitors in Portuguese/Creole to the designated emergency exit, ensuring nobody leaves their personal belongings in a way that blocks paths, and escort them to the secure assembly point.',
      'Lock all doors and keep the visitors inside until the fire department arrives.',
      'Tell the visitors to ignore the alarm and continue waiting for their visas.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um alarme de incêndio ativo dispara na seção consular durante o horário de atendimento ao público. Como você deve direcionar a sala de espera cheia de visitantes locais?',
    explanation: 'Em emergências com grande fluxo de público local, a liderança calma é vital. O guarda deve instruir as pessoas nos idiomas locais (Português e Crioulo Cabo-verdiano) para evitar pânico, direcionando-os em fila ordenada para a saída de emergência correta até o Ponto de Encontro Seguro.'
  },
  {
    id: 16,
    category: 'Crisis Management',
    questionText: 'What does the acronym "I.E.D." stand for, and what are the initial safety procedures upon locating one?',
    options: [
      'Internal Embassy Department; go inside and write a memo about it.',
      'Improvised Explosive Device; clear the area, do not touch or move it, do not use radio or cellphones near it, and notify supervisors from a safe distance.',
      'Immediate Emergency Drill; start running around the courtyard screaming.',
      'International Diplomatic Escort; greet the visitor with a formal handshake.'
    ],
    correctAnswerIndex: 1,
    translation: 'O que significa a sigla "I.E.D." e quais são os procedimentos iniciais de segurança ao localizar um?',
    explanation: 'I.E.D. significa Artefato Explosivo Improvisado (bomba). O procedimento inicial de segurança é o isolamento imediato da área (perímetro de segurança), nunca tocar ou mover o objeto, evitar uso de rádios ou celulares muito próximos (ondas de rádio podem detonar certas bombas) e relatar de um ponto seguro.'
  },

  // 6. Public Interaction
  {
    id: 17,
    category: 'Public Interaction',
    questionText: 'An elderly lady from Cabo Verde is confused about where to queue for her immigrant visa interview and speaks only Cape Verdean Creole (Kriolu). What is the most professional response?',
    options: [
      'Ignore her because she does not speak English.',
      'Shout instructions in English louder until she understands.',
      'Politely greet her, and in a calm tone using Cape Verdean Creole/Portuguese, direct her kindly to the designated consular waiting queue, helping her feel respected.',
      'Ask her to leave the embassy until she can hire an English translator.'
    ],
    correctAnswerIndex: 2,
    translation: 'Uma senhora idosa de Cabo Verde está confusa sobre onde deve aguardar a fila para sua entrevista de visto de imigrante e fala apenas Crioulo Cabo-verdiano (Kriolu). Qual é a resposta mais profissional?',
    explanation: 'A Embaixada dos EUA preza pelas boas relações com a comunidade local em Cabo Verde. Demonstrar respeito, cortesia e capacidade de orientação clara no idioma local (Crioulo/Português) é fundamental para manter a ordem, a segurança e a imagem positiva da Missão Diplomática.'
  },
  {
    id: 18,
    category: 'Public Interaction',
    questionText: 'A high-level American diplomat arrives at the gate in a vehicle with CD (Corpo Diplomático) plates. How should you interact with them?',
    options: [
      'Stop them, make them get out of the vehicle, and search them aggressively.',
      'Politely greet them with "Good morning, Sir/Ma\'am," verify their diplomatic ID, confirm authorization, and allow prompt, prioritized entry following embassy protocol.',
      'Tell them to park on the street and walk inside by themselves.',
      'Pretend you don\'t see them and continue reading your manual.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um diplomata americano de alto escalão chega ao portão em um veículo com placas CD (Corpo Diplomático). Como você deve interagir com ele?',
    explanation: 'Diplomatas de alto nível e funcionários de missão merecem a mais alta cortesia profissional e agilidade nos portões. O guarda deve saudar formalmente em inglês, realizar a verificação visual obrigatória do ID diplomático de forma respeitosa e permitir a entrada fluida e segura.'
  },
  {
    id: 19,
    category: 'Public Interaction',
    questionText: 'A visitor starts filming the main gate camera setup with their smartphone. What is the correct way to handle this situation?',
    options: [
      'Attack the visitor and break their smartphone immediately.',
      'Politely inform the visitor that photography or filming of embassy security systems is strictly prohibited for security reasons, ask them to stop, and report the incident to the control center.',
      'Smile and strike a pose for their camera.',
      'Run inside and hide behind the bulletproof glass.'
    ],
    correctAnswerIndex: 1,
    translation: 'Um visitante começa a filmar as câmeras do portão principal com o seu smartphone. Qual é a forma correta de lidar com essa situação?',
    explanation: 'Fotografar ou filmar pontos de segurança da Embaixada é proibido por razões de proteção contra vigilância hostil. Deve-se intervir de forma assertiva e educada, explicando a norma, solicitando a interrupção da filmagem e informando a segurança interna/RSO para monitoramento de segurança.'
  },
  {
    id: 20,
    category: 'Access Control',
    questionText: 'If a local police officer from the Praia Police station asks to enter the embassy compound with their service weapon to visit a friend, what is the rule?',
    options: [
      'Let them in immediately because they are police officers.',
      'Politely inform them that firearms are not permitted inside the embassy grounds for unauthorized visitors, and they must either store their weapon securely elsewhere or get RSO approval.',
      'Take their weapon and keep it in your personal pocket.',
      'Tell them police officers are never allowed near the embassy.'
    ],
    correctAnswerIndex: 1,
    translation: 'Se um policial local da esquadra da Praia pedir para entrar nas instalações da embaixada com a sua arma de serviço para visitar um amigo, qual é a regra?',
    explanation: 'Nenhuma arma de fogo externa (mesmo de forças policiais locais) é permitida dentro das instalações diplomáticas americanas, a menos que haja autorização específica prévia do RSO em resposta a emergências. O policial deve guardar a arma ou ter a permissão especial do RSO antes de passar pela segurança.'
  }
];
