import { SampleStudyMaterial, GeneratedStudyNotes } from '../types';

export const SAMPLE_MATERIALS: SampleStudyMaterial[] = [
  {
    id: 'bio-photosynthesis',
    title: 'Photosynthesis & Cellular Respiration',
    subject: 'Biology',
    content: `Photosynthesis is the biochemical process by which photoautotrophic organisms, such as plants, algae, and cyanobacteria, convert solar radiant energy into chemical energy stored in the covalent bonds of carbohydrate molecules, primarily glucose. The overarching balanced equation is: 6 CO₂ + 6 H₂O + Photons → C₆H₁₂O₆ + 6 O₂.

This conversion occurs within specialized organelles known as chloroplasts, specifically within the thylakoid membranes (site of light-dependent reactions) and the stroma (site of the Calvin Cycle or light-independent reactions). During the light-dependent phase, chlorophyll pigments absorb photons, exciting electrons that cascade through an Electron Transport Chain (ETC), generating ATP via photophosphorylation and NADPH via ferredoxin-NADP+ reductase. Water molecules undergo photolysis, releasing molecular oxygen as a byproduct.

In the stroma, the enzyme RuBisCO catalyzes the fixation of atmospheric CO₂ to ribulose-1,5-bisphosphate (RuBP), initiating the Calvin cycle. Through subsequent reduction and regeneration phases consuming ATP and NADPH, glyceraldehyde-3-phosphate (G3P) is synthesized, which cells subsequently convert into glucose, sucrose, and starch for long-term energy reserves. Conversely, cellular respiration in mitochondria oxidizes these substrates to yield cellular ATP via glycolysis, the Krebs cycle, and oxidative phosphorylation.`
  },
  {
    id: 'cs-operating-systems',
    title: 'Operating Systems: Process Management & Deadlocks',
    subject: 'Computer Science',
    content: `In modern operating systems, a process is an active instance of a computer program in execution, encompassing the program counter, CPU registers, stack, and memory address space. The OS kernel schedules processes across physical cores using algorithms such as Round Robin, Shortest Job First (SJF), and Multi-Level Feedback Queues (MLFQ).

A central challenge in concurrent computation is resource contention leading to deadlocks. A deadlock occurs when a set of concurrent processes are permanently blocked because each process holds a resource while waiting for another resource held by another process in the set.

According to Coffman's conditions, four simultaneous conditions must hold for a deadlock to occur:
1. Mutual Exclusion: At least one resource is held in a non-shareable mode.
2. Hold and Wait: A process holding at least one resource is actively requesting additional resources held by other processes.
3. No Preemption: Resources cannot be forcibly revoked from a process; they can only be released voluntarily.
4. Circular Wait: A closed chain of processes exists such that each process holds resources needed by the next process in the chain.

Mitigation strategies include deadlock prevention (invalidating at least one Coffman condition), deadlock avoidance (such as Dijkstra's Banker's Algorithm, which verifies that granting a request leaves the system in a safe state), and deadlock detection combined with recovery (process termination or resource preemption).`
  },
  {
    id: 'physics-newtons-laws',
    title: "Newton's Laws of Motion & Momentum",
    subject: 'Physics',
    content: `Sir Isaac Newton formulated three fundamental laws of classical mechanics that govern the macroscopic motion of physical bodies under the influence of applied forces.

First Law (Inertia): A body at rest remains at rest, and a body in uniform rectilinear motion continues with constant velocity unless compelled to change its state by an unbalanced external force. Inertia is quantified by inertial mass.

Second Law (Force & Momentum): The rate of change of linear momentum (p = mv) of a particle is directly proportional to the net applied force and takes place in the direction in which that force acts: F_net = dp/dt. For systems with constant mass, this simplifies to the famous vector equation F = ma.

Third Law (Action & Reaction): When body A exerts a contact or field force on body B, body B simultaneously exerts a force of equal magnitude and opposite direction on body A (F_AB = -F_BA). These action-reaction pairs never act on the same object, which is why they do not cancel each other out.

Conservation of linear momentum states that the total momentum of an isolated physical system remains invariant when the net external force is zero, providing the cornerstone for analyzing both elastic collisions (where kinetic energy is conserved) and inelastic collisions.`
  }
];

