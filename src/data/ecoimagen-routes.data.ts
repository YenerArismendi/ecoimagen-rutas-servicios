import type {
  BranchThemeId,
  BranchThemePalette,
  FlowCatalogContract,
} from '../contracts/flowchart.contract';

export const BRANCH_THEME_PALETTES: Record<BranchThemeId, BranchThemePalette> = {
  root: {
    id: 'root',
    label: 'Usuario / Ingreso',
    accent: '#0a3362',
    accentSoft: 'rgba(10, 51, 98, 0.10)',
    border: 'rgba(10, 51, 98, 0.28)',
    badgeBg: 'rgba(10, 51, 98, 0.12)',
    badgeText: '#0a3362',
    glow: 'rgba(11, 92, 171, 0.28)',
    edgeActive: '#0b5cab',
    edgeIdle: 'rgba(107, 159, 214, 0.48)',
    gradientFrom: '#0a3362',
    gradientTo: '#0b5cab',
  },
  access: {
    id: 'access',
    label: 'Vías de acceso',
    accent: '#0b5cab',
    accentSoft: 'rgba(11, 92, 171, 0.10)',
    border: 'rgba(11, 92, 171, 0.28)',
    badgeBg: 'rgba(223, 236, 250, 0.92)',
    badgeText: '#0a3362',
    glow: 'rgba(0, 102, 255, 0.22)',
    edgeActive: '#0b5cab',
    edgeIdle: 'rgba(107, 159, 214, 0.44)',
    gradientFrom: '#0b5cab',
    gradientTo: '#0066ff',
  },
  consult: {
    id: 'consult',
    label: 'Tipos de consulta',
    accent: '#0284c7',
    accentSoft: 'rgba(2, 132, 199, 0.10)',
    border: 'rgba(2, 132, 199, 0.26)',
    badgeBg: 'rgba(224, 242, 254, 0.92)',
    badgeText: '#075985',
    glow: 'rgba(14, 165, 233, 0.22)',
    edgeActive: '#0284c7',
    edgeIdle: 'rgba(107, 159, 214, 0.44)',
    gradientFrom: '#0284c7',
    gradientTo: '#38bdf8',
  },
  priority: {
    id: 'priority',
    label: 'Grupos prioritarios',
    accent: '#955000',
    accentSoft: 'rgba(149, 80, 0, 0.10)',
    border: 'rgba(149, 80, 0, 0.28)',
    badgeBg: 'rgba(251, 241, 226, 0.95)',
    badgeText: '#955000',
    glow: 'rgba(217, 119, 6, 0.22)',
    edgeActive: '#b45309',
    edgeIdle: 'rgba(148, 163, 184, 0.44)',
    gradientFrom: '#955000',
    gradientTo: '#d97706',
  },
  routes: {
    id: 'routes',
    label: 'Rutas de atención',
    accent: '#00736b',
    accentSoft: 'rgba(0, 115, 107, 0.10)',
    border: 'rgba(0, 115, 107, 0.28)',
    badgeBg: 'rgba(229, 244, 236, 0.94)',
    badgeText: '#00736b',
    glow: 'rgba(13, 148, 136, 0.24)',
    edgeActive: '#00736b',
    edgeIdle: 'rgba(107, 159, 214, 0.44)',
    gradientFrom: '#00736b',
    gradientTo: '#0d9488',
  },
  cancer: {
    id: 'cancer',
    label: 'Rutas de cáncer',
    accent: '#b0251c',
    accentSoft: 'rgba(176, 37, 28, 0.10)',
    border: 'rgba(176, 37, 28, 0.26)',
    badgeBg: 'rgba(252, 235, 233, 0.94)',
    badgeText: '#b0251c',
    glow: 'rgba(220, 38, 38, 0.20)',
    edgeActive: '#b0251c',
    edgeIdle: 'rgba(148, 163, 184, 0.44)',
    gradientFrom: '#b0251c',
    gradientTo: '#e11d48',
  },
  studies: {
    id: 'studies',
    label: 'Estudios diagnósticos',
    accent: '#6d3b9e',
    accentSoft: 'rgba(109, 59, 158, 0.10)',
    border: 'rgba(109, 59, 158, 0.26)',
    badgeBg: 'rgba(237, 233, 254, 0.94)',
    badgeText: '#5b21b6',
    glow: 'rgba(109, 59, 158, 0.22)',
    edgeActive: '#6d3b9e',
    edgeIdle: 'rgba(148, 163, 184, 0.44)',
    gradientFrom: '#6d3b9e',
    gradientTo: '#7c3aed',
  },
};

