import type { CupsEntry } from '../contracts/flowchart.contract';

/**
 * Directorio oficial de códigos CUPS (Resolución 2706 de 2025)
 * Extraído íntegramente del Flujograma oficial de Ecoimagen Salud SAS.
 */
export const CUPS_BY_SERVICE: Readonly<Record<string, string>> = {
  "Medicina del deporte": "890261",
  "Cirugía vascular": "890240",
  "Radiología": "890286",
  "Ortopedia": "890280",
  "Neurología": "890274",
  "Neurocirugía": "890273",
  "Dermatología": "890242",
  "Cirugía pediátrica": "890238",
  "Medicina alternativa": "por validar",
  "Valoración por neurología": "890274",
  "Valoración por neurocirugía": "890273",
  "Espacio de preguntas con enfermería": "990204",
  "Consulta prioritaria particular": "890201",
  "Glucosa, curva de tolerancia": "903844",
  "Prueba no treponémica manual": "906915",
  "Ecografía obstétrica con detalle anatómico": "881437",
  "Cultivo rectovaginal para estreptococo del grupo B": "901217",
  "Control por ginecología y obstetricia": "890350",
  "Control por enfermería": "890305",
  "COVID-19": "por validar",
  "Influenza estacional": "993510",
  "Tdap (tétanos, difteria y tos ferina acelular)": "993122",
  "Virus sincitial respiratorio": "por validar",
  "Doppler de arterias uterinas": "por validar",
  "Perfil biofísico": "881434",
  "Cervicometría": "por validar",
  "Consulta de primera vez por especialidad médica": "890202",
  "Curso psicoprofiláctico": "990104 o 990113",
  "Asesoría en lactancia materna": "990204 o 990223",
  "Consulta del recién nacido por pediatría": "890283",
  "Factor Rh": "911015 o 911016",
  "Vacunación contra rubéola (doble o triple viral)": "993520 o 993522",
  "Vacunación contra varicela": "993509",
  "ADN para VPH": "908890",
  "Hemoclasificación del sistema ABO directa": "911017 o 911018",
  "Rubéola IgG": "906241 o 906242",
  "Varicela zóster IgG": "906247",
  "Prueba rápida treponémica para sífilis": "906039",
  "Hemoclasificación globular": "911017 o 911018",
  "Prueba no treponémica": "906915",
  "Hemoparásitos en gota gruesa": "902214",
  "Trypanosoma cruzi IgG": "906131",
  "Antígeno de superficie de hepatitis B (AgHBs)": "906317",
  "Glicemia en ayunas": "903841",
  "Toxoplasma gondii IgG": "906127 o 906128",
  "Toxoplasma gondii IgM": "906129 o 906130",
  "Citología": "892901, 898015 o 898016",
  "Ecografía obstétrica transvaginal": "881432",
  "Ecografía obstétrica con translucencia nucal": "881436",
  "TSH": "904902 o 904904",
  "Colesterol total": "903818",
  "LDL": "903817 o 903816",
  "HDL": "903815",
  "Glucosa en suero": "903841",
  "Hemoglobina glicosilada": "903426 o 903427",
  "Creatinina en suero": "903895",
  "Transaminasas glutámico pirúvica y oxalacética": "903866, 903867",
  "Creatinina en orina parcial": "903876",
  "Microalbuminuria": "903026 o 903028",
  "Sodio en suero": "903864",
  "Potasio en suero": "903859",
  "Ácido úrico en suero": "903801",
  "Hemograma V": "902227",
  "Endocrinología": "890244",
  "Nefrología": "890268",
  "Control por medicina general": "890301",
  "Control por medicina familiar": "890363",
  "Control por medicina interna": "890366",
  "Ambulancia básica": "601T02",
  "Ambulancia medicalizada": "602T02",
  "Ecocardiograma transesofágico": "881205",
  "Ecocardiograma de estrés": "881210",
  "Prueba de esfuerzo": "894102",
  "Mesa basculante": "895003",
  "Rayos X especializados": "según estudio",
  "Densitometría ósea": "886012",
  "Angioplastia coronaria de uno o dos vasos": "360101",
  "Reemplazo percutáneo de válvula aórtica": "352103",
  "Estudio electrofisiológico cardíaco": "372101",
  "Ablación cardíaca focal percutánea": "373406",
  "Implante de marcapasos": "378201 o 378301",
  "Medicina general": "890201",
  "Medicina familiar": "890263",
  "Pediatría": "890283",
  "Enfermería": "890205",
  "Odontología": "890203",
  "Salud bucal por odontología": "890203",
  "Nutrición": "890206",
  "Psicología": "890208",
  "Neuropsicología": "940701",
  "Trabajo social": "890209",
  "Fisioterapia": "890211",
  "Fonoaudiología": "890210",
  "Terapia ocupacional": "890213",
  "Medicina interna": "890266",
  "Valoración por medicina interna": "890266",
  "Psiquiatría": "890284",
  "Ginecología y obstetricia": "890250",
  "Ginecología": "890250",
  "Urología": "890294",
  "Valoración por urología": "890294",
  "Gastroenterología": "890246",
  "Valoración por gastroenterología": "890246",
  "Cardiología": "890228",
  "Valoración por cardiología": "890228",
  "Mastología": "890255",
  "Medicina de dolor y cuidado paliativo": "890243",
  "Hemograma": "902210",
  "Tamizaje para anemia (hemograma)": "902210",
  "Creatinina": "903895",
  "BUN": "903856",
  "Uroanálisis": "907106",
  "Gram de orina": "901107",
  "PCR": "906913 o 906914",
  "Urocultivo": "901236 o 901235",
  "Dímero D": "902104",
  "Coproscópico": "907004",
  "Transaminasas": "903867, 903866",
  "Fosfatasa alcalina": "903833",
  "Bilirrubinas": "903809",
  "Tiempos de coagulación": "902045, 902049",
  "Troponina": "903437 o 903439",
  "Glicemia": "903841",
  "Colesterol total, HDL y LDL": "903818, 903815, 903817 o 903816",
  "Triglicéridos": "903868",
  "Prueba rápida treponémica": "906039",
  "Prueba rápida para VIH": "906249",
  "Prueba rápida para hepatitis B y C": "906317, 906225",
  "Prueba de embarazo": "904508",
  "Ecografía renal y de vías urinarias": "881332",
  "Radiografía de tórax": "871121",
  "Ecografía de abdomen total": "881302",
  "TAC de tórax de alta resolución": "879304",
  "AngioTAC": "879901",
  "TAC de abdomen contrastado": "879420",
  "TAC de cráneo": "879111",
  "Resonancia de cerebro simple o contrastada": "883101",
  "Electrocardiograma": "895101",
  "Ecocardiograma transtorácico": "881202",
  "Holter de 24 horas": "895001",
  "Monitoreo ambulatorio de presión arterial": "895004",
  "Esofagogastroduodenoscopia": "441302",
  "Endoscopia": "441302",
  "Colonoscopia": "452305",
  "Canalización con líquidos": "389301, 991801",
  "Observación": "por validar",
  "Vacunación": "según vacuna",
  "Asesoría en anticoncepción": "con la consulta",
  "Tacto rectal": "con la consulta",
  "Próstata: tacto rectal": "con la consulta",
  "Mamografía": "876802",
  "Mama: mamografía": "876802",
  "PSA": "906610",
  "Próstata: PSA": "906610",
  "Cuello uterino: citología": "892901, 898015 o 898016",
  "Cuello uterino: ADN para VPH o citología": "908890 o 892901, 898015 o 898016",
  "Cuello uterino: ADN para VPH o citología, según corresponda": "908890 o 892901, 898015 o 898016",
  "ADN para VPH o citología, según corresponda": "908890 o 892901, 898015 o 898016",
  "Tamizaje de cuello uterino": "908890 o 892901, 898015 o 898016",
  "Sangre oculta en materia fecal por inmunohistoquímica": "907009",
  "Colon: sangre oculta en materia fecal por inmunohistoquímica": "907009",
  "Reporte de patología": "898101",
  "Colposcopia": "702203",
  "Rayos X": "según estudio",
  "Ecografía": "según estudio",
  "Tomografía": "según estudio",
  "Resonancia": "según estudio",
  "Exámenes de laboratorio": "según estudio",
  "Procedimientos de intervención": "según estudio",
  "Traslado en ambulancia básica": "601T02",
  "Traslado en ambulancia medicalizada": "602T02",
  "Hemodinamia: arteriografía coronaria": "876120",
  "Hemodinamia: arteriografía coronaria con cateterismo izquierdo": "876122"
};