export const INITIAL_PREVIEW_NOTES: GeneratedStudyNotes = {
  summary: "Photosynthesis transforms sunlight, water, and carbon dioxide into chemical energy (glucose) and releases vital oxygen. Cellular respiration performs the reverse by breaking down glucose to produce cellular ATP.",
  importantPoints: [
    "Light-dependent reactions occur in thylakoid membranes, producing ATP, NADPH, and releasing oxygen via photolysis of water.",
    "The Calvin cycle (light-independent reactions) occurs in the stroma, using RuBisCO to fix CO₂ into energy-rich sugars.",
    "Photosynthesis and cellular respiration form a complementary planetary energy loop sustaining aerobic life."
  ],
  simpleExplanation: "Think of a chloroplast as a miniature solar-powered kitchen. In the light kitchen (the thylakoid solar panels), sunlight captures energy and charges up molecular batteries (ATP and NADPH) while splashing out oxygen as steam. In the dark kitchen (the stroma pantry), a master chef named RuBisCO catches carbon dioxide from the air and bakes it into sugar cakes using those charged batteries.",
  keyTerms: [
    {
      term: "Chloroplast",
      definition: "Plant cell organelle where photosynthesis takes place, housing thylakoids and stroma."
    },
    {
      term: "RuBisCO",
      definition: "The primary enzyme in the Calvin cycle that fixes atmospheric CO₂ into organic sugars."
    },
    {
      term: "Photolysis",
      definition: "The light-driven splitting of water molecules into hydrogen ions, electrons, and oxygen gas."
    },
    {
      term: "Thylakoid Membrane",
      definition: "Membrane sacs containing chlorophyll where the light-dependent reactions take place."
    }
  ],
  quickRevision: [
    "Equation: 6 CO₂ + 6 H₂O + Light → C₆H₁₂O₆ + 6 O₂",
    "Light Reactions: Thylakoid → Inputs: H₂O + Light → Outputs: ATP + NADPH + O₂",
    "Dark Reactions (Calvin Cycle): Stroma → Inputs: CO₂ + ATP + NADPH → Output: Glucose (G3P)",
    "Chlorophyll reflects green light and absorbs blue & red wavelengths."
  ],
  practiceQuestions: [
    {
      id: "q1",
      question: "Where do the light-dependent reactions of photosynthesis take place inside plant cells?",
      options: [
        "In the inner mitochondrial matrix",
        "Within the thylakoid membranes of chloroplasts",
        "Inside the cell nucleus",
        "Freely in the cytoplasm"
      ],
      correctAnswerIndex: 1,
      explanation: "Light-dependent reactions occur specifically within the thylakoid membranes where chlorophyll pigment complexes absorb sunlight."
    },
    {
      id: "q2",
      question: "What is the primary role of the enzyme RuBisCO in the Calvin Cycle?",
      options: [
        "To split water molecules into oxygen and hydrogen",
        "To pump sodium ions across the cell membrane",
        "To catalyze the fixation of carbon dioxide into organic molecules",
        "To generate ATP using mechanical rotation"
      ],
      correctAnswerIndex: 2,
      explanation: "RuBisCO catalyzes the fixation of atmospheric CO₂ to RuBP, initiating the light-independent synthesis of sugars."
    },
    {
      id: "q3",
      question: "What is the source of the molecular oxygen (O₂) released as a byproduct during photosynthesis?",
      options: [
        "The photolysis (splitting) of water molecules",
        "The breakdown of carbon dioxide in the Calvin cycle",
        "The degradation of glucose in mitochondria",
        "The evaporation of cellular sap"
      ],
      correctAnswerIndex: 0,
      explanation: "Water molecules (H₂O) are split during light-dependent reactions, providing electrons for the ETC and releasing O₂ into the atmosphere."
    }
  ]
};