export const ECOIMAGEN_FLOW_CATALOG: FlowCatalogContract = {
  organizationName: 'ECOIMAGEN SALUD',
  organizationSubtitle: 'RADIOLOGÍA DIAGNÓSTICA TERAPÉUTICA E INTERVENCIONISTA',
  organizationTagline: 'Flujograma interactivo de atención · Cúcuta',
  emergencyBannerTitle: 'Remisión a urgencias desde cualquier punto del flujograma',
  emergencyBannerDetail: 'Traslado con Emermóvil y seguimiento telefónico a las 48 horas',
  rootId: 'user',
  sedes: [
  {
    "code": "C",
    "name": "Caobos",
    "shortName": "Caobos",
    "location": "Barrio Los Caobos, sede principal",
    "color": "#0b5cab",
    "softBg": "rgba(11, 92, 171, 0.10)",
    "services": [
      "Consulta prioritaria particular",
      "Mamografía",
      "Rayos X",
      "Rayos X especializados",
      "Ecografía",
      "Tomografía",
      "Resonancia",
      "Densitometría ósea",
      "Ecocardiograma transtorácico",
      "Electrocardiograma",
      "Holter de 24 horas",
      "Endoscopia",
      "Colonoscopia",
      "Medicina de dolor y cuidado paliativo",
      "Ecocardiograma transesofágico",
      "Ecocardiograma de estrés",
      "Prueba de esfuerzo",
      "Monitoreo ambulatorio de presión arterial",
      "Mesa basculante",
      "Colposcopia",
      "Mastología",
      "Reporte de patología",
      "Canalización con líquidos",
      "Observación",
      "Procedimientos de intervención",
      "Cardiología",
      "Cirugía pediátrica",
      "Cirugía vascular",
      "Dermatología",
      "Endocrinología",
      "Gastroenterología",
      "Ginecología y obstetricia",
      "Medicina alternativa",
      "Medicina del deporte",
      "Medicina familiar",
      "Medicina interna",
      "Nefrología",
      "Neurocirugía",
      "Neurología",
      "Ortopedia",
      "Pediatría",
      "Psiquiatría",
      "Radiología",
      "Urología",
      "Tamizaje de cuello uterino",
      "Exámenes de laboratorio"
    ]
  },
  {
    "code": "A",
    "name": "Comuneros",
    "shortName": "Comuneros",
    "location": "Barrio Los Comuneros",
    "color": "#00736b",
    "softBg": "rgba(0, 115, 107, 0.10)",
    "services": [
      "Medicina general",
      "Mamografía",
      "Rayos X",
      "Ecografía",
      "Electrocardiograma",
      "Holter de 24 horas",
      "Tamizaje de cuello uterino",
      "Exámenes de laboratorio"
    ]
  },
  {
    "code": "U",
    "name": "Hemodinamia",
    "shortName": "Hemodinamia",
    "location": "En Perfect Clinic",
    "color": "#6d3b9e",
    "softBg": "rgba(109, 59, 158, 0.10)",
    "note": "Falta confirmar los códigos de arteriografía de esta sede.",
    "services": [
      "Angioplastia coronaria de uno o dos vasos",
      "Reemplazo percutáneo de válvula aórtica",
      "Estudio electrofisiológico cardíaco",
      "Ablación cardíaca focal percutánea",
      "Implante de marcapasos",
      "Hemodinamia: arteriografía coronaria",
      "Hemodinamia: arteriografía coronaria con cateterismo izquierdo"
    ]
  },
  {
    "code": "P",
    "name": "Popular",
    "shortName": "Popular",
    "location": "Barrio Popular",
    "color": "#955000",
    "softBg": "rgba(149, 80, 0, 0.10)",
    "note": "Protocolo de primera respuesta: si el usuario requiere urgencias, se remite con Emermóvil, empresa de ambulancias aliada, según la gravedad y el tipo de atención. Luego se hace seguimiento telefónico a las 48 horas.",
    "services": [
      "Medicina general",
      "Enfermería",
      "Odontología",
      "Nutrición",
      "Psicología",
      "Neuropsicología",
      "Trabajo social",
      "Fisioterapia",
      "Fonoaudiología",
      "Terapia ocupacional",
      "Vacunación",
      "Medicina interna",
      "Medicina familiar",
      "Psiquiatría",
      "Pediatría",
      "Ginecología y obstetricia",
      "Rayos X",
      "Electrocardiograma",
      "Tamizaje de cuello uterino",
      "Exámenes de laboratorio"
    ]
  }
],
  nodes: [
  {
    "id": "user",
    "parentId": null,
    "level": 0,
    "theme": "root",
    "icon": "user",
    "code": "INICIO",
    "badge": "Punto de entrada",
    "title": "Usuario",
    "subtitle": "Ingreso a Ecoimagen Salud SAS · 3 vías de acceso",
    "summary": "Flujograma oficial de atención de Ecoimagen Salud SAS (Cúcuta). El usuario puede ingresar por Atención médica directa, Demanda inducida o Derivación por EPS.",
    "leadsToHint": "3 vías principales de ingreso",
    "availableSedes": [
      "C",
      "A",
      "U",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Vías de acceso del usuario",
        "description": "Selecciona cualquiera de las tres rutas de ingreso en el diagrama para desplegar sus opciones de atención, grupos prioritarios, rutas integrales y estudios diagnósticos.",
        "links": [
          {
            "targetNodeId": "am",
            "label": "Atención médica",
            "subtitle": "4 tipos de consulta directa"
          },
          {
            "targetNodeId": "di",
            "label": "Demanda inducida",
            "subtitle": "Captación activa a rutas de atención"
          },
          {
            "targetNodeId": "eps",
            "label": "Derivación por EPS",
            "subtitle": "Rutas o remisión directa a estudios"
          }
        ]
      },
      {
        "kind": "urgentOutcome",
        "title": "Remisión a urgencias desde cualquier punto del flujograma",
        "paragraphs": [
          "Si en cualquier momento de la atención el usuario presenta sospecha de emergencia o criterios de urgencia, se activa el traslado inmediato con Emermóvil, empresa de ambulancias aliada."
        ],
        "services": [
          {
            "name": "Ambulancia básica",
            "sedes": [],
            "cups": "601T02",
            "externalKind": "eme",
            "note": "remisión sin emergencia"
          },
          {
            "name": "Ambulancia medicalizada",
            "sedes": [],
            "cups": "602T02",
            "externalKind": "eme",
            "note": "si hay emergencia"
          }
        ],
        "followUp48h": "Seguimiento telefónico a las 48 horas de la remisión."
      }
    ]
  },
  {
    "id": "am",
    "parentId": "user",
    "level": 1,
    "theme": "access",
    "icon": "stethoscope",
    "code": "ACC-01",
    "badge": "Acceso directo",
    "title": "Atención médica",
    "subtitle": "Consulta directa · 4 tipos de consulta",
    "summary": "El usuario consulta directamente. Se deriva a cuatro tipos de consulta: prioritaria particular, medicina especializada, prioritaria de primer nivel y medicina general.",
    "leadsToHint": "Lleva a los 4 tipos de consulta",
    "availableSedes": [
      "C",
      "A",
      "U",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Consulta directa del usuario",
        "description": "El usuario consulta directamente. Se deriva a cuatro tipos de consulta según su necesidad clínica y tipo de afiliación.",
        "links": [
          {
            "targetNodeId": "pp",
            "label": "Consulta prioritaria particular",
            "subtitle": "Sede Caobos · 5 grupos prioritarios"
          },
          {
            "targetNodeId": "es",
            "label": "Medicina especializada",
            "subtitle": "21 especialidades"
          },
          {
            "targetNodeId": "cp",
            "label": "Consulta prioritaria",
            "subtitle": "Primer nivel de atención"
          },
          {
            "targetNodeId": "mg",
            "label": "Consulta de medicina general",
            "subtitle": "Primer nivel · deriva a rutas"
          }
        ]
      }
    ]
  },
  {
    "id": "di",
    "parentId": "user",
    "level": 1,
    "theme": "access",
    "icon": "sparkles",
    "code": "ACC-02",
    "badge": "Captación activa",
    "title": "Demanda inducida",
    "subtitle": "Vinculación proactiva a rutas de atención",
    "summary": "Ecoimagen Salud capta usuarios para vincularlos a rutas determinadas, como la de cáncer de mama y las rutas integrales de atención.",
    "leadsToHint": "Lleva a Rutas de atención",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Captación proactiva por Ecoimagen Salud",
        "description": "Ecoimagen Salud capta usuarios para vincularlos a rutas determinadas, como la de cáncer de mama, promoción y mantenimiento, riesgo cardiovascular y ruta materno perinatal.",
        "links": [
          {
            "targetNodeId": "fr",
            "label": "Ir a Rutas de atención",
            "subtitle": "4 rutas integrales"
          },
          {
            "targetNodeId": "ca",
            "label": "Rutas de cáncer",
            "subtitle": "Mama, cuello uterino, próstata y colon"
          }
        ]
      }
    ]
  },
  {
    "id": "eps",
    "parentId": "user",
    "level": 1,
    "theme": "access",
    "icon": "building",
    "code": "ACC-03",
    "badge": "Red EPS",
    "title": "Derivación por EPS",
    "subtitle": "Rutas de atención o remisión directa a estudios",
    "summary": "La EPS o el contratista deriva al usuario a cualquiera de las rutas, o lo remite directamente a estudios imagenológicos y complementarios.",
    "leadsToHint": "Lleva a Rutas y Estudios",
    "availableSedes": [
      "C",
      "A",
      "U",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Derivación desde EPS o contratista",
        "description": "La EPS o el contratista deriva al usuario a cualquiera de las rutas de atención, o lo remite directamente a estudios imagenológicos y complementarios.",
        "links": [
          {
            "targetNodeId": "fe",
            "label": "Estudios imagenológicos y complementarios",
            "subtitle": "14 grupos de estudios"
          },
          {
            "targetNodeId": "fr",
            "label": "Rutas de atención",
            "subtitle": "Promoción, RCV, Cáncer y Materno Perinatal"
          }
        ]
      }
    ]
  },
  {
    "id": "pp",
    "parentId": "am",
    "level": 2,
    "theme": "consult",
    "icon": "siren",
    "code": "CON-01",
    "badge": "Sede Caobos",
    "title": "Consulta prioritaria particular",
    "subtitle": "Sede Caobos · 5 grupos prioritarios",
    "summary": "Atención enfocada en cinco grupos clínicos prioritarios (urológico, respiratorio, gastrointestinal, cardiológico y neurológico), cada uno con exámenes y conducta definidos.",
    "leadsToHint": "5 grupos de atención prioritaria",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Atención por grupos prioritarios (Sede Caobos)",
        "description": "Atención enfocada en cinco grupos, cada uno con exámenes de laboratorio, imágenes, criterios de manejo y decisión clínica definidos.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Consulta prioritaria particular",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ],
        "links": [
          {
            "targetNodeId": "uro",
            "label": "Urológico",
            "subtitle": "8 exámenes definidos"
          },
          {
            "targetNodeId": "res",
            "label": "Respiratorio",
            "subtitle": "5 exámenes definidos"
          },
          {
            "targetNodeId": "gas",
            "label": "Gastrointestinal",
            "subtitle": "8 exámenes definidos"
          },
          {
            "targetNodeId": "car",
            "label": "Cardiológico",
            "subtitle": "6 exámenes definidos"
          },
          {
            "targetNodeId": "neu",
            "label": "Neurológico",
            "subtitle": "3 exámenes definidos"
          }
        ]
      }
    ]
  },
  {
    "id": "es",
    "parentId": "am",
    "level": 2,
    "theme": "consult",
    "icon": "stethoscope",
    "code": "CON-02",
    "badge": "21 especialidades",
    "title": "Medicina especializada",
    "subtitle": "21 especialidades · deriva a cualquier servicio",
    "summary": "Portafolio de 21 especialidades médicas con capacidad de derivar a otra especialidad, laboratorio clínico, imágenes diagnósticas, hemodinamia o rutas de atención.",
    "leadsToHint": "Deriva a cualquier servicio",
    "availableSedes": [
      "C",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Especialidades disponibles (21)",
        "description": "Atención médica especializada con derivación directa a cualquier otro servicio o estudio según criterio clínico.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Cardiología",
                "sedes": [
                  "C"
                ],
                "cups": "890228"
              },
              {
                "name": "Cirugía pediátrica",
                "sedes": [
                  "C"
                ],
                "cups": "890238"
              },
              {
                "name": "Cirugía vascular",
                "sedes": [
                  "C"
                ],
                "cups": "890240"
              },
              {
                "name": "Dermatología",
                "sedes": [
                  "C"
                ],
                "cups": "890242"
              },
              {
                "name": "Endocrinología",
                "sedes": [
                  "C"
                ],
                "cups": "890244"
              },
              {
                "name": "Gastroenterología",
                "sedes": [
                  "C"
                ],
                "cups": "890246"
              },
              {
                "name": "Ginecología y obstetricia",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890250"
              },
              {
                "name": "Mastología",
                "sedes": [
                  "C"
                ],
                "cups": "890255"
              },
              {
                "name": "Medicina alternativa",
                "sedes": [
                  "C"
                ],
                "cups": "por validar"
              },
              {
                "name": "Medicina de dolor y cuidado paliativo",
                "sedes": [
                  "C"
                ],
                "cups": "890243"
              },
              {
                "name": "Medicina del deporte",
                "sedes": [
                  "C"
                ],
                "cups": "890261"
              },
              {
                "name": "Medicina familiar",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890263"
              },
              {
                "name": "Medicina interna",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890266"
              },
              {
                "name": "Nefrología",
                "sedes": [
                  "C"
                ],
                "cups": "890268"
              },
              {
                "name": "Neurocirugía",
                "sedes": [
                  "C"
                ],
                "cups": "890273"
              },
              {
                "name": "Neurología",
                "sedes": [
                  "C"
                ],
                "cups": "890274"
              },
              {
                "name": "Ortopedia",
                "sedes": [
                  "C"
                ],
                "cups": "890280"
              },
              {
                "name": "Pediatría",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890283"
              },
              {
                "name": "Psiquiatría",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890284"
              },
              {
                "name": "Radiología",
                "sedes": [
                  "C"
                ],
                "cups": "890286"
              },
              {
                "name": "Urología",
                "sedes": [
                  "C"
                ],
                "cups": "890294"
              }
            ]
          }
        ]
      },
      {
        "kind": "links",
        "title": "Según lo que derive el especialista: otra especialidad o cualquier servicio",
        "items": [
          {
            "targetNodeId": "elbc",
            "label": "Laboratorio clínico",
            "subtitle": "Exámenes de laboratorio"
          },
          {
            "targetNodeId": "fe",
            "label": "Imágenes y estudios complementarios",
            "subtitle": "14 categorías diagnósticas"
          },
          {
            "targetNodeId": "ehmd",
            "label": "Hemodinamia",
            "subtitle": "En Perfect Clinic"
          },
          {
            "targetNodeId": "fr",
            "label": "Rutas de atención",
            "subtitle": "RIAS, RCV, Cáncer y Materno Perinatal"
          }
        ]
      }
    ]
  },
  {
    "id": "cp",
    "parentId": "am",
    "level": 2,
    "theme": "consult",
    "icon": "activity",
    "code": "CON-03",
    "badge": "Primer nivel",
    "title": "Consulta prioritaria",
    "subtitle": "Primer nivel · valoración, I nivel y derivación",
    "summary": "Consulta prioritaria de primer nivel con descarte de emergencia inmediata, valoración por medicina general, imágenes y laboratorio de I nivel, y derivación a rutas de atención.",
    "leadsToHint": "Lleva a Rutas de atención",
    "availableSedes": [
      "A",
      "P",
      "C"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Definir la patología de acceso médico",
        "serviceGroups": [
          {
            "title": "Imágenes de I nivel",
            "items": [
              {
                "name": "Rayos X",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              },
              {
                "name": "Ecografía",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "según estudio"
              }
            ]
          },
          {
            "title": "Laboratorio clínico de I nivel",
            "items": [
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "Derivación según hallazgos",
        "helperNote": "Selecciona la ruta correspondiente al hallazgo clínico del paciente.",
        "outcomes": [
          {
            "id": "cp-pm",
            "label": "Promoción y mantenimiento",
            "tone": "ok",
            "title": "Promoción y mantenimiento de la salud",
            "description": "Continuar con intervenciones del curso de vida según Resolución 3280."
          },
          {
            "id": "cp-rcv",
            "label": "Riesgo cardiovascular",
            "tone": "warning",
            "title": "Programa de riesgo cardiovascular",
            "description": "Ingreso, paraclínicos y semaforización de riesgo crónico."
          }
        ]
      },
      {
        "kind": "links",
        "title": "Ir directamente a la ruta",
        "items": [
          {
            "targetNodeId": "pm",
            "label": "Promoción y mantenimiento de la salud",
            "subtitle": "Seis cursos de vida, Res. 3280"
          },
          {
            "targetNodeId": "rcv",
            "label": "Riesgo cardiovascular",
            "subtitle": "Ingreso, semaforización y seguimiento"
          },
          {
            "targetNodeId": "mp",
            "label": "Ruta materno perinatal",
            "subtitle": "Preconcepcional hasta posparto"
          }
        ]
      }
    ]
  },
  {
    "id": "mg",
    "parentId": "am",
    "level": 2,
    "theme": "consult",
    "icon": "clipboard-list",
    "code": "CON-04",
    "badge": "Primer nivel",
    "title": "Consulta de medicina general",
    "subtitle": "Primer nivel · valoración y derivación a rutas",
    "summary": "Tras la valoración por medicina general en primer nivel de atención, el usuario se dirige a la ruta de atención que corresponda.",
    "leadsToHint": "Lleva a Rutas de atención",
    "availableSedes": [
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Consulta de medicina general (Primer nivel)",
        "description": "Tras la valoración clínica integral por medicina general, el usuario se dirige a la ruta de atención que corresponda según su curso de vida o riesgo identificado.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "links",
        "title": "Rutas de atención disponibles tras valoración",
        "items": [
          {
            "targetNodeId": "pm",
            "label": "Promoción y mantenimiento de la salud",
            "subtitle": "Seis cursos de vida"
          },
          {
            "targetNodeId": "rcv",
            "label": "Programa de riesgo cardiovascular",
            "subtitle": "Semaforización y seguimiento"
          },
          {
            "targetNodeId": "ca",
            "label": "Rutas de cáncer",
            "subtitle": "Tamizaje y confirmación diagnóstica"
          },
          {
            "targetNodeId": "mp",
            "label": "Ruta materno perinatal",
            "subtitle": "Control prenatal y posparto"
          }
        ]
      }
    ]
  },
  {
    "id": "uro",
    "parentId": "pp",
    "level": 3,
    "theme": "priority",
    "icon": "droplets",
    "code": "GRP-01",
    "badge": "Grupo prioritario",
    "title": "Urológico",
    "subtitle": "8 exámenes · conducta y decisión clínica",
    "summary": "Protocolo de atención prioritaria particular en grupo Urológico: descarte de emergencia, valoración inicial, 8 exámenes definidos, decisión de egreso o remisión y servicios adicionales.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Exámenes",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Hemograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902210"
              },
              {
                "name": "Creatinina",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903895"
              },
              {
                "name": "BUN",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903856"
              },
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              },
              {
                "name": "Gram de orina",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "901107"
              },
              {
                "name": "PCR",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906913 o 906914"
              },
              {
                "name": "Urocultivo",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "901236 o 901235",
                "note": "solo si el Gram es positivo"
              }
            ]
          },
          {
            "title": "Imágenes",
            "items": [
              {
                "name": "Ecografía renal y de vías urinarias",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881332"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Manejo y observación",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Canalización con líquidos",
                "sedes": [
                  "C"
                ],
                "cups": "389301, 991801"
              },
              {
                "name": "Observación",
                "sedes": [
                  "C"
                ],
                "cups": "por validar",
                "note": "máximo 6 horas"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "¿El usuario mejora en máximo 6 horas?",
        "helperNote": "Haz clic en una opción para destacar la conducta clínica durante la presentación.",
        "outcomes": [
          {
            "id": "uro-ok",
            "label": "Sí: egreso a casa",
            "tone": "ok",
            "title": "Sí: egreso a casa",
            "description": "Fórmula ambulatoria y contacto de seguimiento a las 48 horas."
          },
          {
            "id": "uro-ur",
            "label": "No: remisión a urgencias",
            "tone": "urgent",
            "title": "No: remisión a urgencias",
            "description": "No mejora o presenta condiciones de urgencia.",
            "extraNote": "Seguimiento telefónico a las 48 horas de la remisión."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Servicios adicionales",
        "variant": "extra",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Valoración por urología",
                "sedes": [
                  "C"
                ],
                "cups": "890294"
              },
              {
                "name": "Traslado en ambulancia básica",
                "sedes": [],
                "cups": "601T02",
                "externalKind": "eme",
                "note": "remisión sin emergencia"
              },
              {
                "name": "Traslado en ambulancia medicalizada",
                "sedes": [],
                "cups": "602T02",
                "externalKind": "eme",
                "note": "si hay emergencia"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "res",
    "parentId": "pp",
    "level": 3,
    "theme": "priority",
    "icon": "lungs",
    "code": "GRP-02",
    "badge": "Grupo prioritario",
    "title": "Respiratorio",
    "subtitle": "5 exámenes · conducta y decisión clínica",
    "summary": "Protocolo de atención prioritaria particular en grupo Respiratorio: descarte de emergencia, valoración inicial, 5 exámenes definidos, decisión de egreso o remisión y servicios adicionales.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Exámenes",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Hemograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902210"
              },
              {
                "name": "PCR",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906913 o 906914"
              },
              {
                "name": "BUN",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903856"
              },
              {
                "name": "Dímero D",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902104"
              }
            ]
          },
          {
            "title": "Imágenes",
            "items": [
              {
                "name": "Radiografía de tórax",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871121",
                "note": "lectura priorizada"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Ante sospecha de neumonía: escala CURB-65",
        "description": "El puntaje determina el manejo ambulatorio o la remisión a urgencias."
      },
      {
        "kind": "decision",
        "question": "¿Manejo ambulatorio y mejoría?",
        "helperNote": "Haz clic en una opción para destacar la conducta clínica durante la presentación.",
        "outcomes": [
          {
            "id": "res-ok",
            "label": "Sí: egreso a casa",
            "tone": "ok",
            "title": "Sí: egreso a casa",
            "description": "Fórmula ambulatoria y contacto de seguimiento a las 48 horas."
          },
          {
            "id": "res-ur",
            "label": "No: remisión a urgencias",
            "tone": "urgent",
            "title": "No: remisión a urgencias",
            "description": "Según CURB-65 o condición clínica.",
            "extraNote": "Seguimiento telefónico a las 48 horas de la remisión."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Servicios adicionales",
        "variant": "extra",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "TAC de tórax de alta resolución",
                "sedes": [
                  "C"
                ],
                "cups": "879304",
                "note": "si la radiografía muestra hallazgos anormales"
              },
              {
                "name": "AngioTAC",
                "sedes": [
                  "C"
                ],
                "cups": "879901",
                "note": "si se sospecha tromboembolismo pulmonar"
              },
              {
                "name": "Valoración por medicina interna",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890266"
              },
              {
                "name": "Traslado en ambulancia básica",
                "sedes": [],
                "cups": "601T02",
                "externalKind": "eme",
                "note": "remisión sin emergencia"
              },
              {
                "name": "Traslado en ambulancia medicalizada",
                "sedes": [],
                "cups": "602T02",
                "externalKind": "eme",
                "note": "si hay emergencia"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "gas",
    "parentId": "pp",
    "level": 3,
    "theme": "priority",
    "icon": "activity",
    "code": "GRP-03",
    "badge": "Grupo prioritario",
    "title": "Gastrointestinal",
    "subtitle": "8 exámenes · conducta y decisión clínica",
    "summary": "Protocolo de atención prioritaria particular en grupo Gastrointestinal: descarte de emergencia, valoración inicial, 8 exámenes definidos, decisión de egreso o remisión y servicios adicionales.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Exámenes",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Coproscópico",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907004"
              },
              {
                "name": "Hemograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902210"
              },
              {
                "name": "PCR",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906913 o 906914"
              },
              {
                "name": "Transaminasas",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903867, 903866"
              },
              {
                "name": "Fosfatasa alcalina",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903833"
              },
              {
                "name": "Bilirrubinas",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903809"
              },
              {
                "name": "Tiempos de coagulación",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902045, 902049"
              }
            ]
          },
          {
            "title": "Imágenes",
            "items": [
              {
                "name": "Ecografía de abdomen total",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881302"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "¿El usuario mejora, sin sospecha quirúrgica?",
        "helperNote": "Haz clic en una opción para destacar la conducta clínica durante la presentación.",
        "outcomes": [
          {
            "id": "gas-ok",
            "label": "Sí: egreso a casa",
            "tone": "ok",
            "title": "Sí: egreso a casa",
            "description": "Fórmula ambulatoria y contacto de seguimiento a las 48 horas."
          },
          {
            "id": "gas-ur",
            "label": "No: remisión a urgencias",
            "tone": "urgent",
            "title": "No: remisión a urgencias",
            "description": "Si se requiere o ante sospecha de patología quirúrgica abdominal.",
            "extraNote": "Seguimiento telefónico a las 48 horas de la remisión."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Servicios adicionales",
        "variant": "extra",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Esofagogastroduodenoscopia",
                "sedes": [
                  "C"
                ],
                "cups": "441302"
              },
              {
                "name": "Colonoscopia",
                "sedes": [
                  "C"
                ],
                "cups": "452305"
              },
              {
                "name": "TAC de abdomen contrastado",
                "sedes": [
                  "C"
                ],
                "cups": "879420"
              },
              {
                "name": "Valoración por gastroenterología",
                "sedes": [
                  "C"
                ],
                "cups": "890246"
              },
              {
                "name": "Traslado en ambulancia básica",
                "sedes": [],
                "cups": "601T02",
                "externalKind": "eme",
                "note": "remisión sin emergencia"
              },
              {
                "name": "Traslado en ambulancia medicalizada",
                "sedes": [],
                "cups": "602T02",
                "externalKind": "eme",
                "note": "si hay emergencia"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "car",
    "parentId": "pp",
    "level": 3,
    "theme": "priority",
    "icon": "heart-pulse",
    "code": "GRP-04",
    "badge": "Grupo prioritario",
    "title": "Cardiológico",
    "subtitle": "6 exámenes · conducta y decisión clínica",
    "summary": "Protocolo de atención prioritaria particular en grupo Cardiológico: descarte de emergencia, valoración inicial, 6 exámenes definidos, decisión de egreso o remisión y servicios adicionales.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Exámenes",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Troponina",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903437 o 903439"
              },
              {
                "name": "Dímero D",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902104"
              },
              {
                "name": "Hemograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902210"
              },
              {
                "name": "PCR",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906913 o 906914"
              }
            ]
          },
          {
            "title": "Imágenes y trazados",
            "items": [
              {
                "name": "Electrocardiograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "895101",
                "note": "lectura priorizada por cardiología"
              },
              {
                "name": "Radiografía de tórax",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871121"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "¿El usuario mejora?",
        "helperNote": "Haz clic en una opción para destacar la conducta clínica durante la presentación.",
        "outcomes": [
          {
            "id": "car-ok",
            "label": "Sí: egreso a casa",
            "tone": "ok",
            "title": "Sí: egreso a casa",
            "description": "Fórmula ambulatoria y contacto de seguimiento a las 48 horas."
          },
          {
            "id": "car-ur",
            "label": "No: remisión a urgencias",
            "tone": "urgent",
            "title": "No: remisión a urgencias",
            "description": "En caso de requerirlo.",
            "extraNote": "Seguimiento telefónico a las 48 horas de la remisión."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Servicios adicionales",
        "variant": "extra",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Ecocardiograma transtorácico",
                "sedes": [
                  "C"
                ],
                "cups": "881202"
              },
              {
                "name": "Holter de 24 horas",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "895001"
              },
              {
                "name": "Monitoreo ambulatorio de presión arterial",
                "sedes": [
                  "C"
                ],
                "cups": "895004"
              },
              {
                "name": "Valoración por cardiología",
                "sedes": [
                  "C"
                ],
                "cups": "890228"
              },
              {
                "name": "Traslado en ambulancia medicalizada",
                "sedes": [],
                "cups": "602T02",
                "externalKind": "eme"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "neu",
    "parentId": "pp",
    "level": 3,
    "theme": "priority",
    "icon": "brain",
    "code": "GRP-05",
    "badge": "Grupo prioritario",
    "title": "Neurológico",
    "subtitle": "3 exámenes · conducta y decisión clínica",
    "summary": "Protocolo de atención prioritaria particular en grupo Neurológico: descarte de emergencia, valoración inicial, 3 exámenes definidos, decisión de egreso o remisión y servicios adicionales.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "emergency",
        "title": "Sospecha de emergencia: remisión inmediata a urgencias",
        "description": "Por ejemplo, infarto o ataque cerebrovascular. Se remite de inmediato en ambulancia medicalizada de Emermóvil, sin esperar exámenes. Seguimiento telefónico a las 48 horas de la remisión."
      },
      {
        "kind": "notice",
        "text": "Sin sospecha de emergencia, continúa:"
      },
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Valoración inicial",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "C"
                ],
                "cups": "890201"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Exámenes",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Hemograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902210"
              },
              {
                "name": "PCR",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906913 o 906914"
              }
            ]
          },
          {
            "title": "Imágenes",
            "items": [
              {
                "name": "TAC de cráneo",
                "sedes": [
                  "C"
                ],
                "cups": "879111"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "¿El usuario mejora?",
        "helperNote": "Haz clic en una opción para destacar la conducta clínica durante la presentación.",
        "outcomes": [
          {
            "id": "neu-ok",
            "label": "Sí: egreso a casa",
            "tone": "ok",
            "title": "Sí: egreso a casa",
            "description": "Fórmula ambulatoria y contacto de seguimiento a las 48 horas."
          },
          {
            "id": "neu-ur",
            "label": "No: remisión a urgencias",
            "tone": "urgent",
            "title": "No: remisión a urgencias",
            "description": "En caso de requerirlo.",
            "extraNote": "Seguimiento telefónico a las 48 horas de la remisión."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Servicios adicionales",
        "variant": "extra",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Resonancia de cerebro simple o contrastada",
                "sedes": [
                  "C"
                ],
                "cups": "883101"
              },
              {
                "name": "Valoración por neurología",
                "sedes": [
                  "C"
                ],
                "cups": "890274"
              },
              {
                "name": "Valoración por neurocirugía",
                "sedes": [
                  "C"
                ],
                "cups": "890273"
              },
              {
                "name": "Traslado en ambulancia medicalizada",
                "sedes": [],
                "cups": "602T02",
                "externalKind": "eme"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "fr",
    "parentId": "di",
    "level": 2,
    "theme": "routes",
    "icon": "route",
    "code": "RUT-00",
    "badge": "4 Rutas Integrales",
    "title": "Rutas de atención",
    "subtitle": "Promoción y Mantenimiento, RCV, Cáncer y Materno Perinatal",
    "summary": "Bloque central de rutas integrales a las que ingresa el usuario por Demanda inducida, Derivación por EPS, Consulta prioritaria o Medicina general.",
    "leadsToHint": "Desplegar las 4 rutas",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Rutas integrales de atención en Ecoimagen Salud",
        "description": "Según la valoración inicial y los resultados obtenidos, el usuario ingresa o es derivado entre las cuatro rutas principales.",
        "links": [
          {
            "targetNodeId": "pm",
            "label": "Promoción y mantenimiento de la salud",
            "subtitle": "Seis cursos de vida, Resolución 3280"
          },
          {
            "targetNodeId": "rcv",
            "label": "Programa de riesgo cardiovascular",
            "subtitle": "Ingreso, semaforización y seguimiento"
          },
          {
            "targetNodeId": "ca",
            "label": "Rutas de cáncer",
            "subtitle": "Mama, cuello uterino, próstata y colon"
          },
          {
            "targetNodeId": "mp",
            "label": "Ruta materno perinatal",
            "subtitle": "Desde preconcepcional hasta posparto"
          }
        ]
      }
    ]
  },
  {
    "id": "pm",
    "parentId": "fr",
    "level": 3,
    "theme": "routes",
    "icon": "users",
    "code": "RUT-01",
    "badge": "Resolución 3280",
    "title": "Promoción y mantenimiento de la salud",
    "subtitle": "Seis cursos de vida · valoración, tamizaje y protección",
    "summary": "Atenciones por curso de vida según la Resolución 3280 de 2018: Primera infancia, Infancia, Adolescencia, Juventud, Adultez y Vejez.",
    "availableSedes": [
      "A",
      "P",
      "C"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "lifeCourses",
        "intro": "Atenciones según la Resolución 3280 de 2018. Selecciona el curso de vida para explorar los perfiles, tamizajes y atenciones de protección.",
        "stages": [
          {
            "id": "vida-0",
            "name": "Primera infancia",
            "ageRange": "0 a 5 años",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Pediatría",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890283"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  },
                  {
                    "name": "Enfermería",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890205"
                  }
                ]
              },
              {
                "title": "Detección y protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Tamizaje para anemia (hemograma)",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "902210"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          },
          {
            "id": "vida-1",
            "name": "Infancia",
            "ageRange": "6 a 11 años",
            "fullRange": "6 años a 11 años, 11 meses y 29 días",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Pediatría",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890283"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  }
                ]
              },
              {
                "title": "Detección y protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Tamizaje para anemia (hemograma)",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "902210"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          },
          {
            "id": "vida-2",
            "name": "Adolescencia",
            "ageRange": "12 a 17 años",
            "fullRange": "12 años a 17 años, 11 meses y 29 días",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  }
                ]
              },
              {
                "title": "Pruebas",
                "items": [
                  {
                    "name": "Prueba rápida treponémica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906039"
                  },
                  {
                    "name": "Prueba rápida para VIH",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906249"
                  },
                  {
                    "name": "Tamizaje para anemia (hemograma)",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "902210"
                  },
                  {
                    "name": "Prueba de embarazo",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "904508"
                  }
                ]
              },
              {
                "title": "Protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          },
          {
            "id": "vida-3",
            "name": "Juventud",
            "ageRange": "18 a 28 años",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  }
                ]
              },
              {
                "title": "Riesgo cardiovascular",
                "items": [
                  {
                    "name": "Glicemia",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903841"
                  },
                  {
                    "name": "Colesterol total, HDL y LDL",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903818, 903815, 903817 o 903816"
                  },
                  {
                    "name": "Triglicéridos",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903868"
                  },
                  {
                    "name": "Creatinina",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903895"
                  },
                  {
                    "name": "Uroanálisis",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "907106"
                  }
                ]
              },
              {
                "title": "Pruebas",
                "items": [
                  {
                    "name": "Prueba rápida treponémica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906039"
                  },
                  {
                    "name": "Prueba rápida para VIH",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906249"
                  },
                  {
                    "name": "Prueba rápida para hepatitis B y C",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906317, 906225"
                  },
                  {
                    "name": "Prueba de embarazo",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "904508"
                  }
                ]
              },
              {
                "title": "Detección de cáncer",
                "items": [
                  {
                    "name": "Cuello uterino: citología",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "892901, 898015 o 898016"
                  }
                ]
              },
              {
                "title": "Protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Asesoría en anticoncepción",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "con la consulta"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          },
          {
            "id": "vida-4",
            "name": "Adultez",
            "ageRange": "29 a 59 años",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  }
                ]
              },
              {
                "title": "Detección de cáncer",
                "items": [
                  {
                    "name": "Cuello uterino: ADN para VPH o citología",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "908890 o 892901, 898015 o 898016"
                  },
                  {
                    "name": "Mama: mamografía",
                    "sedes": [
                      "C",
                      "A"
                    ],
                    "cups": "876802",
                    "note": "desde los 50 años"
                  },
                  {
                    "name": "Próstata: tacto rectal",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "con la consulta",
                    "note": "desde los 50 años"
                  },
                  {
                    "name": "Próstata: PSA",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906610",
                    "note": "desde los 50 años"
                  },
                  {
                    "name": "Colon: sangre oculta en materia fecal por inmunohistoquímica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "907009",
                    "note": "desde los 50 años"
                  }
                ]
              },
              {
                "title": "Riesgo cardiovascular y metabólico",
                "items": [
                  {
                    "name": "Glicemia",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903841"
                  },
                  {
                    "name": "Colesterol total, HDL y LDL",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903818, 903815, 903817 o 903816"
                  },
                  {
                    "name": "Triglicéridos",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903868"
                  },
                  {
                    "name": "Creatinina",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903895"
                  },
                  {
                    "name": "Uroanálisis",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "907106"
                  }
                ]
              },
              {
                "title": "Pruebas",
                "items": [
                  {
                    "name": "Prueba rápida treponémica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906039"
                  },
                  {
                    "name": "Prueba rápida para VIH",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906249"
                  },
                  {
                    "name": "Prueba rápida para hepatitis B y C",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906317, 906225"
                  },
                  {
                    "name": "Prueba de embarazo",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "904508"
                  }
                ]
              },
              {
                "title": "Protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Asesoría en anticoncepción",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "con la consulta"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          },
          {
            "id": "vida-5",
            "name": "Vejez",
            "ageRange": "60 años o más",
            "groups": [
              {
                "title": "Atención en salud, por uno de estos perfiles",
                "items": [
                  {
                    "name": "Medicina general",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "890201"
                  },
                  {
                    "name": "Medicina familiar",
                    "sedes": [
                      "C",
                      "P"
                    ],
                    "cups": "890263"
                  }
                ]
              },
              {
                "title": "Detección de cáncer",
                "items": [
                  {
                    "name": "Cuello uterino: ADN para VPH o citología, según corresponda",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "908890 o 892901, 898015 o 898016",
                    "note": "hasta los 65 años"
                  },
                  {
                    "name": "Mama: mamografía",
                    "sedes": [
                      "C",
                      "A"
                    ],
                    "cups": "876802",
                    "note": "cada 2 años, hasta los 69 años"
                  },
                  {
                    "name": "Próstata: PSA",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906610",
                    "note": "cada 5 años, hasta los 75 años"
                  },
                  {
                    "name": "Colon: sangre oculta en materia fecal por inmunohistoquímica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "907009",
                    "note": "cada 2 años, hasta los 75 años"
                  }
                ]
              },
              {
                "title": "Riesgo cardiovascular, cada 5 años",
                "items": [
                  {
                    "name": "Glicemia",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903841"
                  },
                  {
                    "name": "Colesterol total, HDL y LDL",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903818, 903815, 903817 o 903816"
                  },
                  {
                    "name": "Triglicéridos",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903868"
                  },
                  {
                    "name": "Creatinina",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "903895"
                  },
                  {
                    "name": "Uroanálisis",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "907106"
                  }
                ]
              },
              {
                "title": "Pruebas",
                "items": [
                  {
                    "name": "Prueba rápida treponémica",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906039"
                  },
                  {
                    "name": "Prueba rápida para VIH",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906249"
                  },
                  {
                    "name": "Prueba rápida para hepatitis B y C",
                    "sedes": [
                      "C",
                      "A",
                      "P"
                    ],
                    "cups": "906317, 906225"
                  }
                ]
              },
              {
                "title": "Protección",
                "items": [
                  {
                    "name": "Salud bucal por odontología",
                    "sedes": [
                      "P"
                    ],
                    "cups": "890203"
                  },
                  {
                    "name": "Asesoría en anticoncepción",
                    "sedes": [
                      "A",
                      "P"
                    ],
                    "cups": "con la consulta"
                  },
                  {
                    "name": "Vacunación",
                    "sedes": [
                      "P"
                    ],
                    "cups": "según vacuna"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "links",
        "title": "Según la valoración y los resultados, puede derivarse a:",
        "items": [
          {
            "targetNodeId": "rcv",
            "label": "Programa de riesgo cardiovascular",
            "subtitle": "Ingreso y semaforización"
          },
          {
            "targetNodeId": "ca",
            "label": "Rutas de cáncer",
            "subtitle": "Tamizaje y ampliación de estudios"
          },
          {
            "targetNodeId": "mp",
            "label": "Ruta materno perinatal",
            "subtitle": "Control preconcepcional y prenatal"
          }
        ]
      }
    ]
  },
  {
    "id": "rcv",
    "parentId": "fr",
    "level": 3,
    "theme": "routes",
    "icon": "heart-pulse",
    "code": "RUT-02",
    "badge": "Semaforización",
    "title": "Programa de riesgo cardiovascular",
    "subtitle": "Ingreso, semaforización y seguimiento multidisciplinario",
    "summary": "Gestión integral del riesgo cardiovascular y metabólico: patologías de ingreso, paraclínicos, equipo interdisciplinario y semaforización en 3 niveles (muy alto/alto, moderado y bajo).",
    "availableSedes": [
      "A",
      "P",
      "C"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Patologías de ingreso",
        "bullets": [
          "Obesidad",
          "Hipertensión arterial",
          "Diabetes",
          "Dislipidemia",
          "Enfermedad renal crónica",
          "Infarto previo",
          "Accidente cerebrovascular previo",
          "Diálisis"
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Valoración de ingreso, por uno de estos perfiles",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890201"
              },
              {
                "name": "Medicina familiar",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890263"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Paraclínicos de ingreso",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Electrocardiograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "895101"
              },
              {
                "name": "TSH",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "904902 o 904904"
              },
              {
                "name": "Colesterol total",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903818"
              },
              {
                "name": "LDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903817 o 903816"
              },
              {
                "name": "HDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903815"
              },
              {
                "name": "Triglicéridos",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903868"
              },
              {
                "name": "Glucosa en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903841"
              },
              {
                "name": "Hemoglobina glicosilada",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903426 o 903427"
              },
              {
                "name": "Creatinina en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903895"
              },
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              },
              {
                "name": "Transaminasas glutámico pirúvica y oxalacética",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903866, 903867"
              },
              {
                "name": "Creatinina en orina parcial",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903876"
              },
              {
                "name": "Microalbuminuria",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903026 o 903028"
              },
              {
                "name": "Sodio en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903864"
              },
              {
                "name": "Potasio en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903859"
              },
              {
                "name": "Ácido úrico en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903801"
              },
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Valoraciones de ingreso del equipo",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Nutrición",
                "sedes": [
                  "P"
                ],
                "cups": "890206"
              },
              {
                "name": "Psicología",
                "sedes": [
                  "P"
                ],
                "cups": "890208"
              },
              {
                "name": "Trabajo social",
                "sedes": [
                  "P"
                ],
                "cups": "890209"
              },
              {
                "name": "Enfermería",
                "sedes": [
                  "P"
                ],
                "cups": "890205"
              },
              {
                "name": "Fisioterapia",
                "sedes": [
                  "P"
                ],
                "cups": "890211"
              }
            ]
          }
        ]
      },
      {
        "kind": "riskSemaphore",
        "title": "Semaforización del riesgo cardiovascular",
        "helperNote": "Si el usuario tiene varias condiciones, se clasifica por la de mayor riesgo. Selecciona un nivel para ver criterios, controles y exámenes.",
        "levels": [
          {
            "id": "rma",
            "tone": "high",
            "title": "Muy alto o alto riesgo",
            "subtitle": "Controles según el especialista",
            "criteriaIntro": "Usuarios que ya tienen un desenlace cardiovascular o alguna de estas condiciones:",
            "criteria": [
              "Infarto agudo de miocardio",
              "Accidente cerebrovascular",
              "Enfermedad arterial periférica",
              "Enfermedad renal crónica estadio 3 en adelante",
              "Diabetes mellitus no controlada",
              "Hipertensión arterial no controlada"
            ],
            "followUpText": "Meta de control: LDL menor de 55 mg/dL. El especialista determina la frecuencia de los controles.",
            "goalBadge": "Meta: LDL < 55 mg/dL",
            "controls": [
              {
                "name": "Control por medicina familiar",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890363"
              },
              {
                "name": "Control por medicina interna",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890366"
              }
            ],
            "followUpExams": [
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              },
              {
                "name": "Creatinina en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903895"
              },
              {
                "name": "Microalbuminuria",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903026 o 903028"
              },
              {
                "name": "Colesterol total",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903818"
              },
              {
                "name": "HDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903815"
              },
              {
                "name": "LDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903817 o 903816"
              },
              {
                "name": "Triglicéridos",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903868"
              },
              {
                "name": "Hemoglobina glicosilada",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903426 o 903427"
              },
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              }
            ],
            "followUpExtraNote": "Además, los exámenes que el especialista considere.",
            "extendedStudiesTitle": "Ampliación de estudios, según se requiera",
            "extendedStudies": [
              {
                "name": "Monitoreo ambulatorio de presión arterial",
                "sedes": [
                  "C"
                ],
                "cups": "895004"
              },
              {
                "name": "Ecocardiograma transtorácico",
                "sedes": [
                  "C"
                ],
                "cups": "881202"
              },
              {
                "name": "Holter de 24 horas",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "895001"
              }
            ],
            "specialists": [
              {
                "name": "Cardiología",
                "sedes": [
                  "C"
                ],
                "cups": "890228"
              },
              {
                "name": "Endocrinología",
                "sedes": [
                  "C"
                ],
                "cups": "890244"
              },
              {
                "name": "Nefrología",
                "sedes": [
                  "C"
                ],
                "cups": "890268"
              }
            ]
          },
          {
            "id": "rmo",
            "tone": "moderate",
            "title": "Moderado riesgo",
            "subtitle": "Control cada 3 meses",
            "criteria": [
              "Diabetes mellitus controlada",
              "Hipertensión arterial controlada, de más de 10 años de evolución",
              "Obesidad con IMC mayor de 40, o mayor de 35 con una comorbilidad",
              "Enfermedad renal crónica en estadio temprano",
              "Dislipidemia"
            ],
            "followUpText": "Controles cada 3 meses, con exámenes de seguimiento.",
            "controls": [
              {
                "name": "Control por medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890301"
              },
              {
                "name": "Control por medicina familiar",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890363"
              }
            ],
            "followUpExams": [
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              },
              {
                "name": "Creatinina en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903895"
              },
              {
                "name": "Microalbuminuria",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903026 o 903028"
              },
              {
                "name": "Colesterol total",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903818"
              },
              {
                "name": "HDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903815"
              },
              {
                "name": "LDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903817 o 903816"
              },
              {
                "name": "Triglicéridos",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903868"
              },
              {
                "name": "Hemoglobina glicosilada",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903426 o 903427"
              },
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              }
            ],
            "extendedStudiesTitle": "Si se requiere",
            "specialists": [
              {
                "name": "Cardiología",
                "sedes": [
                  "C"
                ],
                "cups": "890228"
              },
              {
                "name": "Endocrinología",
                "sedes": [
                  "C"
                ],
                "cups": "890244"
              },
              {
                "name": "Nefrología",
                "sedes": [
                  "C"
                ],
                "cups": "890268"
              }
            ],
            "links": [
              {
                "targetNodeId": "ecni",
                "label": "Ver estudios de cardiología no invasiva"
              }
            ]
          },
          {
            "id": "rba",
            "tone": "low",
            "title": "Bajo riesgo",
            "subtitle": "Control cada 3 a 6 meses",
            "criteria": [
              "Obesidad con IMC menor de 35, o de 35 a 40 sin comorbilidad",
              "Hipotiroidismo",
              "Hipertensión arterial controlada, de menos de 10 años de evolución"
            ],
            "followUpText": "Seguimiento cada 3 a 6 meses, con exámenes de seguimiento.",
            "controls": [
              {
                "name": "Control por medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890301"
              }
            ],
            "followUpExams": [
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              },
              {
                "name": "Creatinina en suero",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903895"
              },
              {
                "name": "Microalbuminuria",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903026 o 903028"
              },
              {
                "name": "Colesterol total",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903818"
              },
              {
                "name": "HDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903815"
              },
              {
                "name": "LDL",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903817 o 903816"
              },
              {
                "name": "Triglicéridos",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903868"
              },
              {
                "name": "Hemoglobina glicosilada",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903426 o 903427"
              },
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              }
            ],
            "extendedStudiesTitle": "Si se requiere",
            "specialists": [
              {
                "name": "Cardiología",
                "sedes": [
                  "C"
                ],
                "cups": "890228"
              },
              {
                "name": "Endocrinología",
                "sedes": [
                  "C"
                ],
                "cups": "890244"
              },
              {
                "name": "Nefrología",
                "sedes": [
                  "C"
                ],
                "cups": "890268"
              }
            ],
            "links": [
              {
                "targetNodeId": "ecni",
                "label": "Ver estudios de cardiología no invasiva"
              }
            ]
          }
        ]
      },
      {
        "kind": "urgentOutcome",
        "title": "Si requiere urgencias: primera respuesta en la sede Popular",
        "paragraphs": [
          "Remisión con Emermóvil, empresa de ambulancias aliada, al servicio de urgencias según la gravedad y el tipo de atención."
        ],
        "services": [
          {
            "name": "Ambulancia básica",
            "sedes": [],
            "cups": "601T02",
            "externalKind": "eme"
          },
          {
            "name": "Ambulancia medicalizada",
            "sedes": [],
            "cups": "602T02",
            "externalKind": "eme"
          }
        ],
        "followUp48h": "Seguimiento telefónico a las 48 horas de la remisión."
      }
    ]
  },
  {
    "id": "ca",
    "parentId": "fr",
    "level": 3,
    "theme": "cancer",
    "icon": "ribbon",
    "code": "RUT-03",
    "badge": "4 Rutas Oncológicas",
    "title": "Rutas de cáncer",
    "subtitle": "Mama, cuello uterino, próstata y colon",
    "summary": "Detección temprana, tamizaje, confirmación diagnóstica, estudios complementarios y cuidado paliativo en cáncer de mama, cuello uterino, próstata y colon.",
    "leadsToHint": "4 rutas específicas",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": false,
    "detailBlocks": [
      {
        "kind": "notice",
        "text": "Se llega por tamizaje, por demanda inducida o por derivación de la EPS.",
        "tone": "brand"
      },
      {
        "kind": "accordionModules",
        "title": "Selecciona una ruta de cáncer para explorar su flujo completo",
        "modules": [
          {
            "id": "cam",
            "badge": "Ruta oncológica",
            "title": "Cáncer de mama",
            "subtitle": "Mamografía",
            "blocks": [
              {
                "kind": "step",
                "stepNumber": 1,
                "title": "Tamizaje",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Mamografía",
                        "sedes": [
                          "C",
                          "A"
                        ],
                        "cups": "876802",
                        "note": "desde los 50 hasta los 69 años"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "decision",
                "question": "Resultado del tamizaje",
                "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
                "outcomes": [
                  {
                    "id": "cam-neg",
                    "label": "Negativo: seguimiento",
                    "tone": "ok",
                    "title": "Negativo: seguimiento",
                    "description": "Se remite a seguimiento periódico como prevención."
                  },
                  {
                    "id": "cam-pos",
                    "label": "Positivo: ampliar estudios",
                    "tone": "warning",
                    "title": "Positivo: ampliar estudios",
                    "description": "Continúa con los pasos de confirmación y estadificación siguientes."
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 2,
                "title": "Confirmación diagnóstica",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Toma de biopsia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "851102 o 851101"
                      },
                      {
                        "name": "Reporte de patología",
                        "sedes": [
                          "C"
                        ],
                        "cups": "898101"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 3,
                "title": "Consulta por mastología",
                "description": "Define conductas de tratamiento e intervención quirúrgica.",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Mastología",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890255"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 4,
                "title": "Estudios complementarios",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Tomografía",
                        "sedes": [
                          "C"
                        ],
                        "cups": "879301, 879420"
                      },
                      {
                        "name": "Resonancia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "883351"
                      },
                      {
                        "name": "Exámenes de laboratorio",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "según estudio"
                      },
                      {
                        "name": "PET",
                        "sedes": [],
                        "cups": "921402",
                        "externalKind": "pet"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 5,
                "title": "Valoración complementaria",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Medicina de dolor y cuidado paliativo",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890243"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "cac",
            "badge": "Ruta oncológica",
            "title": "Cáncer de cuello uterino",
            "subtitle": "ADN para VPH o citología, según corresponda",
            "blocks": [
              {
                "kind": "step",
                "stepNumber": 1,
                "title": "Tamizaje",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "ADN para VPH o citología, según corresponda",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "908890 o 892901, 898015 o 898016",
                        "note": "hasta los 65 años"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "decision",
                "question": "Resultado del tamizaje",
                "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
                "outcomes": [
                  {
                    "id": "cac-neg",
                    "label": "Negativo: seguimiento",
                    "tone": "ok",
                    "title": "Negativo: seguimiento",
                    "description": "Se remite a seguimiento periódico como prevención."
                  },
                  {
                    "id": "cac-pos",
                    "label": "Positivo: ampliar estudios",
                    "tone": "warning",
                    "title": "Positivo: ampliar estudios",
                    "description": "Continúa con los pasos de confirmación y estadificación siguientes."
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 2,
                "title": "Valoración por ginecología",
                "description": "Define la colposcopia y los estudios complementarios.",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Ginecología",
                        "sedes": [
                          "C",
                          "P"
                        ],
                        "cups": "890250"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 3,
                "title": "Estudio específico",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Colposcopia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "702203"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 4,
                "title": "Estudios complementarios",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Tomografía",
                        "sedes": [
                          "C"
                        ],
                        "cups": "879420"
                      },
                      {
                        "name": "Resonancia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "883440"
                      },
                      {
                        "name": "Exámenes de laboratorio",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "según estudio"
                      },
                      {
                        "name": "PET",
                        "sedes": [],
                        "cups": "921402",
                        "externalKind": "pet"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 5,
                "title": "Valoración complementaria",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Medicina de dolor y cuidado paliativo",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890243"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 6,
                "title": "Intervenciones adicionales",
                "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
              }
            ]
          },
          {
            "id": "cap",
            "badge": "Ruta oncológica",
            "title": "Cáncer de próstata",
            "subtitle": "Tacto rectal · PSA",
            "blocks": [
              {
                "kind": "step",
                "stepNumber": 1,
                "title": "Tamizaje",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Tacto rectal",
                        "sedes": [
                          "A",
                          "P"
                        ],
                        "cups": "con la consulta",
                        "note": "desde los 50 años"
                      },
                      {
                        "name": "PSA",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906610",
                        "note": "desde los 50 hasta los 75 años"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "decision",
                "question": "Resultado del tamizaje",
                "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
                "outcomes": [
                  {
                    "id": "cap-neg",
                    "label": "Negativo: seguimiento",
                    "tone": "ok",
                    "title": "Negativo: seguimiento",
                    "description": "Se remite a seguimiento periódico como prevención."
                  },
                  {
                    "id": "cap-pos",
                    "label": "Positivo: ampliar estudios",
                    "tone": "warning",
                    "title": "Positivo: ampliar estudios",
                    "description": "Continúa con los pasos de confirmación y estadificación siguientes."
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 2,
                "title": "Valoración por urología",
                "description": "Define los estudios complementarios.",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Urología",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890294"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 3,
                "title": "Estudios complementarios",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Tomografía",
                        "sedes": [
                          "C"
                        ],
                        "cups": "879420"
                      },
                      {
                        "name": "Resonancia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "883440"
                      },
                      {
                        "name": "Exámenes de laboratorio",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "según estudio"
                      },
                      {
                        "name": "PET",
                        "sedes": [],
                        "cups": "921405",
                        "externalKind": "pet"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 4,
                "title": "Valoración complementaria",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Medicina de dolor y cuidado paliativo",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890243"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 5,
                "title": "Intervenciones adicionales",
                "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
              }
            ]
          },
          {
            "id": "cao",
            "badge": "Ruta oncológica",
            "title": "Cáncer de colon",
            "subtitle": "Sangre oculta en materia fecal por inmunohistoquímica",
            "blocks": [
              {
                "kind": "step",
                "stepNumber": 1,
                "title": "Tamizaje",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Sangre oculta en materia fecal por inmunohistoquímica",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "907009",
                        "note": "desde los 50 hasta los 75 años"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "decision",
                "question": "Resultado del tamizaje",
                "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
                "outcomes": [
                  {
                    "id": "cao-neg",
                    "label": "Negativo: seguimiento",
                    "tone": "ok",
                    "title": "Negativo: seguimiento",
                    "description": "Se remite a seguimiento periódico como prevención."
                  },
                  {
                    "id": "cao-pos",
                    "label": "Positivo: ampliar estudios",
                    "tone": "warning",
                    "title": "Positivo: ampliar estudios",
                    "description": "Continúa con los pasos de confirmación y estadificación siguientes."
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 2,
                "title": "Estudios endoscópicos",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Endoscopia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "441302"
                      },
                      {
                        "name": "Colonoscopia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "452305"
                      },
                      {
                        "name": "Toma de biopsias",
                        "sedes": [
                          "C"
                        ],
                        "cups": "441302, 452305",
                        "note": "incluida en la endoscopia o colonoscopia"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 3,
                "title": "Valoración por gastroenterología",
                "description": "Define los estudios complementarios.",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Gastroenterología",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890246"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 4,
                "title": "Estudios complementarios",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Tomografía",
                        "sedes": [
                          "C"
                        ],
                        "cups": "879301, 879420"
                      },
                      {
                        "name": "Resonancia",
                        "sedes": [
                          "C"
                        ],
                        "cups": "883440"
                      },
                      {
                        "name": "Exámenes de laboratorio",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "según estudio"
                      },
                      {
                        "name": "PET",
                        "sedes": [],
                        "cups": "921402",
                        "externalKind": "pet"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 5,
                "title": "Valoración complementaria",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Medicina de dolor y cuidado paliativo",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890243"
                      }
                    ]
                  }
                ]
              },
              {
                "kind": "step",
                "stepNumber": 6,
                "title": "Intervenciones adicionales",
                "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cam",
    "parentId": "ca",
    "level": 4,
    "theme": "cancer",
    "icon": "shield-check",
    "code": "ONC-01",
    "badge": "Ruta de cáncer",
    "title": "Cáncer de mama",
    "subtitle": "Mamografía (desde los 50 hasta los 69 años)",
    "summary": "Flujo completo para Cáncer de mama: tamizaje inicial, decisión ante resultado positivo o negativo, confirmación diagnóstica, valoración por especialista y estudios complementarios.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Tamizaje",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Mamografía",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "876802",
                "note": "desde los 50 hasta los 69 años"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "Resultado del tamizaje",
        "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
        "outcomes": [
          {
            "id": "cam-neg",
            "label": "Negativo: seguimiento",
            "tone": "ok",
            "title": "Negativo: seguimiento",
            "description": "Se remite a seguimiento periódico como prevención."
          },
          {
            "id": "cam-pos",
            "label": "Positivo: ampliar estudios",
            "tone": "warning",
            "title": "Positivo: ampliar estudios",
            "description": "Continúa con los pasos de confirmación y estadificación siguientes."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Confirmación diagnóstica",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Toma de biopsia",
                "sedes": [
                  "C"
                ],
                "cups": "851102 o 851101"
              },
              {
                "name": "Reporte de patología",
                "sedes": [
                  "C"
                ],
                "cups": "898101"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Consulta por mastología",
        "description": "Define conductas de tratamiento e intervención quirúrgica.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Mastología",
                "sedes": [
                  "C"
                ],
                "cups": "890255"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Estudios complementarios",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tomografía",
                "sedes": [
                  "C"
                ],
                "cups": "879301, 879420"
              },
              {
                "name": "Resonancia",
                "sedes": [
                  "C"
                ],
                "cups": "883351"
              },
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              },
              {
                "name": "PET",
                "sedes": [],
                "cups": "921402",
                "externalKind": "pet"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 5,
        "title": "Valoración complementaria",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina de dolor y cuidado paliativo",
                "sedes": [
                  "C"
                ],
                "cups": "890243"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "cac",
    "parentId": "ca",
    "level": 4,
    "theme": "cancer",
    "icon": "shield-check",
    "code": "ONC-02",
    "badge": "Ruta de cáncer",
    "title": "Cáncer de cuello uterino",
    "subtitle": "ADN para VPH o citología, según corresponda (hasta los 65 años)",
    "summary": "Flujo completo para Cáncer de cuello uterino: tamizaje inicial, decisión ante resultado positivo o negativo, confirmación diagnóstica, valoración por especialista y estudios complementarios.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Tamizaje",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "ADN para VPH o citología, según corresponda",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "908890 o 892901, 898015 o 898016",
                "note": "hasta los 65 años"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "Resultado del tamizaje",
        "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
        "outcomes": [
          {
            "id": "cac-neg",
            "label": "Negativo: seguimiento",
            "tone": "ok",
            "title": "Negativo: seguimiento",
            "description": "Se remite a seguimiento periódico como prevención."
          },
          {
            "id": "cac-pos",
            "label": "Positivo: ampliar estudios",
            "tone": "warning",
            "title": "Positivo: ampliar estudios",
            "description": "Continúa con los pasos de confirmación y estadificación siguientes."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Valoración por ginecología",
        "description": "Define la colposcopia y los estudios complementarios.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Ginecología",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890250"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Estudio específico",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Colposcopia",
                "sedes": [
                  "C"
                ],
                "cups": "702203"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Estudios complementarios",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tomografía",
                "sedes": [
                  "C"
                ],
                "cups": "879420"
              },
              {
                "name": "Resonancia",
                "sedes": [
                  "C"
                ],
                "cups": "883440"
              },
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              },
              {
                "name": "PET",
                "sedes": [],
                "cups": "921402",
                "externalKind": "pet"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 5,
        "title": "Valoración complementaria",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina de dolor y cuidado paliativo",
                "sedes": [
                  "C"
                ],
                "cups": "890243"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 6,
        "title": "Intervenciones adicionales",
        "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
      }
    ]
  },
  {
    "id": "cap",
    "parentId": "ca",
    "level": 4,
    "theme": "cancer",
    "icon": "shield-check",
    "code": "ONC-03",
    "badge": "Ruta de cáncer",
    "title": "Cáncer de próstata",
    "subtitle": "Tacto rectal (desde los 50 años) · PSA (desde los 50 hasta los 75 años)",
    "summary": "Flujo completo para Cáncer de próstata: tamizaje inicial, decisión ante resultado positivo o negativo, confirmación diagnóstica, valoración por especialista y estudios complementarios.",
    "availableSedes": [
      "A",
      "P",
      "C"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Tamizaje",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tacto rectal",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "con la consulta",
                "note": "desde los 50 años"
              },
              {
                "name": "PSA",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906610",
                "note": "desde los 50 hasta los 75 años"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "Resultado del tamizaje",
        "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
        "outcomes": [
          {
            "id": "cap-neg",
            "label": "Negativo: seguimiento",
            "tone": "ok",
            "title": "Negativo: seguimiento",
            "description": "Se remite a seguimiento periódico como prevención."
          },
          {
            "id": "cap-pos",
            "label": "Positivo: ampliar estudios",
            "tone": "warning",
            "title": "Positivo: ampliar estudios",
            "description": "Continúa con los pasos de confirmación y estadificación siguientes."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Valoración por urología",
        "description": "Define los estudios complementarios.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Urología",
                "sedes": [
                  "C"
                ],
                "cups": "890294"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Estudios complementarios",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tomografía",
                "sedes": [
                  "C"
                ],
                "cups": "879420"
              },
              {
                "name": "Resonancia",
                "sedes": [
                  "C"
                ],
                "cups": "883440"
              },
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              },
              {
                "name": "PET",
                "sedes": [],
                "cups": "921405",
                "externalKind": "pet"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Valoración complementaria",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina de dolor y cuidado paliativo",
                "sedes": [
                  "C"
                ],
                "cups": "890243"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 5,
        "title": "Intervenciones adicionales",
        "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
      }
    ]
  },
  {
    "id": "cao",
    "parentId": "ca",
    "level": 4,
    "theme": "cancer",
    "icon": "shield-check",
    "code": "ONC-04",
    "badge": "Ruta de cáncer",
    "title": "Cáncer de colon",
    "subtitle": "Sangre oculta en materia fecal por inmunohistoquímica (desde los 50 hasta los 75 años)",
    "summary": "Flujo completo para Cáncer de colon: tamizaje inicial, decisión ante resultado positivo o negativo, confirmación diagnóstica, valoración por especialista y estudios complementarios.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Tamizaje",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Sangre oculta en materia fecal por inmunohistoquímica",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907009",
                "note": "desde los 50 hasta los 75 años"
              }
            ]
          }
        ]
      },
      {
        "kind": "decision",
        "question": "Resultado del tamizaje",
        "helperNote": "Selecciona el resultado para resaltar la ruta diagnóstica correspondiente.",
        "outcomes": [
          {
            "id": "cao-neg",
            "label": "Negativo: seguimiento",
            "tone": "ok",
            "title": "Negativo: seguimiento",
            "description": "Se remite a seguimiento periódico como prevención."
          },
          {
            "id": "cao-pos",
            "label": "Positivo: ampliar estudios",
            "tone": "warning",
            "title": "Positivo: ampliar estudios",
            "description": "Continúa con los pasos de confirmación y estadificación siguientes."
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "title": "Estudios endoscópicos",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Endoscopia",
                "sedes": [
                  "C"
                ],
                "cups": "441302"
              },
              {
                "name": "Colonoscopia",
                "sedes": [
                  "C"
                ],
                "cups": "452305"
              },
              {
                "name": "Toma de biopsias",
                "sedes": [
                  "C"
                ],
                "cups": "441302, 452305",
                "note": "incluida en la endoscopia o colonoscopia"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "title": "Valoración por gastroenterología",
        "description": "Define los estudios complementarios.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Gastroenterología",
                "sedes": [
                  "C"
                ],
                "cups": "890246"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Estudios complementarios",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tomografía",
                "sedes": [
                  "C"
                ],
                "cups": "879301, 879420"
              },
              {
                "name": "Resonancia",
                "sedes": [
                  "C"
                ],
                "cups": "883440"
              },
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              },
              {
                "name": "PET",
                "sedes": [],
                "cups": "921402",
                "externalKind": "pet"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 5,
        "title": "Valoración complementaria",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina de dolor y cuidado paliativo",
                "sedes": [
                  "C"
                ],
                "cups": "890243"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 6,
        "title": "Intervenciones adicionales",
        "description": "El especialista las define y se derivan a procedimientos quirúrgicos según convenga."
      }
    ]
  },
  {
    "id": "mp",
    "parentId": "fr",
    "level": 3,
    "theme": "routes",
    "icon": "baby",
    "code": "RUT-04",
    "badge": "Preconcepcional a posparto",
    "title": "Ruta materno perinatal",
    "subtitle": "Desde la consulta preconcepcional hasta el recién nacido",
    "summary": "Recorrido completo de la gestante: consulta preconcepcional, ingreso, clasificación de riesgo obstétrico (Res. 3280), exámenes trimestrales, vacunación PAI, educación, posparto y recién nacido.",
    "availableSedes": [
      "A",
      "P",
      "C"
    ],
    "opensStageOnClick": true,
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "variant": "preconception",
        "title": "Antes del embarazo: consulta preconcepcional",
        "description": "Para la mujer con deseo de gestar, idealmente 1 año antes de la gestación planeada. Permite conocer su estado de salud y minimizar riesgos antes de la concepción.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890201"
              }
            ]
          },
          {
            "title": "Exámenes preconcepcionales",
            "items": [
              {
                "name": "Trypanosoma cruzi IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906131"
              },
              {
                "name": "Antígeno de superficie de hepatitis B (AgHBs)",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906317"
              },
              {
                "name": "ADN para VPH",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "908890",
                "note": "según edad"
              },
              {
                "name": "Glicemia en ayunas",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903841"
              },
              {
                "name": "Hemoclasificación del sistema ABO directa",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "911017 o 911018"
              },
              {
                "name": "Factor Rh",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "911015 o 911016"
              },
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              },
              {
                "name": "Hemoparásitos en gota gruesa",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902214"
              },
              {
                "name": "Toxoplasma gondii IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906127 o 906128"
              },
              {
                "name": "Rubéola IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906241 o 906242"
              },
              {
                "name": "Varicela zóster IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906247"
              },
              {
                "name": "Prueba rápida treponémica para sífilis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906039"
              },
              {
                "name": "Prueba rápida para VIH",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906249"
              },
              {
                "name": "Urocultivo",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "901236 o 901235"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 2,
        "variant": "preconception",
        "title": "Si un examen sale alterado: derivación",
        "description": "Se deriva a la especialidad encargada o al programa identificado. Por ejemplo, si se diagnostica diabetes, se asigna cita con medicina general para ampliar estudios y definir si requiere otro especialista.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Control por medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890301"
              }
            ]
          }
        ],
        "links": [
          {
            "targetNodeId": "es",
            "label": "Medicina especializada"
          },
          {
            "targetNodeId": "rcv",
            "label": "Programa de riesgo cardiovascular"
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 3,
        "variant": "preconception",
        "title": "Si la IgG de rubéola o varicela es negativa: vacunación",
        "description": "Se aplica antes de la concepción. Después de la vacuna se debe esperar al menos 1 mes para buscar el embarazo. No se aplica durante la gestación.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Vacunación contra rubéola (doble o triple viral)",
                "sedes": [
                  "P"
                ],
                "cups": "993520 o 993522"
              },
              {
                "name": "Vacunación contra varicela",
                "sedes": [
                  "P"
                ],
                "cups": "993509"
              }
            ]
          }
        ]
      },
      {
        "kind": "milestone",
        "title": "Embarazo confirmado"
      },
      {
        "kind": "step",
        "stepNumber": 4,
        "title": "Ingreso de la gestante",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890201"
              },
              {
                "name": "Enfermería",
                "sedes": [
                  "P"
                ],
                "cups": "890205"
              },
              {
                "name": "Ginecología y obstetricia",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890250"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 5,
        "title": "Exámenes de ingreso",
        "serviceGroups": [
          {
            "title": "Laboratorio",
            "items": [
              {
                "name": "Hemograma V",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902227"
              },
              {
                "name": "Hemoclasificación globular",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "911017 o 911018"
              },
              {
                "name": "Factor Rh",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "911015 o 911016"
              },
              {
                "name": "Prueba no treponémica",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906915"
              },
              {
                "name": "Hemoparásitos en gota gruesa",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "902214"
              },
              {
                "name": "Trypanosoma cruzi IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906131"
              },
              {
                "name": "Prueba rápida para VIH",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906249"
              },
              {
                "name": "Antígeno de superficie de hepatitis B (AgHBs)",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906317"
              },
              {
                "name": "Glicemia en ayunas",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "903841"
              },
              {
                "name": "Urocultivo",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "901236 o 901235"
              },
              {
                "name": "Toxoplasma gondii IgG",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906127 o 906128"
              },
              {
                "name": "Toxoplasma gondii IgM",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "906129 o 906130"
              },
              {
                "name": "Uroanálisis",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "907106"
              }
            ]
          },
          {
            "title": "Citología y ecografías",
            "items": [
              {
                "name": "Citología",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "892901, 898015 o 898016"
              },
              {
                "name": "Ecografía obstétrica transvaginal",
                "sedes": [
                  "C"
                ],
                "cups": "881432"
              },
              {
                "name": "Ecografía obstétrica con translucencia nucal",
                "sedes": [
                  "C"
                ],
                "cups": "881436"
              }
            ]
          }
        ]
      },
      {
        "kind": "riskSemaphore",
        "title": "Clasificación del riesgo obstétrico, Resolución 3280",
        "helperNote": "El riesgo se vuelve a clasificar en cada control. Selecciona un perfil para ver la frecuencia y responsable del seguimiento.",
        "levels": [
          {
            "id": "oba",
            "tone": "high",
            "title": "Alto riesgo obstétrico",
            "subtitle": "Seguimiento por ginecología y obstetricia",
            "criteria": [
              "Gestantes con criterios de alto riesgo obstétrico según Resolución 3280"
            ],
            "followUpText": "Como mínimo, la misma frecuencia del bajo riesgo. Ginecología y obstetricia define si se acorta según los hallazgos.",
            "controls": [
              {
                "name": "Control por ginecología y obstetricia",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890350"
              }
            ]
          },
          {
            "id": "obb",
            "tone": "low",
            "title": "Bajo riesgo obstétrico",
            "subtitle": "Seguimiento por medicina general o enfermería",
            "criteria": [
              "Gestantes clasificadas en bajo riesgo obstétrico en el control prenatal"
            ],
            "followUpText": "Control mensual hasta la semana 36 y luego cada 15 días hasta la semana 40. Mínimo 10 controles en nulíparas y 7 en multíparas.",
            "controls": [
              {
                "name": "Control por medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890301"
              },
              {
                "name": "Control por enfermería",
                "sedes": [
                  "P"
                ],
                "cups": "890305"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 6,
        "title": "En cada trimestre del embarazo, en alto y bajo riesgo",
        "trimesters": [
          "Primer trimestre",
          "Segundo trimestre",
          "Tercer trimestre"
        ],
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Nutrición",
                "sedes": [
                  "P"
                ],
                "cups": "890206"
              },
              {
                "name": "Psicología",
                "sedes": [
                  "P"
                ],
                "cups": "890208"
              },
              {
                "name": "Trabajo social",
                "sedes": [
                  "P"
                ],
                "cups": "890209"
              }
            ]
          }
        ]
      },
      {
        "kind": "accordionModules",
        "title": "Módulos de seguimiento durante la gestación",
        "modules": [
          {
            "id": "gt2",
            "badge": "9 exámenes",
            "title": "Exámenes del segundo trimestre",
            "subtitle": "Curva de tolerancia, serologías y ecografía de detalle anatómico",
            "blocks": [
              {
                "kind": "step",
                "title": "Exámenes del segundo trimestre",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Hemograma V",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "902227"
                      },
                      {
                        "name": "Hemoparásitos en gota gruesa",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "902214"
                      },
                      {
                        "name": "Glucosa, curva de tolerancia",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "903844",
                        "note": "semanas 24 a 28"
                      },
                      {
                        "name": "Toxoplasma gondii IgM",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906129 o 906130"
                      },
                      {
                        "name": "Prueba rápida para VIH",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906249"
                      },
                      {
                        "name": "Antígeno de superficie de hepatitis B (AgHBs)",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906317"
                      },
                      {
                        "name": "Prueba no treponémica manual",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906915"
                      },
                      {
                        "name": "Urocultivo",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "901236 o 901235"
                      },
                      {
                        "name": "Ecografía obstétrica con detalle anatómico",
                        "sedes": [
                          "C"
                        ],
                        "cups": "881437"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "gt3",
            "badge": "7 exámenes",
            "title": "Exámenes del tercer trimestre",
            "subtitle": "Seguimiento hematológico, serologías y cultivo estreptococo B",
            "blocks": [
              {
                "kind": "step",
                "title": "Exámenes del tercer trimestre",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Hemograma V",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "902227"
                      },
                      {
                        "name": "Hemoparásitos en gota gruesa",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "902214"
                      },
                      {
                        "name": "Prueba rápida para VIH",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906249"
                      },
                      {
                        "name": "Prueba rápida treponémica para sífilis",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906039"
                      },
                      {
                        "name": "Antígeno de superficie de hepatitis B (AgHBs)",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "906317"
                      },
                      {
                        "name": "Urocultivo",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "901236 o 901235"
                      },
                      {
                        "name": "Cultivo rectovaginal para estreptococo del grupo B",
                        "sedes": [
                          "C",
                          "A",
                          "P"
                        ],
                        "cups": "901217",
                        "note": "semanas 35 a 37"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "gva",
            "badge": "Esquema PAI",
            "title": "Vacunación en la gestación",
            "subtitle": "Esquema del PAI por semana de embarazo",
            "blocks": [
              {
                "kind": "step",
                "title": "Vacunación gestacional",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "COVID-19",
                        "sedes": [
                          "P"
                        ],
                        "cups": "por validar",
                        "note": "desde la semana 12"
                      },
                      {
                        "name": "Influenza estacional",
                        "sedes": [
                          "P"
                        ],
                        "cups": "993510",
                        "note": "desde la semana 14"
                      },
                      {
                        "name": "Tdap (tétanos, difteria y tos ferina acelular)",
                        "sedes": [
                          "P"
                        ],
                        "cups": "993122",
                        "note": "desde la semana 20"
                      },
                      {
                        "name": "Virus sincitial respiratorio",
                        "sedes": [
                          "P"
                        ],
                        "cups": "por validar",
                        "note": "semanas 28 a 36"
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "id": "ges",
            "badge": "Especializado",
            "title": "Estudios especializados y perinatología",
            "subtitle": "Según criterio clínico",
            "blocks": [
              {
                "kind": "step",
                "title": "Estudios especializados y perinatología",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Doppler de arterias uterinas",
                        "sedes": [
                          "C"
                        ],
                        "cups": "por validar"
                      },
                      {
                        "name": "Perfil biofísico",
                        "sedes": [
                          "C"
                        ],
                        "cups": "881434"
                      },
                      {
                        "name": "Cervicometría",
                        "sedes": [
                          "C"
                        ],
                        "cups": "por validar"
                      },
                      {
                        "name": "Consulta de primera vez por especialidad médica",
                        "sedes": [
                          "C"
                        ],
                        "cups": "890202",
                        "note": "perinatología"
                      }
                    ]
                  }
                ],
                "links": [
                  {
                    "targetNodeId": "eper",
                    "label": "Ver ecografía obstétrica y perinatología"
                  }
                ]
              }
            ]
          },
          {
            "id": "ged",
            "badge": "Educación",
            "title": "Educación para la gestante",
            "subtitle": "Curso psicoprofiláctico virtual y lactancia materna",
            "blocks": [
              {
                "kind": "step",
                "title": "Educación para la gestante",
                "description": "El curso es virtual y no es en vivo. Tiene mínimo 7 sesiones: 1 antes de la semana 14, 3 en el segundo trimestre y 3 en el tercero.",
                "serviceGroups": [
                  {
                    "items": [
                      {
                        "name": "Curso psicoprofiláctico",
                        "sedes": [],
                        "cups": "990104 o 990113",
                        "externalKind": "vir"
                      },
                      {
                        "name": "Espacio de preguntas con enfermería",
                        "sedes": [],
                        "cups": "990204",
                        "externalKind": "tel",
                        "note": "se registra como intervención educativa individual"
                      },
                      {
                        "name": "Asesoría en lactancia materna",
                        "sedes": [
                          "P"
                        ],
                        "cups": "990204 o 990223"
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "kind": "milestone",
        "title": "Parto",
        "subtitle": "En la institución que indique la EPS."
      },
      {
        "kind": "step",
        "stepNumber": 7,
        "title": "Control posparto",
        "description": "Entre el tercer y el quinto día después del parto. Incluye apoyo a la lactancia y asesoría en anticoncepción.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Control por medicina general",
                "sedes": [
                  "A",
                  "P"
                ],
                "cups": "890301"
              },
              {
                "name": "Control por ginecología y obstetricia",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890350"
              }
            ]
          }
        ]
      },
      {
        "kind": "step",
        "stepNumber": 8,
        "title": "Control del recién nacido",
        "description": "En los primeros 5 días después del egreso hospitalario, idealmente entre el tercero y el quinto.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Consulta del recién nacido por pediatría",
                "sedes": [
                  "C",
                  "P"
                ],
                "cups": "890283"
              }
            ]
          }
        ],
        "links": [
          {
            "targetNodeId": "pm",
            "label": "Continuar en primera infancia",
            "subtitle": "Promoción y mantenimiento de la salud"
          }
        ]
      },
      {
        "kind": "urgentOutcome",
        "title": "Si requiere urgencias: remisión",
        "paragraphs": [
          "Con riesgo vital (por ejemplo, sangrado, convulsión o parto inminente): traslado inmediato en ambulancia medicalizada de Emermóvil a la urgencia más cercana con capacidad obstétrica.",
          "Sin riesgo vital: al sitio que indique la EPS."
        ],
        "followUp48h": "Seguimiento telefónico a las 48 horas de la remisión."
      }
    ]
  },
  {
    "id": "fe",
    "parentId": "eps",
    "level": 2,
    "theme": "studies",
    "icon": "scan",
    "code": "EST-00",
    "badge": "14 categorías",
    "title": "Estudios imagenológicos y complementarios",
    "subtitle": "Remisión directa por EPS o medicina especializada",
    "summary": "Remisión directa por EPS o por medicina especializada. Cada grupo muestra los estudios más frecuentes con su sede y código CUPS; el catálogo completo está en el portafolio de Ecoimagen.",
    "leadsToHint": "14 grupos de estudios",
    "availableSedes": [
      "C",
      "A",
      "U",
      "P"
    ],
    "opensStageOnClick": false,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Categorías de estudios diagnósticos y terapéuticos",
        "description": "Remisión directa por EPS o por medicina especializada. Selecciona cualquier categoría para desplegar su catálogo de estudios con sedes y códigos CUPS.",
        "links": [
          {
            "targetNodeId": "erx",
            "label": "Rayos X",
            "subtitle": "16 estudios"
          },
          {
            "targetNodeId": "erxe",
            "label": "Rayos X especializados",
            "subtitle": "6 estudios"
          },
          {
            "targetNodeId": "eeco",
            "label": "Ecografía",
            "subtitle": "16 estudios"
          },
          {
            "targetNodeId": "edop",
            "label": "Ecografía Doppler",
            "subtitle": "10 estudios"
          },
          {
            "targetNodeId": "eper",
            "label": "Ecografía obstétrica y perinatología",
            "subtitle": "9 estudios"
          },
          {
            "targetNodeId": "emam",
            "label": "Estudios de mama",
            "subtitle": "3 estudios"
          },
          {
            "targetNodeId": "etac",
            "label": "Tomografía",
            "subtitle": "13 estudios"
          },
          {
            "targetNodeId": "ermn",
            "label": "Resonancia magnética",
            "subtitle": "11 estudios"
          },
          {
            "targetNodeId": "eden",
            "label": "Densitometría ósea",
            "subtitle": "1 estudio"
          },
          {
            "targetNodeId": "ecni",
            "label": "Cardiología no invasiva",
            "subtitle": "8 estudios"
          },
          {
            "targetNodeId": "evas",
            "label": "Estudios vasculares",
            "subtitle": "5 estudios"
          },
          {
            "targetNodeId": "eend",
            "label": "Endoscopia digestiva",
            "subtitle": "2 estudios"
          },
          {
            "targetNodeId": "ehmd",
            "label": "Hemodinamia",
            "subtitle": "6 estudios"
          },
          {
            "targetNodeId": "elbc",
            "label": "Laboratorio clínico",
            "subtitle": "1 estudio"
          }
        ]
      }
    ]
  },
  {
    "id": "erx",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "scan",
    "code": "DX-01",
    "badge": "Caobos, Comuneros, Popular",
    "title": "Rayos X",
    "subtitle": "16 estudios · Caobos, Comuneros, Popular",
    "summary": "Catálogo de estudios frecuentes de Rayos X con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Rayos X (16 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Tórax",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871121"
              },
              {
                "name": "Abdomen simple",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "872002"
              },
              {
                "name": "Columna cervical",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871010"
              },
              {
                "name": "Columna torácica",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871020"
              },
              {
                "name": "Columna lumbosacra",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871040"
              },
              {
                "name": "Columna vertebral total",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871060"
              },
              {
                "name": "Articulaciones sacroilíacas",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "871091"
              },
              {
                "name": "Cráneo simple",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "870001"
              },
              {
                "name": "Hombro",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873204"
              },
              {
                "name": "Codo",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873205"
              },
              {
                "name": "Muñeca",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873206"
              },
              {
                "name": "Mano",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873210"
              },
              {
                "name": "Cadera",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873411"
              },
              {
                "name": "Rodilla",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873420"
              },
              {
                "name": "Tobillo",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873431"
              },
              {
                "name": "Pie",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "873333"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "erxe",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "scan",
    "code": "DX-02",
    "badge": "Caobos",
    "title": "Rayos X especializados",
    "subtitle": "6 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Rayos X especializados con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Rayos X especializados (6 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Cistografía",
                "sedes": [
                  "C"
                ],
                "cups": "877851"
              },
              {
                "name": "Uretrocistografía",
                "sedes": [
                  "C"
                ],
                "cups": "877861"
              },
              {
                "name": "Pielografía retrógrada o anterógrada",
                "sedes": [
                  "C"
                ],
                "cups": "877815"
              },
              {
                "name": "Colangiografía por tubo o catéter",
                "sedes": [
                  "C"
                ],
                "cups": "877602"
              },
              {
                "name": "Faringografía o esofagograma",
                "sedes": [
                  "C"
                ],
                "cups": "874910"
              },
              {
                "name": "Tránsito intestinal",
                "sedes": [
                  "C"
                ],
                "cups": "872101"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "eeco",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "waveform",
    "code": "DX-03",
    "badge": "Caobos, Comuneros",
    "title": "Ecografía",
    "subtitle": "16 estudios · Caobos, Comuneros",
    "summary": "Catálogo de estudios frecuentes de Ecografía con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Ecografía (16 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Abdomen total",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881302"
              },
              {
                "name": "Abdomen superior",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881305"
              },
              {
                "name": "Hígado, páncreas, vía biliar y vesícula",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881306"
              },
              {
                "name": "Vías urinarias",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881332"
              },
              {
                "name": "Tiroides",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881141"
              },
              {
                "name": "Cuello",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881132"
              },
              {
                "name": "Tejidos blandos de pared abdominal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881301"
              },
              {
                "name": "Pélvica transabdominal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881402"
              },
              {
                "name": "Pélvica transvaginal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881401"
              },
              {
                "name": "Próstata transabdominal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881501"
              },
              {
                "name": "Próstata transrectal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881502"
              },
              {
                "name": "Testicular",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881510"
              },
              {
                "name": "Articular de hombro",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881610"
              },
              {
                "name": "Articular de rodilla",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881620"
              },
              {
                "name": "Tejidos blandos de miembros superiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881601"
              },
              {
                "name": "Tejidos blandos de miembros inferiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881602"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "edop",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "waveform",
    "code": "DX-04",
    "badge": "Caobos, Comuneros",
    "title": "Ecografía Doppler",
    "subtitle": "10 estudios · Caobos, Comuneros",
    "summary": "Catálogo de estudios frecuentes de Ecografía Doppler con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Ecografía Doppler (10 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Vasos del cuello",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882112"
              },
              {
                "name": "Transcraneal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882103"
              },
              {
                "name": "Aorta abdominal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882212"
              },
              {
                "name": "Arterias renales",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882222"
              },
              {
                "name": "Hipertensión portal",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882296"
              },
              {
                "name": "Arterial de miembros superiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882307"
              },
              {
                "name": "Arterial de miembros inferiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882308"
              },
              {
                "name": "Venoso de miembros superiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882309"
              },
              {
                "name": "Venoso de miembros inferiores",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "882317"
              },
              {
                "name": "Testicular",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881511"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "eper",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "baby",
    "code": "DX-05",
    "badge": "Caobos",
    "title": "Ecografía obstétrica y perinatología",
    "subtitle": "9 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Ecografía obstétrica y perinatología con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Ecografía obstétrica y perinatología (9 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Obstétrica transabdominal",
                "sedes": [
                  "C"
                ],
                "cups": "881431"
              },
              {
                "name": "Obstétrica transvaginal",
                "sedes": [
                  "C"
                ],
                "cups": "881432"
              },
              {
                "name": "Translucencia nucal",
                "sedes": [
                  "C"
                ],
                "cups": "881436"
              },
              {
                "name": "Detalle anatómico",
                "sedes": [
                  "C"
                ],
                "cups": "881437"
              },
              {
                "name": "Doppler obstétrico",
                "sedes": [
                  "C"
                ],
                "cups": "882298"
              },
              {
                "name": "Perfil biofísico",
                "sedes": [
                  "C"
                ],
                "cups": "881434"
              },
              {
                "name": "Ecocardiografía fetal",
                "sedes": [
                  "C"
                ],
                "cups": "881438"
              },
              {
                "name": "Neurosonografía fetal",
                "sedes": [
                  "C"
                ],
                "cups": "881439"
              },
              {
                "name": "Amniocentesis diagnóstica",
                "sedes": [
                  "C"
                ],
                "cups": "751101"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "emam",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "ribbon",
    "code": "DX-06",
    "badge": "Caobos, Comuneros",
    "title": "Estudios de mama",
    "subtitle": "3 estudios · Caobos, Comuneros",
    "summary": "Catálogo de estudios frecuentes de Estudios de mama con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Estudios de mama (3 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Mamografía bilateral",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "876802"
              },
              {
                "name": "Ecografía de mama",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "881201"
              },
              {
                "name": "Resonancia de mama",
                "sedes": [
                  "C"
                ],
                "cups": "883351"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "etac",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "scan",
    "code": "DX-07",
    "badge": "Caobos",
    "title": "Tomografía",
    "subtitle": "13 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Tomografía con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Tomografía (13 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Cráneo simple",
                "sedes": [
                  "C"
                ],
                "cups": "879111"
              },
              {
                "name": "Cráneo con contraste",
                "sedes": [
                  "C"
                ],
                "cups": "879112"
              },
              {
                "name": "Senos paranasales o cara",
                "sedes": [
                  "C"
                ],
                "cups": "879131"
              },
              {
                "name": "Cuello",
                "sedes": [
                  "C"
                ],
                "cups": "879161"
              },
              {
                "name": "Tórax",
                "sedes": [
                  "C"
                ],
                "cups": "879301"
              },
              {
                "name": "Tórax de alta resolución",
                "sedes": [
                  "C"
                ],
                "cups": "879304"
              },
              {
                "name": "Abdomen superior",
                "sedes": [
                  "C"
                ],
                "cups": "879410"
              },
              {
                "name": "Abdomen y pelvis",
                "sedes": [
                  "C"
                ],
                "cups": "879420"
              },
              {
                "name": "Vías urinarias (UROTC)",
                "sedes": [
                  "C"
                ],
                "cups": "879430"
              },
              {
                "name": "Columna, por cada nivel",
                "sedes": [
                  "C"
                ],
                "cups": "879201"
              },
              {
                "name": "Miembros superiores y articulaciones",
                "sedes": [
                  "C"
                ],
                "cups": "879510"
              },
              {
                "name": "Miembros inferiores y articulaciones",
                "sedes": [
                  "C"
                ],
                "cups": "879520"
              },
              {
                "name": "Vasos (AngioTAC)",
                "sedes": [
                  "C"
                ],
                "cups": "879901"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ermn",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "brain",
    "code": "DX-08",
    "badge": "Caobos",
    "title": "Resonancia magnética",
    "subtitle": "11 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Resonancia magnética con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Resonancia magnética (11 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Cerebro",
                "sedes": [
                  "C"
                ],
                "cups": "883101"
              },
              {
                "name": "Columna cervical",
                "sedes": [
                  "C"
                ],
                "cups": "883210"
              },
              {
                "name": "Columna torácica",
                "sedes": [
                  "C"
                ],
                "cups": "883220"
              },
              {
                "name": "Columna lumbosacra",
                "sedes": [
                  "C"
                ],
                "cups": "883230"
              },
              {
                "name": "Abdomen",
                "sedes": [
                  "C"
                ],
                "cups": "883401"
              },
              {
                "name": "Pelvis",
                "sedes": [
                  "C"
                ],
                "cups": "883440"
              },
              {
                "name": "Vías biliares (colangiorresonancia)",
                "sedes": [
                  "C"
                ],
                "cups": "883434"
              },
              {
                "name": "Corazón",
                "sedes": [
                  "C"
                ],
                "cups": "883321"
              },
              {
                "name": "Articulaciones de miembro superior",
                "sedes": [
                  "C"
                ],
                "cups": "883512"
              },
              {
                "name": "Articulaciones de miembro inferior",
                "sedes": [
                  "C"
                ],
                "cups": "883522"
              },
              {
                "name": "Con angiografía",
                "sedes": [
                  "C"
                ],
                "cups": "883909"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "eden",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "activity",
    "code": "DX-09",
    "badge": "Caobos",
    "title": "Densitometría ósea",
    "subtitle": "1 estudio · Caobos",
    "summary": "Catálogo de estudios frecuentes de Densitometría ósea con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Densitometría ósea (1 estudio)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Osteodensitometría por absorción dual",
                "sedes": [
                  "C"
                ],
                "cups": "886012"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ecni",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "heart-pulse",
    "code": "DX-10",
    "badge": "Caobos, Comuneros, Popular",
    "title": "Cardiología no invasiva",
    "subtitle": "8 estudios · Caobos, Comuneros, Popular",
    "summary": "Catálogo de estudios frecuentes de Cardiología no invasiva con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Cardiología no invasiva (8 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Electrocardiograma",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "895101"
              },
              {
                "name": "Holter de 24 horas",
                "sedes": [
                  "C",
                  "A"
                ],
                "cups": "895001"
              },
              {
                "name": "Ecocardiograma transtorácico",
                "sedes": [
                  "C"
                ],
                "cups": "881202"
              },
              {
                "name": "Ecocardiograma transesofágico",
                "sedes": [
                  "C"
                ],
                "cups": "881205"
              },
              {
                "name": "Ecocardiograma de estrés",
                "sedes": [
                  "C"
                ],
                "cups": "881210"
              },
              {
                "name": "Prueba de esfuerzo",
                "sedes": [
                  "C"
                ],
                "cups": "894102"
              },
              {
                "name": "Monitoreo ambulatorio de presión arterial",
                "sedes": [
                  "C"
                ],
                "cups": "895004"
              },
              {
                "name": "Mesa basculante",
                "sedes": [
                  "C"
                ],
                "cups": "895003"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "evas",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "activity",
    "code": "DX-11",
    "badge": "Caobos",
    "title": "Estudios vasculares",
    "subtitle": "5 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Estudios vasculares con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Estudios vasculares (5 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Pletismografía arterial de miembros superiores",
                "sedes": [
                  "C"
                ],
                "cups": "882305"
              },
              {
                "name": "Pletismografía arterial de miembros inferiores",
                "sedes": [
                  "C"
                ],
                "cups": "882325"
              },
              {
                "name": "Pletismografía venosa de miembros superiores",
                "sedes": [
                  "C"
                ],
                "cups": "882306"
              },
              {
                "name": "Pletismografía venosa de miembros inferiores",
                "sedes": [
                  "C"
                ],
                "cups": "882326"
              },
              {
                "name": "Presiones segmentarias e índices arteriales",
                "sedes": [
                  "C"
                ],
                "cups": "882390"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "eend",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "microscope",
    "code": "DX-12",
    "badge": "Caobos",
    "title": "Endoscopia digestiva",
    "subtitle": "2 estudios · Caobos",
    "summary": "Catálogo de estudios frecuentes de Endoscopia digestiva con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Endoscopia digestiva (2 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Endoscopia digestiva alta",
                "sedes": [
                  "C"
                ],
                "cups": "441302"
              },
              {
                "name": "Colonoscopia total",
                "sedes": [
                  "C"
                ],
                "cups": "452305"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ehmd",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "heart-pulse",
    "code": "DX-13",
    "badge": "Hemodinamia",
    "title": "Hemodinamia",
    "subtitle": "6 estudios · Hemodinamia",
    "summary": "Catálogo de estudios frecuentes de Hemodinamia con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "U"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Hemodinamia (6 estudios frecuentes)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Angioplastia coronaria de uno o dos vasos",
                "sedes": [
                  "U"
                ],
                "cups": "360101"
              },
              {
                "name": "Reemplazo percutáneo de válvula aórtica",
                "sedes": [
                  "U"
                ],
                "cups": "352103"
              },
              {
                "name": "Estudio electrofisiológico cardíaco derecho",
                "sedes": [
                  "U"
                ],
                "cups": "372101"
              },
              {
                "name": "Ablación cardíaca focal percutánea",
                "sedes": [
                  "U"
                ],
                "cups": "373406"
              },
              {
                "name": "Implante de marcapasos unicameral",
                "sedes": [
                  "U"
                ],
                "cups": "378201"
              },
              {
                "name": "Implante de marcapasos bicameral",
                "sedes": [
                  "U"
                ],
                "cups": "378301"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "elbc",
    "parentId": "fe",
    "level": 3,
    "theme": "studies",
    "icon": "flask",
    "code": "DX-14",
    "badge": "Caobos, Comuneros, Popular",
    "title": "Laboratorio clínico",
    "subtitle": "1 estudio · Caobos, Comuneros, Popular",
    "summary": "Catálogo de estudios frecuentes de Laboratorio clínico con sedes habilitadas y códigos CUPS de referencia.",
    "availableSedes": [
      "C",
      "A",
      "P"
    ],
    "opensStageOnClick": true,
    "externalPortfolioUrl": "https://ecoimagensalud.com/portafolio/",
    "detailBlocks": [
      {
        "kind": "step",
        "stepNumber": 1,
        "title": "Laboratorio clínico (1 estudio)",
        "description": "Remisión directa por EPS o por medicina especializada. Haz clic en cualquier código CUPS para ver su descripción oficial según la Resolución 2706 de 2025.",
        "serviceGroups": [
          {
            "items": [
              {
                "name": "Exámenes de laboratorio",
                "sedes": [
                  "C",
                  "A",
                  "P"
                ],
                "cups": "según estudio"
              }
            ]
          }
        ]
      }
    ]
  }
],
};