export const CUPS_OFFICIAL_DESCRIPTIONS: Readonly<Record<string, string>> = {
  "352103": "Reemplazo de la válvula aórtica vía percutánea (endovascular)",
  "360101": "Angioplastia coronaria percutánea (endovascular) uno o dos vasos",
  "372101": "Estudio electrofisiológico cardíaco convencional del lado derecho del corazón vía percutánea (endovascular)",
  "373406": "Ablación de lesión o tejido cardíaco focal percutánea (endovascular)",
  "378201": "Inserción (implantación) de marcapasos unicameral",
  "378301": "Inserción (implantación) de marcapasos bicameral",
  "389301": "Cateterismo o canalización de vena",
  "441302": "Esofagogastroduodenoscopia (EGD) con o sin biopsia",
  "452305": "Colonoscopia total con o sin biopsia",
  "702203": "Colposcopia",
  "751101": "Amniocentesis diagnóstica",
  "851101": "Biopsia por punción con aguja fina de mama",
  "851102": "Biopsia de mama con aguja (trucut)",
  "870001": "Radiografía de cráneo simple",
  "871010": "Radiografía de columna cervical",
  "871020": "Radiografía de columna torácica",
  "871040": "Radiografía de columna lumbosacra",
  "871060": "Radiografía de columna vertebral total",
  "871091": "Radiografía de articulaciones sacroilíacas",
  "871121": "Radiografía de tórax (P.A. o A.P. y lateral, decúbito lateral, oblicuas o lateral)",
  "872002": "Radiografía de abdomen simple",
  "872101": "Radiografía de tránsito intestinal convencional",
  "873204": "Radiografía de hombro",
  "873205": "Radiografía de codo",
  "873206": "Radiografía de puño o muñeca",
  "873210": "Radiografía de mano",
  "873333": "Radiografía de pie (AP, lateral y oblicua)",
  "873411": "Radiografía de cadera o articulación coxo-femoral (AP, lateral)",
  "873420": "Radiografía de rodilla (AP, lateral)",
  "873431": "Radiografía de tobillo (AP, lateral y rotación interna)",
  "874910": "Faringografía o esofagograma (estudio de la deglución)",
  "876120": "Arteriografía coronaria",
  "876122": "Arteriografía coronaria con cateterismo izquierdo",
  "876802": "Mamografía bilateral",
  "877602": "Colangiografía por tubo o catéter en la vía biliar",
  "877815": "Pielografía retrógrada o anterógrada",
  "877851": "Cistografía con proyecciones oblicuas",
  "877861": "Uretrocistografía",
  "879111": "Tomografía computada de cráneo simple",
  "879112": "Tomografía computada de cráneo con contraste",
  "879131": "Tomografía computada de senos paranasales o cara",
  "879161": "Tomografía computada de cuello",
  "879201": "Tomografía computada de columna segmentos cervical, torácico, lumbar o sacro, por cada nivel (tres espacios)",
  "879301": "Tomografía computada de tórax",
  "879304": "Tomografía computada de tórax de alta resolución (TCAR)",
  "879410": "Tomografía computada de abdomen superior",
  "879420": "Tomografía computada de abdomen y pelvis (abdomen total)",
  "879430": "Tomografía computada de vías urinarias (UROTC)",
  "879510": "Tomografía computada de miembros superiores y articulaciones",
  "879520": "Tomografía computada de miembros inferiores y articulaciones",
  "879901": "Tomografía computada de vasos",
  "881132": "Ecografía de cuello",
  "881141": "Ecografía de tiroides con transductor de 7 MHz o más",
  "881201": "Ecografía de mama, con transductor de 7 MHz o más",
  "881202": "Ecocardiograma transtorácico",
  "881205": "Ecocardiograma transesofágico",
  "881210": "Ecocardiograma de stress con prueba de esfuerzo o con prueba farmacológica",
  "881301": "Ecografía de tejidos blandos de pared abdominal y de pelvis",
  "881302": "Ecografía de abdomen total",
  "881305": "Ecografía de abdomen superior",
  "881306": "Ecografía de hígado, páncreas, vía biliar y vesícula",
  "881332": "Ecografía de vías urinarias (riñones, vejiga y próstata transabdominal)",
  "881401": "Ecografía pélvica ginecológica transvaginal",
  "881402": "Ecografía pélvica ginecológica transabdominal",
  "881431": "Ecografía obstétrica transabdominal",
  "881432": "Ecografía obstétrica transvaginal",
  "881434": "Perfil biofísico",
  "881436": "Ecografía obstétrica con translucencia nucal",
  "881437": "Ecografía obstétrica con detalle anatómico",
  "881438": "Ecocardiografía fetal",
  "881439": "Neurosonografía fetal",
  "881501": "Ecografía de próstata transabdominal",
  "881502": "Ecografía de próstata transrectal",
  "881510": "Ecografía testicular con transductor de 7 MHz o más",
  "881511": "Ecografía testicular con análisis Doppler",
  "881601": "Ecografía de tejidos blandos en las extremidades superiores con transductor de 7 MHz o más",
  "881602": "Ecografía de tejidos blandos en las extremidades inferiores con transductor de 7 MHz o más",
  "881610": "Ecografía articular de hombro",
  "881620": "Ecografía articular de rodilla",
  "882103": "Ecografía Doppler transcraneal",
  "882112": "Ecografía Doppler de vasos del cuello",
  "882212": "Ecografía Doppler de aorta abdominal",
  "882222": "Ecografía Doppler de arterias renales",
  "882296": "Ecografía Doppler con evaluación de flujo sanguíneo en hipertensión portal",
  "882298": "Ecografía Doppler obstétrica con evaluación de circulación placentaria",
  "882305": "Pletismografía de vasos arteriales en miembros superiores",
  "882306": "Pletismografía de vasos venosos en miembros superiores",
  "882307": "Ecografía Doppler de vasos arteriales de miembros superiores",
  "882308": "Ecografía Doppler de vasos arteriales de miembros inferiores",
  "882309": "Ecografía Doppler de vasos venosos de miembros superiores",
  "882317": "Ecografía Doppler de vasos venosos de miembros inferiores",
  "882325": "Pletismografía de vasos arteriales en miembros inferiores",
  "882326": "Pletismografía de vasos venosos en miembros inferiores",
  "882390": "Medición de presiones segmentarias e índices arteriales con Doppler (incluye índice tobillo brazo basal)",
  "883101": "Resonancia magnética de cerebro",
  "883210": "Resonancia magnética de columna cervical simple",
  "883220": "Resonancia magnética de columna torácica simple",
  "883230": "Resonancia magnética de columna lumbosacra simple",
  "883321": "Resonancia magnética de corazón con valoración de la morfología (caracterización tisular)",
  "883351": "Resonancia magnética de mama",
  "883401": "Resonancia magnética de abdomen",
  "883434": "Colangiorresonancia",
  "883440": "Resonancia magnética de pelvis",
  "883512": "Resonancia magnética de articulaciones de miembro superior (específico)",
  "883522": "Resonancia magnética de articulaciones de miembro inferior (específico)",
  "883909": "Resonancia magnética con angiografía",
  "886012": "Osteodensitometría por absorción dual",
  "890201": "Consulta de primera vez por medicina general",
  "890202": "Consulta de primera vez por otras especialidades médicas",
  "890203": "Consulta de primera vez por odontología general",
  "890205": "Consulta de primera vez por enfermería",
  "890206": "Consulta de primera vez por nutrición y dietética",
  "890208": "Consulta de primera vez por psicología",
  "890209": "Consulta de primera vez por trabajo social",
  "890210": "Consulta de primera vez por fonoaudiología",
  "890211": "Consulta de primera vez por fisioterapia",
  "890213": "Consulta de primera vez por terapia ocupacional",
  "890228": "Consulta de primera vez por especialista en cardiología",
  "890238": "Consulta de primera vez por especialista en cirugía pediátrica",
  "890240": "Consulta de primera vez por especialista en cirugía vascular",
  "890242": "Consulta de primera vez por especialista en dermatología",
  "890243": "Consulta de primera vez por especialista en dolor y cuidados paliativos",
  "890244": "Consulta de primera vez por especialista en endocrinología",
  "890246": "Consulta de primera vez por especialista en gastroenterología",
  "890250": "Consulta de primera vez por especialista en ginecología y obstetricia",
  "890255": "Consulta de primera vez por especialista en mastología",
  "890257": "Consulta de primera vez por especialista en medicina alternativa (ayurveda)",
  "890258": "Consulta de primera vez por especialista en medicina alternativa (homeopática)",
  "890259": "Consulta de primera vez por especialista en medicina alternativa (medicina tradicional china)",
  "890260": "Consulta de primera vez por especialista en medicina alternativa (naturopatía)",
  "890261": "Consulta de primera vez por especialista en medicina del deporte",
  "890263": "Consulta de primera vez por especialista en medicina familiar",
  "890266": "Consulta de primera vez por especialista en medicina interna",
  "890268": "Consulta de primera vez por especialista en nefrología",
  "890273": "Consulta de primera vez por especialista en neurocirugía",
  "890274": "Consulta de primera vez por especialista en neurología",
  "890280": "Consulta de primera vez por especialista en ortopedia y traumatología",
  "890283": "Consulta de primera vez por especialista en pediatría",
  "890284": "Consulta de primera vez por especialista en psiquiatría",
  "890286": "Consulta de primera vez por especialista en radiología e imágenes diagnósticas",
  "890294": "Consulta de primera vez por especialista en urología",
  "890295": "Consulta de primera vez por especialista en medicina alternativa (osteopática)",
  "890296": "Consulta de primera vez por especialista en medicina alternativa (neuralterapéutica)",
  "890301": "Consulta de control o de seguimiento por medicina general",
  "890305": "Consulta de control o de seguimiento por enfermería",
  "890350": "Consulta de control o de seguimiento por especialista en ginecología y obstetricia",
  "890363": "Consulta de control o de seguimiento por especialista en medicina familiar",
  "890366": "Consulta de control o de seguimiento por especialista en medicina interna",
  "892901": "Toma no quirúrgica de muestra o tejido cervicovaginal para estudio citológico",
  "894102": "Prueba de esfuerzo cardiovascular",
  "895001": "Monitoreo electrocardiográfico continuo (Holter)",
  "895003": "Prueba de mesa basculante",
  "895004": "Monitoreo ambulatorio de presión arterial sistémica",
  "895101": "Electrocardiograma de ritmo o de superficie",
  "898015": "Estudio anatomopatológico básico en citología cervicovaginal manual",
  "898016": "Estudio anatomopatológico básico en citología cervicovaginal semiautomatizado o automatizado",
  "898101": "Estudio de coloración básica en biopsia",
  "901107": "Coloración Gram y lectura para cualquier muestra",
  "901217": "Cultivo para microorganismos en cualquier muestra diferente a médula ósea, orina y heces",
  "901235": "Urocultivo (antibiograma de disco)",
  "901236": "Urocultivo (antibiograma concentración mínima inhibitoria automatizado)",
  "902045": "Tiempo de protrombina (TP)",
  "902049": "Tiempo de tromboplastina parcial (TTP)",
  "902104": "Dímero D automatizado",
  "902210": "Hemograma IV automatizado",
  "902214": "Hemoparásitos extendido de gota gruesa",
  "902227": "Hemograma V",
  "903026": "Microalbuminuria automatizada en orina parcial",
  "903028": "Microalbuminuria semiautomatizada",
  "903426": "Hemoglobina glicosilada automatizada",
  "903427": "Hemoglobina glicosilada manual o semiautomatizada",
  "903437": "Troponina I cuantitativa",
  "903439": "Troponina T cuantitativa",
  "903801": "Ácido úrico en suero u otros fluidos",
  "903809": "Bilirrubinas total y directa",
  "903815": "Colesterol de alta densidad",
  "903816": "Colesterol de baja densidad semiautomatizado",
  "903817": "Colesterol de baja densidad (LDL) automatizado",
  "903818": "Colesterol total",
  "903833": "Fosfatasa alcalina",
  "903841": "Glucosa en suero u otro fluido diferente a orina",
  "903844": "Glucosa curva de tolerancia",
  "903856": "Nitrógeno ureico",
  "903859": "Potasio en suero u otros fluidos",
  "903864": "Sodio en suero u otros fluidos",
  "903866": "Transaminasa glutámico-pirúvica (alanino amino transferasa)",
  "903867": "Transaminasa glutámico oxalacética (aspartato amino transferasa)",
  "903868": "Triglicéridos",
  "903876": "Creatinina en orina parcial",
  "903895": "Creatinina en suero u otros fluidos",
  "904508": "Gonadotropina coriónica subunidad beta cualitativa, prueba de embarazo en orina o suero",
  "904902": "Hormona estimulante del tiroides",
  "904904": "Hormona estimulante del tiroides ultrasensible",
  "906039": "Treponema pallidum anticuerpos (prueba treponémica) manual, semiautomatizada o automatizada",
  "906127": "Toxoplasma gondii anticuerpos IgG automatizado",
  "906128": "Toxoplasma gondii anticuerpos IgG manual o semiautomatizado",
  "906129": "Toxoplasma gondii anticuerpos IgM automatizado",
  "906130": "Toxoplasma gondii anticuerpos IgM manual o semiautomatizado",
  "906131": "Trypanosoma cruzi anticuerpos IgG semiautomatizado o automatizado",
  "906225": "Hepatitis C anticuerpo semiautomatizado o automatizado",
  "906241": "Rubéola anticuerpos IgG automatizado",
  "906242": "Rubéola anticuerpos IgG semiautomatizado",
  "906247": "Varicela zóster anticuerpos IgG semiautomatizado o automatizado",
  "906249": "Virus de inmunodeficiencia humana 1 y 2 anticuerpos",
  "906317": "Hepatitis B antígeno de superficie (Ag HBs)",
  "906610": "Antígeno específico de próstata semiautomatizado o automatizado",
  "906913": "Proteína C reactiva alta precisión automatizado",
  "906914": "Proteína C reactiva manual o semiautomatizado",
  "906915": "Prueba no treponémica manual",
  "907004": "Coproscópico",
  "907009": "Sangre oculta en materia fecal (determinación de hemoglobina humana específica)",
  "907106": "Uroanálisis",
  "908890": "Detección virus del papiloma humano por pruebas moleculares (específico)",
  "911015": "Hemoclasificación sistema Rh (antígeno Rh D) por microtécnica",
  "911016": "Hemoclasificación sistema Rh (antígeno Rh D) en tubo",
  "911017": "Hemoclasificación sistema ABO directa (hemoclasificación globular) por microtécnica",
  "911018": "Hemoclasificación sistema ABO directa (hemoclasificación globular) en tubo",
  "921402": "Tomografía por emisión de positrones (PET-TC) con 18-flúor",
  "921405": "Tomografía por emisión de positrones (PET-TC) con PSMA",
  "940701": "Administración (aplicación) de prueba neuropsicológica (cualquier tipo) (cada una)",
  "990104": "Educación grupal en salud, por enfermería",
  "990113": "Educación grupal en salud, por equipo interdisciplinario",
  "990204": "Educación individual en salud, por enfermería",
  "990223": "Educación individual en salud, por equipo interdisciplinario y comunicación en población de mujeres gestantes y lactantes",
  "991801": "Infusión o administración de soluciones de líquidos y electrolitos",
  "993122": "Vacunación combinada contra difteria, tétanos y tos ferina (DPT)",
  "993509": "Vacunación contra varicela",
  "993510": "Vacunación contra influenza",
  "993520": "Vacunación combinada contra sarampión y rubéola (SR) (doble viral)",
  "993522": "Vacunación combinada contra sarampión, parotiditis y rubéola (SRP) (triple viral)",
  "601T02": "Traslado asistencial básico terrestre secundario",
  "602T02": "Traslado asistencial medicalizado terrestre secundario"
};

