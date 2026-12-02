export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  treatment: string;
  comment: string;
  rating: number;
  photoPosition: "left" | "center" | "right";
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface DoctorConfig {
  name: string;
  firstName: string;
  specialty: string;
  tagline: string;
  bio: string;
  // experienceYears: number;
  hospitals: string[];
  certifications: string[];
  credentials: {
  medicalLicense: string;
  specialistLicense: string;
  specialtyUniversity: string;
  boardCertificate: string;
  cofeprisNotice: string;
};
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  schedule: string[];
  socials: { instagram: string; facebook: string; linkedin: string };
  services: Service[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  mapEmbedUrl: string;
  siteUrl: string;
}

export const doctor: DoctorConfig = {
  name: "Dr.  Korel Hernandez",
  firstName: "",
  specialty: "Cirujano General",
tagline:
  "Especialista en cirugía general y laparoscópica. Atención personalizada para enfermedades de la vesícula biliar, hernias y otros padecimientos abdominales.",
  bio: "Mi compromiso es acompañarte con claridad desde la primera consulta hasta tu recuperación. Combino experiencia quirúrgica, técnicas de mínima invasión y un trato cercano para que tomes decisiones informadas y seguras.",
  // experienceYears: 3,
  hospitals: ["Zona Metropolitana de Guadalajara"],
  certifications: [
    "Consejo Mexicano de Cirugía General",
    "Asociación Mexicana de Cirugía General",
  ],
  credentials: {
    medicalLicense: "12418072",
    specialistLicense: "15027629",
    specialtyUniversity: "Universidad de Guadalajara",
    boardCertificate: "C25005025",
    cofeprisNotice: "2614105036A01611",
  },
  ],
  address: "Hospital Ángeles Andares, Av. Patria 1355, Piso 18, Consultorio 1825B, Puerta de Hierro, 45116 Zapopan, Jalisco.",
  phone: "+52 33 1605 4777",
  whatsapp: "523316054777",
  email: "md.korel.hl@gmail.com",
  schedule: ["Lunes a viernes · 09:00–19:00", "Sábado · 09:00–14:00"],
  socials: {
    instagram: "https://www.instagram.com/dr.korel/",
    facebook: "https://www.facebook.com/profile.php?id=61588395500230",
    linkedin: "https://linkedin.com/",
  },
  services: [
    {
      icon: "✦",
      title: "Consulta de cirugía general",
      description: "Evaluación integral, diagnóstico claro y un plan de tratamiento hecho para ti.",
    },
    {
      icon: "◇",
      title: "Cirugía de Hernias",
      description: "Diagnóstico y reparación de hernias inguinales, umbilicales y de pared abdominal.",
    },
    {
      icon: "◌",
      title: "Cirugía laparoscópica",
      description:
        "Procedimientos laparoscópicos cuando están indicados, con incisiones más pequeñas.",
    },
    {
      icon: "◒",
      title: "Cirugía de vesícula biliar",
      description: "Valoración y tratamiento de cálculos e inflamación de la vesícula biliar.",
    },
    {
      icon: "⌁",
      title: "Lipomas y lesiones de piel",
      description:
        "Valoración y retiro de lipomas, quistes y otras lesiones de tejidos superficiales.",
    },
    {
      icon: "◎",
      title: "Cirugía gastrointestinal",
      description: "Valoración y tratamiento quirúrgico de enfermedades del estómago e intestino.",
    },
  ],
  testimonials: [
    {
      name: "Hector Marquez",
      treatment: "Cirugía de vesícula",
      comment:
        "El doctor Korel te da mucha confianza, te tranquiliza y su cirugía de mínima invasión hace muy fácil tu recuperación lo recomiendo 100 %, gracias te estoy muy agradecido",
      rating: 5,
      photoPosition: "left",
    },
    {
      name: "Ricardo Gutierrez",
      treatment: "Reparación de hernia",
      comment:
        "Muy buen doctor. De un problema me libro de cirujia y otra cirujia que no se pudo evitar, tuvo resultados excelentes.",
      rating: 5,
      photoPosition: "center",
    },
    {
      name: "Claudia Méndez",
      treatment: "Consulta de valoración",
      comment:
        "Me sentí escuchada y en confianza. Recibí un diagnóstico preciso y opciones explicadas sin prisas.",
      rating: 5,
      photoPosition: "right",
    },
  ],
  faqs: [
    {
      question: "¿Acepta seguros de gastos médicos?",
      answer:
        "Sí. Trabajamos con las principales aseguradoras. Durante tu valoración revisaremos la documentación y el proceso aplicable a tu póliza",
    },
    {
      question: "¿Cuánto dura la recuperación?",
      answer:
        "Depende del procedimiento y de cada paciente. Muchas cirugías laparoscópicas permiten retomar actividades ligeras en pocos días; recibirás indicaciones personalizadas.",
    },
    {
      question: "¿Cómo agendo una consulta?",
      answer:
        "Puedes escribirnos por WhatsApp, llamar al consultorio o completar el formulario de esta página. Confirmaremos contigo el horario disponible.",
    },
    {
      question: "¿Dónde se encuentra el consultorio?",
      answer:
        "Hospital Angeles Andares, Consultorio 1825B, Av. Patria 1355-Piso 18, Puerta de Hierro, 45116 Zapopan, Jal.",
    },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps?q=Hospital%20Angeles%20Andares%2C%20Consultorio%201825B%2C%20Av.%20Patria%201355%2C%20Piso%2018%2C%20Puerta%20de%20Hierro%2C%2045116%20Zapopan%2C%20Jal.&output=embed",
  siteUrl: "https://drkorelhernandez.com/",
};

export const whatsappUrl = (message = "Hola, vi su página web y me gustaría agendar una consulta.") =>
  `https://wa.me/${doctor.whatsapp}?text=${encodeURIComponent(message)}`;