export const CUPS_DIRECTORY: readonly CupsEntry[] = [
  {
    "code": "352103",
    "description": "Reemplazo de la válvula aórtica vía percutánea (endovascular)"
  },
  {
    "code": "360101",
    "description": "Angioplastia coronaria percutánea (endovascular) uno o dos vasos"
  },
  {
    "code": "372101",
    "description": "Estudio electrofisiológico cardíaco convencional del lado derecho del corazón vía percutánea (endovascular)"
  },
  {
    "code": "373406",
    "description": "Ablación de lesión o tejido cardíaco focal percutánea (endovascular)"
  },
  {
    "code": "378201",
    "description": "Inserción (implantación) de marcapasos unicameral"
  },
  {
    "code": "378301",
    "description": "Inserción (implantación) de marcapasos bicameral"
  },
  {
    "code": "389301",
    "description": "Cateterismo o canalización de vena"
  },
  {
    "code": "441302",
    "description": "Esofagogastroduodenoscopia (EGD) con o sin biopsia"
  },
  {
    "code": "452305",
    "description": "Colonoscopia total con o sin biopsia"
  },
  {
    "code": "601T02",
    "description": "Traslado asistencial básico terrestre secundario"
  },
  {
    "code": "602T02",
    "description": "Traslado asistencial medicalizado terrestre secundario"
  },
  {
    "code": "702203",
    "description": "Colposcopia"
  },
  {
    "code": "751101",
    "description": "Amniocentesis diagnóstica"
  },
  {
    "code": "851101",
    "description": "Biopsia por punción con aguja fina de mama"
  },
  {
    "code": "851102",
    "description": "Biopsia de mama con aguja (trucut)"
  },
  {
    "code": "870001",
    "description": "Radiografía de cráneo simple"
  },
  {
    "code": "871010",
    "description": "Radiografía de columna cervical"
  },
  {
    "code": "871020",
    "description": "Radiografía de columna torácica"
  },
  {
    "code": "871040",
    "description": "Radiografía de columna lumbosacra"
  },
  {
    "code": "871060",
    "description": "Radiografía de columna vertebral total"
  },
  {
    "code": "871091",
    "description": "Radiografía de articulaciones sacroilíacas"
  },
  {
    "code": "871121",
    "description": "Radiografía de tórax (P.A. o A.P. y lateral, decúbito lateral, oblicuas o lateral)"
  },
  {
    "code": "872002",
    "description": "Radiografía de abdomen simple"
  },
  {
    "code": "872101",
    "description": "Radiografía de tránsito intestinal convencional"
  },
  {
    "code": "873204",
    "description": "Radiografía de hombro"
  },
  {
    "code": "873205",
    "description": "Radiografía de codo"
  },
  {
    "code": "873206",
    "description": "Radiografía de puño o muñeca"
  },
  {
    "code": "873210",
    "description": "Radiografía de mano"
  },
  {
    "code": "873333",
    "description": "Radiografía de pie (AP, lateral y oblicua)"
  },
  {
    "code": "873411",
    "description": "Radiografía de cadera o articulación coxo-femoral (AP, lateral)"
  },
  {
    "code": "873420",
    "description": "Radiografía de rodilla (AP, lateral)"
  },
  {
    "code": "873431",
    "description": "Radiografía de tobillo (AP, lateral y rotación interna)"
  },
  {
    "code": "874910",
    "description": "Faringografía o esofagograma (estudio de la deglución)"
  },
  {
    "code": "876120",
    "description": "Arteriografía coronaria"
  },
  {
    "code": "876122",
    "description": "Arteriografía coronaria con cateterismo izquierdo"
  },
  {
    "code": "876802",
    "description": "Mamografía bilateral"
  },
  {
    "code": "877602",
    "description": "Colangiografía por tubo o catéter en la vía biliar"
  },
  {
    "code": "877815",
    "description": "Pielografía retrógrada o anterógrada"
  },
  {
    "code": "877851",
    "description": "Cistografía con proyecciones oblicuas"
  },
  {
    "code": "877861",
    "description": "Uretrocistografía"
  },
  {
    "code": "879111",
    "description": "Tomografía computada de cráneo simple"
  },
  {
    "code": "879112",
    "description": "Tomografía computada de cráneo con contraste"
  },
  {
    "code": "879131",
    "description": "Tomografía computada de senos paranasales o cara"
  },
  {
    "code": "879161",
    "description": "Tomografía computada de cuello"
  },
  {
    "code": "879201",
    "description": "Tomografía computada de columna segmentos cervical, torácico, lumbar o sacro, por cada nivel (tres espacios)"
  },
  {
    "code": "879301",
    "description": "Tomografía computada de tórax"
  },
  {
    "code": "879304",
    "description": "Tomografía computada de tórax de alta resolución (TCAR)"
  },
  {
    "code": "879410",
    "description": "Tomografía computada de abdomen superior"
  },
  {
    "code": "879420",
    "description": "Tomografía computada de abdomen y pelvis (abdomen total)"
  },
  {
    "code": "879430",
    "description": "Tomografía computada de vías urinarias (UROTC)"
  },
  {
    "code": "879510",
    "description": "Tomografía computada de miembros superiores y articulaciones"
  },
  {
    "code": "879520",
    "description": "Tomografía computada de miembros inferiores y articulaciones"
  },
  {
    "code": "879901",
    "description": "Tomografía computada de vasos"
  },
  {
    "code": "881132",
    "description": "Ecografía de cuello"
  },
  {
    "code": "881141",
    "description": "Ecografía de tiroides con transductor de 7 MHz o más"
  },
  {
    "code": "881201",
    "description": "Ecografía de mama, con transductor de 7 MHz o más"
  },
  {
    "code": "881202",
    "description": "Ecocardiograma transtorácico"
  },
  {
    "code": "881205",
    "description": "Ecocardiograma transesofágico"
  },
  {
    "code": "881210",
    "description": "Ecocardiograma de stress con prueba de esfuerzo o con prueba farmacológica"
  },
  {
    "code": "881301",
    "description": "Ecografía de tejidos blandos de pared abdominal y de pelvis"
  },
  {
    "code": "881302",
    "description": "Ecografía de abdomen total"
  },
  {
    "code": "881305",
    "description": "Ecografía de abdomen superior"
  },
  {
    "code": "881306",
    "description": "Ecografía de hígado, páncreas, vía biliar y vesícula"
  },
  {
    "code": "881332",
    "description": "Ecografía de vías urinarias (riñones, vejiga y próstata transabdominal)"
  },
  {
    "code": "881401",
    "description": "Ecografía pélvica ginecológica transvaginal"
  },
  {
    "code": "881402",
    "description": "Ecografía pélvica ginecológica transabdominal"
  },
  {
    "code": "881431",
    "description": "Ecografía obstétrica transabdominal"
  },
  {
    "code": "881432",
    "description": "Ecografía obstétrica transvaginal"
  },
  {
    "code": "881434",
    "description": "Perfil biofísico"
  },
  {
    "code": "881436",
    "description": "Ecografía obstétrica con translucencia nucal"
  },
  {
    "code": "881437",
    "description": "Ecografía obstétrica con detalle anatómico"
  },
  {
    "code": "881438",
    "description": "Ecocardiografía fetal"
  },
  {
    "code": "881439",
    "description": "Neurosonografía fetal"
  },
  {
    "code": "881501",
    "description": "Ecografía de próstata transabdominal"
  },
  {
    "code": "881502",
    "description": "Ecografía de próstata transrectal"
  },
  {
    "code": "881510",
    "description": "Ecografía testicular con transductor de 7 MHz o más"
  },
  {
    "code": "881511",
    "description": "Ecografía testicular con análisis Doppler"
  },
  {
    "code": "881601",
    "description": "Ecografía de tejidos blandos en las extremidades superiores con transductor de 7 MHz o más"
  },
  {
    "code": "881602",
    "description": "Ecografía de tejidos blandos en las extremidades inferiores con transductor de 7 MHz o más"
  },
  {
    "code": "881610",
    "description": "Ecografía articular de hombro"
  },
  {
    "code": "881620",
    "description": "Ecografía articular de rodilla"
  },
  {
    "code": "882103",
    "description": "Ecografía Doppler transcraneal"
  },
  {
    "code": "882112",
    "description": "Ecografía Doppler de vasos del cuello"
  },
  {
    "code": "882212",
    "description": "Ecografía Doppler de aorta abdominal"
  },
  {
    "code": "882222",
    "description": "Ecografía Doppler de arterias renales"
  },
  {
    "code": "882296",
    "description": "Ecografía Doppler con evaluación de flujo sanguíneo en hipertensión portal"
  },
  {
    "code": "882298",
    "description": "Ecografía Doppler obstétrica con evaluación de circulación placentaria"
  },
  {
    "code": "882305",
    "description": "Pletismografía de vasos arteriales en miembros superiores"
  },
  {
    "code": "882306",
    "description": "Pletismografía de vasos venosos en miembros superiores"
  },
  {
    "code": "882307",
    "description": "Ecografía Doppler de vasos arteriales de miembros superiores"
  },
  {
    "code": "882308",
    "description": "Ecografía Doppler de vasos arteriales de miembros inferiores"
  },
  {
    "code": "882309",
    "description": "Ecografía Doppler de vasos venosos de miembros superiores"
  },
  {
    "code": "882317",
    "description": "Ecografía Doppler de vasos venosos de miembros inferiores"
  },
  {
    "code": "882325",
    "description": "Pletismografía de vasos arteriales en miembros inferiores"
  },
  {
    "code": "882326",
    "description": "Pletismografía de vasos venosos en miembros inferiores"
  },
  {
    "code": "882390",
    "description": "Medición de presiones segmentarias e índices arteriales con Doppler (incluye índice tobillo brazo basal)"
  },
  {
    "code": "883101",
    "description": "Resonancia magnética de cerebro"
  },
  {
    "code": "883210",
    "description": "Resonancia magnética de columna cervical simple"
  },
  {
    "code": "883220",
    "description": "Resonancia magnética de columna torácica simple"
  },
  {
    "code": "883230",
    "description": "Resonancia magnética de columna lumbosacra simple"
  },
  {
    "code": "883321",
    "description": "Resonancia magnética de corazón con valoración de la morfología (caracterización tisular)"
  },
  {
    "code": "883351",
    "description": "Resonancia magnética de mama"
  },
  {
    "code": "883401",
    "description": "Resonancia magnética de abdomen"
  },
  {
    "code": "883434",
    "description": "Colangiorresonancia"
  },
  {
    "code": "883440",
    "description": "Resonancia magnética de pelvis"
  },
  {
    "code": "883512",
    "description": "Resonancia magnética de articulaciones de miembro superior (específico)"
  },
  {
    "code": "883522",
    "description": "Resonancia magnética de articulaciones de miembro inferior (específico)"
  },
  {
    "code": "883909",
    "description": "Resonancia magnética con angiografía"
  },
  {
    "code": "886012",
    "description": "Osteodensitometría por absorción dual"
  },
  {
    "code": "890201",
    "description": "Consulta de primera vez por medicina general"
  },
  {
    "code": "890202",
    "description": "Consulta de primera vez por otras especialidades médicas"
  },
  {
    "code": "890203",
    "description": "Consulta de primera vez por odontología general"
  },
  {
    "code": "890205",
    "description": "Consulta de primera vez por enfermería"
  },
  {
    "code": "890206",
    "description": "Consulta de primera vez por nutrición y dietética"
  },
  {
    "code": "890208",
    "description": "Consulta de primera vez por psicología"
  },
  {
    "code": "890209",
    "description": "Consulta de primera vez por trabajo social"
  },
  {
    "code": "890210",
    "description": "Consulta de primera vez por fonoaudiología"
  },
  {
    "code": "890211",
    "description": "Consulta de primera vez por fisioterapia"
  },
  {
    "code": "890213",
    "description": "Consulta de primera vez por terapia ocupacional"
  },
  {
    "code": "890228",
    "description": "Consulta de primera vez por especialista en cardiología"
  },
  {
    "code": "890238",
    "description": "Consulta de primera vez por especialista en cirugía pediátrica"
  },
  {
    "code": "890240",
    "description": "Consulta de primera vez por especialista en cirugía vascular"
  },
  {
    "code": "890242",
    "description": "Consulta de primera vez por especialista en dermatología"
  },
  {
    "code": "890243",
    "description": "Consulta de primera vez por especialista en dolor y cuidados paliativos"
  },
  {
    "code": "890244",
    "description": "Consulta de primera vez por especialista en endocrinología"
  },
  {
    "code": "890246",
    "description": "Consulta de primera vez por especialista en gastroenterología"
  },
  {
    "code": "890250",
    "description": "Consulta de primera vez por especialista en ginecología y obstetricia"
  },
  {
    "code": "890255",
    "description": "Consulta de primera vez por especialista en mastología"
  },
  {
    "code": "890257",
    "description": "Consulta de primera vez por especialista en medicina alternativa (ayurveda)"
  },
  {
    "code": "890258",
    "description": "Consulta de primera vez por especialista en medicina alternativa (homeopática)"
  },
  {
    "code": "890259",
    "description": "Consulta de primera vez por especialista en medicina alternativa (medicina tradicional china)"
  },
  {
    "code": "890260",
    "description": "Consulta de primera vez por especialista en medicina alternativa (naturopatía)"
  },
  {
    "code": "890261",
    "description": "Consulta de primera vez por especialista en medicina del deporte"
  },
  {
    "code": "890263",
    "description": "Consulta de primera vez por especialista en medicina familiar"
  },
  {
    "code": "890266",
    "description": "Consulta de primera vez por especialista en medicina interna"
  },
  {
    "code": "890268",
    "description": "Consulta de primera vez por especialista en nefrología"
  },
  {
    "code": "890273",
    "description": "Consulta de primera vez por especialista en neurocirugía"
  },
  {
    "code": "890274",
    "description": "Consulta de primera vez por especialista en neurología"
  },
  {
    "code": "890280",
    "description": "Consulta de primera vez por especialista en ortopedia y traumatología"
  },
  {
    "code": "890283",
    "description": "Consulta de primera vez por especialista en pediatría"
  },
  {
    "code": "890284",
    "description": "Consulta de primera vez por especialista en psiquiatría"
  },
  {
    "code": "890286",
    "description": "Consulta de primera vez por especialista en radiología e imágenes diagnósticas"
  },
  {
    "code": "890294",
    "description": "Consulta de primera vez por especialista en urología"
  },
  {
    "code": "890295",
    "description": "Consulta de primera vez por especialista en medicina alternativa (osteopática)"
  },
  {
    "code": "890296",
    "description": "Consulta de primera vez por especialista en medicina alternativa (neuralterapéutica)"
  },
  {
    "code": "890301",
    "description": "Consulta de control o de seguimiento por medicina general"
  },
  {
    "code": "890305",
    "description": "Consulta de control o de seguimiento por enfermería"
  },
  {
    "code": "890350",
    "description": "Consulta de control o de seguimiento por especialista en ginecología y obstetricia"
  },
  {
    "code": "890363",
    "description": "Consulta de control o de seguimiento por especialista en medicina familiar"
  },
  {
    "code": "890366",
    "description": "Consulta de control o de seguimiento por especialista en medicina interna"
  },
  {
    "code": "892901",
    "description": "Toma no quirúrgica de muestra o tejido cervicovaginal para estudio citológico"
  },
  {
    "code": "894102",
    "description": "Prueba de esfuerzo cardiovascular"
  },
  {
    "code": "895001",
    "description": "Monitoreo electrocardiográfico continuo (Holter)"
  },
  {
    "code": "895003",
    "description": "Prueba de mesa basculante"
  },
  {
    "code": "895004",
    "description": "Monitoreo ambulatorio de presión arterial sistémica"
  },
  {
    "code": "895101",
    "description": "Electrocardiograma de ritmo o de superficie"
  },
  {
    "code": "898015",
    "description": "Estudio anatomopatológico básico en citología cervicovaginal manual"
  },
  {
    "code": "898016",
    "description": "Estudio anatomopatológico básico en citología cervicovaginal semiautomatizado o automatizado"
  },
  {
    "code": "898101",
    "description": "Estudio de coloración básica en biopsia"
  },
  {
    "code": "901107",
    "description": "Coloración Gram y lectura para cualquier muestra"
  },
  {
    "code": "901217",
    "description": "Cultivo para microorganismos en cualquier muestra diferente a médula ósea, orina y heces"
  },
  {
    "code": "901235",
    "description": "Urocultivo (antibiograma de disco)"
  },
  {
    "code": "901236",
    "description": "Urocultivo (antibiograma concentración mínima inhibitoria automatizado)"
  },
  {
    "code": "902045",
    "description": "Tiempo de protrombina (TP)"
  },
  {
    "code": "902049",
    "description": "Tiempo de tromboplastina parcial (TTP)"
  },
  {
    "code": "902104",
    "description": "Dímero D automatizado"
  },
  {
    "code": "902210",
    "description": "Hemograma IV automatizado"
  },
  {
    "code": "902214",
    "description": "Hemoparásitos extendido de gota gruesa"
  },
  {
    "code": "902227",
    "description": "Hemograma V"
  },
  {
    "code": "903026",
    "description": "Microalbuminuria automatizada en orina parcial"
  },
  {
    "code": "903028",
    "description": "Microalbuminuria semiautomatizada"
  },
  {
    "code": "903426",
    "description": "Hemoglobina glicosilada automatizada"
  },
  {
    "code": "903427",
    "description": "Hemoglobina glicosilada manual o semiautomatizada"
  },
  {
    "code": "903437",
    "description": "Troponina I cuantitativa"
  },
  {
    "code": "903439",
    "description": "Troponina T cuantitativa"
  },
  {
    "code": "903801",
    "description": "Ácido úrico en suero u otros fluidos"
  },
  {
    "code": "903809",
    "description": "Bilirrubinas total y directa"
  },
  {
    "code": "903815",
    "description": "Colesterol de alta densidad"
  },
  {
    "code": "903816",
    "description": "Colesterol de baja densidad semiautomatizado"
  },
  {
    "code": "903817",
    "description": "Colesterol de baja densidad (LDL) automatizado"
  },
  {
    "code": "903818",
    "description": "Colesterol total"
  },
  {
    "code": "903833",
    "description": "Fosfatasa alcalina"
  },
  {
    "code": "903841",
    "description": "Glucosa en suero u otro fluido diferente a orina"
  },
  {
    "code": "903844",
    "description": "Glucosa curva de tolerancia"
  },
  {
    "code": "903856",
    "description": "Nitrógeno ureico"
  },
  {
    "code": "903859",
    "description": "Potasio en suero u otros fluidos"
  },
  {
    "code": "903864",
    "description": "Sodio en suero u otros fluidos"
  },
  {
    "code": "903866",
    "description": "Transaminasa glutámico-pirúvica (alanino amino transferasa)"
  },
  {
    "code": "903867",
    "description": "Transaminasa glutámico oxalacética (aspartato amino transferasa)"
  },
  {
    "code": "903868",
    "description": "Triglicéridos"
  },
  {
    "code": "903876",
    "description": "Creatinina en orina parcial"
  },
  {
    "code": "903895",
    "description": "Creatinina en suero u otros fluidos"
  },
  {
    "code": "904508",
    "description": "Gonadotropina coriónica subunidad beta cualitativa, prueba de embarazo en orina o suero"
  },
  {
    "code": "904902",
    "description": "Hormona estimulante del tiroides"
  },
  {
    "code": "904904",
    "description": "Hormona estimulante del tiroides ultrasensible"
  },
  {
    "code": "906039",
    "description": "Treponema pallidum anticuerpos (prueba treponémica) manual, semiautomatizada o automatizada"
  },
  {
    "code": "906127",
    "description": "Toxoplasma gondii anticuerpos IgG automatizado"
  },
  {
    "code": "906128",
    "description": "Toxoplasma gondii anticuerpos IgG manual o semiautomatizado"
  },
  {
    "code": "906129",
    "description": "Toxoplasma gondii anticuerpos IgM automatizado"
  },
  {
    "code": "906130",
    "description": "Toxoplasma gondii anticuerpos IgM manual o semiautomatizado"
  },
  {
    "code": "906131",
    "description": "Trypanosoma cruzi anticuerpos IgG semiautomatizado o automatizado"
  },
  {
    "code": "906225",
    "description": "Hepatitis C anticuerpo semiautomatizado o automatizado"
  },
  {
    "code": "906241",
    "description": "Rubéola anticuerpos IgG automatizado"
  },
  {
    "code": "906242",
    "description": "Rubéola anticuerpos IgG semiautomatizado"
  },
  {
    "code": "906247",
    "description": "Varicela zóster anticuerpos IgG semiautomatizado o automatizado"
  },
  {
    "code": "906249",
    "description": "Virus de inmunodeficiencia humana 1 y 2 anticuerpos"
  },
  {
    "code": "906317",
    "description": "Hepatitis B antígeno de superficie (Ag HBs)"
  },
  {
    "code": "906610",
    "description": "Antígeno específico de próstata semiautomatizado o automatizado"
  },
  {
    "code": "906913",
    "description": "Proteína C reactiva alta precisión automatizado"
  },
  {
    "code": "906914",
    "description": "Proteína C reactiva manual o semiautomatizado"
  },
  {
    "code": "906915",
    "description": "Prueba no treponémica manual"
  },
  {
    "code": "907004",
    "description": "Coproscópico"
  },
  {
    "code": "907009",
    "description": "Sangre oculta en materia fecal (determinación de hemoglobina humana específica)"
  },
  {
    "code": "907106",
    "description": "Uroanálisis"
  },
  {
    "code": "908890",
    "description": "Detección virus del papiloma humano por pruebas moleculares (específico)"
  },
  {
    "code": "911015",
    "description": "Hemoclasificación sistema Rh (antígeno Rh D) por microtécnica"
  },
  {
    "code": "911016",
    "description": "Hemoclasificación sistema Rh (antígeno Rh D) en tubo"
  },
  {
    "code": "911017",
    "description": "Hemoclasificación sistema ABO directa (hemoclasificación globular) por microtécnica"
  },
  {
    "code": "911018",
    "description": "Hemoclasificación sistema ABO directa (hemoclasificación globular) en tubo"
  },
  {
    "code": "921402",
    "description": "Tomografía por emisión de positrones (PET-TC) con 18-flúor"
  },
  {
    "code": "921405",
    "description": "Tomografía por emisión de positrones (PET-TC) con PSMA"
  },
  {
    "code": "940701",
    "description": "Administración (aplicación) de prueba neuropsicológica (cualquier tipo) (cada una)"
  },
  {
    "code": "990104",
    "description": "Educación grupal en salud, por enfermería"
  },
  {
    "code": "990113",
    "description": "Educación grupal en salud, por equipo interdisciplinario"
  },
  {
    "code": "990204",
    "description": "Educación individual en salud, por enfermería"
  },
  {
    "code": "990223",
    "description": "Educación individual en salud, por equipo interdisciplinario y comunicación en población de mujeres gestantes y lactantes"
  },
  {
    "code": "991801",
    "description": "Infusión o administración de soluciones de líquidos y electrolitos"
  },
  {
    "code": "993122",
    "description": "Vacunación combinada contra difteria, tétanos y tos ferina (DPT)"
  },
  {
    "code": "993509",
    "description": "Vacunación contra varicela"
  },
  {
    "code": "993510",
    "description": "Vacunación contra influenza"
  },
  {
    "code": "993520",
    "description": "Vacunación combinada contra sarampión y rubéola (SR) (doble viral)"
  },
  {
    "code": "993522",
    "description": "Vacunación combinada contra sarampión, parotiditis y rubéola (SRP) (triple viral)"
  }
];

export function resolveCupsCode(serviceName: string, explicitCode?: string): string {
  return explicitCode || CUPS_BY_SERVICE[serviceName] || 'por validar';
}

export function lookupCupsDescriptions(cupsString: string): readonly CupsEntry[] {
  const matches = cupsString.match(/[0-9A-Z]{5,6}/g) ?? [];
  const seen = new Set<string>();
  const resolved: CupsEntry[] = [];
  for (const code of matches) {
    if (seen.has(code)) continue;
    const desc = CUPS_OFFICIAL_DESCRIPTIONS[code];
    if (desc) {
      seen.add(code);
      resolved.push({ code, description: desc });
    }
  }
  return resolved;
}
