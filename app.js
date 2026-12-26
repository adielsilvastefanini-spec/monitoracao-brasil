/* ==========================================================================
   APP.JS - SISTEMA DE MONITORIA E PASSAGEM DE TURNO
   Padrão: Local-First (Renderização Instantânea + Sincronização Silenciosa)
   ========================================================================== */

/* ==========================================================================
   APP.JS - SISTEMA DE MONITORIA E PASSAGEM DE TURNO
   Padrão: Local-First (Renderização Instantânea + Sincronização Silenciosa)
   ========================================================================== */

/* --------------------------------------------------------------------------
   00. DADOS PADRÃO DE BACKUP (SEUS DADOS REAIS TRATADOS)
   -------------------------------------------------------------------------- */
var dadosSitiosPadrao = {
  "AJU": {
    "ATO": ["AENA", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "BEL": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "EMBRATEL", "OI"],
    "MNT": ["SOCICAM", "LATAM BRASIL", "VIVO", "CIRION BRASIL", "OI"]
  },
  "BHZ": {
    "Contact Center": ["OI", "AeC", "TELEFONICA BRASIL", "CIRION BRASIL"]
  },
  "BNU": {
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "BPS": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI"],
    "MNT": ["SOCICAM", "CLARO", "CIRION BRASIL", "OI"]
  },
  "BSB": {
    "ATO": ["INFRAMERICA", "CIRION BRASIL", "EMBRATEL", "OI", "SITA"],
    "Loja": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "BVB": {
    "ATO": ["VINCI", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI"]
  },
  "BYO": {
    "ATO": ["GOVERNO", "CLARO", "CIRION BRASIL"]
  },
  "CAC": {
    "ATO": ["TRANSITAR", "VIVO", "CIRION BRASIL", "OI"]
  },
  "CGB": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "OI", "EMBRATEL"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "MNT": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "CGH": {
    "ATO": ["AENA", "TELEFONICA BRASIL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI", "EMBRATEL"]
  },
  "CGR": {
    "ATO": ["AENA", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "CLV": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "OI"]
  },
  "CNF": {
    "ATO": ["BH AIRPORTS", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "CPV": {
    "ATO": ["AENA", "VIVO", "CIRION BRASIL"]
  },
  "CWB": {
    "ATO": ["CCR", "CIRION BRASIL", "OI", "EMBRATEL"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "Volvo": ["VIVO", "CIRION BRASIL", "OI"]
  },
  "CXJ": {
    "ATO": ["PREFEITURA", "CLARO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "DOU": {
    "ATO": ["INFRAERO", "CLARO", "CIRION BRASIL"]
  },
  "FEN": {
    "ATO": ["DIX", "CLARO", "CIRION BRASIL", "LATAM"]
  },
  "FLN": {
    "ATO": ["ZURICH", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "FOR": {
    "ATO": ["FRAPORT", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM"],
    "DOM EXP": ["VIVO", "CIRION BRASIL", "OI"],
    "DOM IMP": ["CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "GIG": {
    "ATO": ["RIOGALEÃO", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "GRU": {
    "ATO": ["GRUAIRPORT", "LATAM", "SITA", "TELEFONICA BRASIL", "OI"],
    "CML": ["LATAM", "TELEFONICA BRASIL", "OI"]
  },
  "GYN": {
    "ATO": ["CCR", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Mega": ["VIVO", "CIRION BRASIL", "OI"]
  },
  "IGU": {
    "ATO": ["CCR", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI"]
  },
  "IMP": {
    "ATO": ["CCR", "VIVO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "MNT": ["CCR", "VIVO", "CIRION BRASIL", "OI"]
  },
  "IOS": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "MNT": ["SOCICAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "IZA": {
    "ATO": ["LATAM", "CIRION", "CLARO"]
  },
  "JDO": {
    "ATO": ["AENA", "CLARO", "CIRION BRASIL", "OI"]
  },
  "JJD": {
    "ATO": ["INFRAERO", "VIVO", "CIRION BRASIL"]
  },
  "JJG": {
    "ATO": ["RDL", "VIVO", "CIRION BRASIL", "OI"]
  },
  "JOI": {
    "ATO": ["CCR"],
    "ATO/Teca": ["CLARO", "CIRION BRASIL", "OI"]
  },
  "JPA": {
    "ATO": ["AENA", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "LDB": {
    "ATO": ["CCR", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "MAB": {
    "ATO": ["AENA"],
    "MNT": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "ATO/Teca": ["VIVO", "CIRION BRASIL", "OI"]
  },
  "MAO": {
    "ATO": ["VINCI", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "MCP": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "MNT": ["SOCICAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "MCZ": {
    "ATO": ["AENA", "CIRION BRASIL", "OI", "EMBRATEL"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI", "EMBRATEL"]
  },
  "MGF": {
    "ATO": ["SBMG S/A"],
    "ATO/Teca": ["VIVO", "CIRION BRASIL", "OI"]
  },
  "MOC": {
    "ATO": ["AENA", "TIM", "CIRION BRASIL", "OI"]
  },
  "NAT": {
    "ATO": ["ZURICH"],
    "ATO/Teca": ["CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "NVT": {
    "ATO": ["CCR", "CIRION BRASIL", "OI", "EMBRATEL"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI", "EMBRATEL"]
  },
  "OPS": {
    "ATO": ["SOCICAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "PET": {
    "ATO": ["CCR", "CLARO", "CIRION BRASIL", "OI"]
  },
  "PFB": {
    "ATO": ["INFRAERO", "CLARO", "CIRION BRASIL", "OI"]
  },
  "PHB": {
    "ATO": ["SBPB", "VIVO", "CIRION BRASIL"]
  },
  "PLU": {
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "PMW": {
    "ATO": ["CCR"],
    "P.A Teca": ["LATAM"],
    "ATO/Teca": ["CLARO", "CIRION BRASIL", "OI"],
    "Kenerson": ["VIVO", "CIRION BRASIL", "OI"]
  },
  "PNZ": {
    "ATO": ["CCR", "CLARO", "CIRION BRASIL", "OI"]
  },
  "POA": {
    "ATO": ["LATAM", "FRAPORT", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "FRAPORT", "VIVO", "CIRION BRASIL", "TIM"],
    "MNT": ["LATAM", "FRAPORT", "CIRION BRASIL", "OI"]
  },
  "POP": {
    "TELEFONICA BRASIL": ["TELEFÔNICA", "OI", "LATAM BRASIL", "CIRION"],
    "CIRION BRASIL": ["CIRION", "LATAM BRASIL", "TELEFÔNICA", "OI"]
  },
  "PVH": {
    "ATO": ["VINCI", "VIVO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "QSB": {
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "QSC": {
    "MNT": ["LATAM"],
    "Lonado": ["CIRION BRASIL", "VIVO"],
    "MRO": ["TELEFONICA BRASIL"],
    "Museu": ["VIVO", "LATAM BRASIL", "CIRION BRASIL"]
  },
  "RAO": {
    "ATO": ["VOA", "VIVO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "RBR": {
    "ATO": ["VINCI", "CLARO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "REC": {
    "ATO": ["AENA", "CIRION BRASIL", "OI", "EMBRATEL"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "SAO": {
    "ACADEMIA ÁTICA": ["LATAM", "TELEFONICA BRASIL", "OI"],
    "HANGAR 2": ["LATAM", "TELEFONICA BRASIL", "OI"],
    "EZ TOWER": ["LATAM", "OI", "CIRION", "EMBRATEL"],
    "DHL": ["VIVO", "CIRION BRASIL", "OI"],
    "Contact Center": ["TELEFONICA BRASIL", "CIRION"],
    "OSASCO": ["OI", "KONECTA", "TELEFONICA BRASIL", "CIRION BRASIL"]
  },
  "SDU": {
    "ATO": ["INFRAERO", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI"]
  },
  "SJK": {
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "SJP": {
    "ATO": ["ASP", "VIVO", "CIRION BRASIL", "OI"],
    "Teca": ["ASP", "VIVO", "CIRION BRASIL", "OI"]
  },
  "SLZ": {
    "ATO": ["CCR", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "SSA": {
    "ATO": ["VINCI", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Contact Center": ["CIRION BRASIL", "OI", "TELEFONICA BRASIL", "KONECTA"]
  },
  "STM": {
    "ATO": ["AENA", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"],
    "MNT": ["AENA", "VIVO", "CIRION BRASIL", "OI"]
  },
  "THE": {
    "ATO": ["CCR"],
    "ATO/Teca": ["CIRION BRASIL", "EMBRATEL", "OI"]
  },
  "UBA": {
    "ATO": ["AENA", "VIVO", "CIRION BRASIL"]
  },
  "UDI": {
    "ATO": ["AENA", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "OI"]
  },
  "UNA": {
    "ATO": ["SOCICAM", "CLARO", "CIRION BRASIL", "OI"]
  },
  "VCP": {
    "ABSA": ["LATAM", "CIRION BRASIL", "EMBRATEL"],
    "ATO": ["VIRACOPOS", "TIM", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "CIRION BRASIL", "EMBRATEL"]
  },
  "VDC": {
    "ATO": ["SOCICAM", "CLARO", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "CLARO", "CIRION BRASIL", "OI"]
  },
  "VIX": {
    "ATO": ["ZURICH", "CIRION BRASIL", "EMBRATEL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "XAP": {
    "ATO": ["SOCICAM", "CIRION BRASIL", "OI"],
    "Teca": ["LATAM", "VIVO", "CIRION BRASIL", "OI"]
  },
  "ROO": {
    "ATO": ["LATAM", "CIRION BRASIL", "EMBRATEL"]
  },
  "JPR": {
    "ATO": ["LATAM", "CIRION BRASIL"]
  },
  "CFB": {
    "ATO": ["LATAM", "CIRION BRASIL"]
  }
};
// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC2nYXXvsZJq54tatPVVDTyecGP8VgUR3w",
  authDomain: "passagem-de-turno-6eea4.firebaseapp.com",
  databaseURL: "https://passagem-de-turno-6eea4-default-rtdb.firebaseio.com",
  projectId: "passagem-de-turno-6eea4",
  storageBucket: "passagem-de-turno-6eea4.firebasestorage.app",
  messagingSenderId: "399308087796",
  appId: "1:399308087796:web:18afe529724399c2e059a1",
  measurementId: "G-BM3ZY4GRXW"
};

// Inicializa o Firebase e o Banco em Nuvem
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

var dadosEscalonamentoPadrao = {
  "CIRION": {
    "empresa": "CIRION",
    "niveis": [
      { "atendimento": "24h", "cargo": "Central de Serviços", "email": "https://portal.ciriontechnologies.com/", "gestor": "Chamado", "nivel": "0", "telefone": "0800 887 3333 / (11) 3957-2288" },
      { "atendimento": "24h", "cargo": "Central de Serviços", "email": "-", "gestor": "Chamado", "nivel": "1", "telefone": "11 3957-2005 / 11 3957-2415" },
      { "atendimento": "24h", "cargo": "Mesa de Ajuda", "email": "ms.scalation.tier2@ciriontechnologies.com", "gestor": "-", "nivel": "1", "telefone": "(11) 3958-0051" },
      { "atendimento": "24h", "cargo": "Suporte Dedicado", "email": "cristóbal.gonzalez.ext@ciriontechnologies.com", "gestor": "Cristóbal Gonzalez", "nivel": "1", "telefone": "56 2 2422 5941" },
      { "atendimento": "24h", "cargo": "Suporte Dedicado", "email": "samuel.parraguez.ext@ciriontechnologies.com", "gestor": "Samuel Parraguez", "nivel": "1", "telefone": "57 2 2422 5914" },
      { "atendimento": "90min - 4h", "cargo": "Supervisor", "email": "ms.escalation@ciriontechnologies.com", "gestor": "-", "nivel": "2", "telefone": "(11) 3957-2299" },
      { "atendimento": "8h as 17h", "cargo": "Supervisor", "celular": "(11) 99649-9685", "email": "Evandro.oliveira@ciriontechnologies.com", "gestor": "Evandro Oliveira", "nivel": "2", "telefone": "-" },
      { "atendimento": "14h as 23h", "cargo": "Supervisor", "celular": "(11) 99633-6619", "email": "Rafael.deandrade@ciriontechnologies.com", "gestor": "Rafael Rangel", "nivel": "2", "telefone": "-" },
      { "atendimento": "23h as 8h", "cargo": "Supervisor", "email": "dl-nm-brasil@ciriontechnologies.com", "gestor": "Tech Lead", "nivel": "2", "telefone": "-" },
      { "atendimento": "2h a 8h", "cargo": "Coordenador", "celular": "(11) 97133-3863", "email": "eduardo.silva@ciriontechnologies.com", "gestor": "Eduardo Silva", "nivel": "3", "telefone": "(11) 3957-2243" },
      { "atendimento": "4h a 12h", "cargo": "Manager", "celular": "(11) 97124-7730", "email": "pamela.spadrezani@ciriontechnologies.com", "gestor": "Pâmela Spadrezani", "nivel": "4", "telefone": "(11) 3957-2243" },
      { "atendimento": "8h a 18h", "cargo": "Executive Manager", "celular": "57 300 8359-695", "email": "juan.quitian@ciriontechnologies.com", "gestor": "Juan Quitian", "nivel": "5", "telefone": "52 55 8897-3814" },
      { "atendimento": "12h a 24h", "cargo": "Diretor", "celular": "(11) 93351-6699", "email": "claudia.secco@ciriontechnologies.com", "gestor": "Claudia Secco", "nivel": "6", "telefone": "(11) 3957-2213" }
    ]
  },
  "EBT": {
    "empresa": "EBT",
    "niveis": [
      { "atendimento": "24h", "cargo": "Portal", "email": "https://embratel.com.br/embratelonline/", "gestor": "Chamado", "nivel": "0", "telefone": "0800 721 1021" },
      { "atendimento": "24h", "cargo": "CRN", "email": "caspo@embratel.com.br / CHAMADO@claroatendimento.com.br", "gestor": "Chamado", "nivel": "Plantão", "telefone": "(11) 2121-2880" },
      { "atendimento": "08h ás 17h", "cargo": "Analista", "celular": "(11) 98949-6265", "email": "jeferson.santana@claro.com.br", "gestor": "Jefferson Tadeu", "nivel": "1", "telefone": "(11) 2121-2898" },
      { "atendimento": "06h ás 20h", "cargo": "Gestor Técnico", "celular": "(11) 99202-8125", "email": "adriano.nascimento@claro.com.br", "gestor": "Adriano Nascimento", "nivel": "2", "telefone": "(11) 2121-7146" },
      { "atendimento": "-", "cargo": "Ger. Operacional", "celular": "(11) 99259-6352", "email": "jose.nevessilva@claro.com.br", "gestor": "José E. Neves Silva", "nivel": "3", "telefone": "(11) 2121-2134" }
    ]
  },
  "OI": {
    "empresa": "OI",
    "niveis": [
      { "atendimento": "24h", "cargo": "Portal", "email": "https://portaloisolucoes.oi.com.br/login", "gestor": "Chamado", "nivel": "Plantão", "telefone": "0800 031 8031 / 0800-282-1231" },
      { "atendimento": "24h", "cargo": "Gestor Técnico", "email": "-", "gestor": "-", "nivel": "1", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Sup.Técnico", "celular": "(11) 98050-0277", "email": "helbert.santos@oi.net.br", "gestor": "Helbert V D Santos", "nivel": "2", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Ger. Operações", "celular": "(11) 96953-7738", "email": "danilo.mendes@oi.net.br", "gestor": "Danilo M Oliveira", "nivel": "3", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Diretor. Nac. Operações", "celular": "(11) 98050-0075", "email": "helio.magatti@oi.net.br", "gestor": "Helio Magatti", "nivel": "4", "telefone": "-" }
    ]
  },
  "SITA": {
    "empresa": "SITA",
    "niveis": [
      { "atendimento": "24h", "cargo": "Service Desk", "email": "network.support@sita.aero", "gestor": "Network Support", "nivel": "1", "telefone": "0800 881 0040" },
      { "atendimento": "24h", "cargo": "Supervisor", "email": "sjo.supervisor@sita.aero", "gestor": "Service Desk", "nivel": "2", "telefone": "1 514 282 2838" },
      { "atendimento": "24h", "cargo": "TCSS", "celular": "(21) 96722-0546", "email": "wendel.arcosy@sita.aero", "gestor": "Wendel Arcosy", "nivel": "3", "telefone": "(11) 5538-4821" },
      { "atendimento": "24h", "cargo": "TCSS", "email": "marco.rodrigues@sita.aero", "gestor": "Marcos Rodrigues", "nivel": "3", "telefone": "-" },
      { "atendimento": "8x5", "cargo": "CSM", "celular": "(11) 99547-4838", "email": "sirley.mendes@sita.aero", "gestor": "Sirley Mendes", "nivel": "4", "telefone": "-" },
      { "atendimento": "8x5", "cargo": "AC", "celular": "(56) 98768-0941", "email": "miguel.saraiva@sita.aero", "gestor": "Miguel Saraiva", "nivel": "5", "telefone": "-" },
      { "atendimento": "-", "cargo": "ROD", "celular": "(11) 95697-7477", "email": "rackel.valadares@sita.aero", "gestor": "Rackel Valadares", "nivel": "6", "telefone": "-" }
    ]
  },
  "VIVO": {
    "empresa": "VIVO",
    "niveis": [
      { "atendimento": "24h", "cargo": "Dados e Voz", "email": "relacionamentoempresas.br@vivo.com.br", "gestor": "Chamado", "nivel": "0", "telefone": "0800 015 1551" },
      { "atendimento": "24h", "cargo": "GI", "email": "plantaoempresas@vivo.com.br (Após 18h e fds)", "gestor": "Chamado", "nivel": "0", "telefone": "0800 0112499" },
      { "atendimento": "24h", "cargo": "Gestor Técnico", "celular": "(11) 97504-1171", "email": "ana.gilio@telefonica.com", "gestor": "Ana Paula Gilio", "nivel": "1", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Gerente CS", "celular": "(11) 99934-1065", "email": "daniela.reboreda@telefonica.com", "gestor": "Daniela Reboreda", "nivel": "2", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Gerente SE CS", "celular": "(11) 99551-6968", "email": "douglas.santana@telefonica.com", "gestor": "Douglas Santana", "nivel": "3", "telefone": "-" }
    ]
  },
  "VTAL": {
    "empresa": "VTAL",
    "niveis": [
      { "atendimento": "24h", "cargo": "Abertura / Posicionamento de Reparo", "email": "https://jornadadigital.vtal.com.br", "gestor": "Chamado", "nivel": "0", "telefone": "0800 125 5060 (opção 1 ou 2)" },
      { "atendimento": "24h", "cargo": "Gestão Técnica", "email": "-", "gestor": "Chamado", "nivel": "0", "telefone": "0800 125 5060 (opção 3 ou 4)" },
      { "atendimento": "Horário Comercial", "cargo": "Supervisão Operacional", "celular": "+55 21 99635-9041", "email": "janaina.machado.ext@vtal.com", "gestor": "Janaina Campelo Machado", "nivel": "1", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Gerente Executivo Operacional", "celular": "+55 21 98667-0429", "email": "rodrigo.b.b.oliveira@accenture.com", "gestor": "Rodrigo Bufoni", "nivel": "2", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Gerente Executivo", "celular": "+55 21 98853-0134", "email": "edivonaldo.b.santos@accenture.com", "gestor": "Edivonaldo Brito", "nivel": "3", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Gerente Executivo Qualidade", "celular": "+55 21 98440-9434", "email": "luizmartins@vtal.com", "gestor": "Luiz Eduardo", "nivel": "4", "telefone": "-" },
      { "atendimento": "24h", "cargo": "Diretora Executiva", "celular": "+55 41 98731-3864", "email": "melissa.haas@vtal.com", "gestor": "Melissa Haas", "nivel": "5", "telefone": "-" }
    ]
  }
};

// Carregamento síncrono inicial do Cache Local ou Fallback
var dadosSitios = JSON.parse(localStorage.getItem('dadosSitios')) || dadosSitiosPadrao;
var dadosEscalonamento = JSON.parse(localStorage.getItem('escalonamento_local')) || dadosEscalonamentoPadrao;
var timerSalvarInput = null;
/* --------------------------------------------------------------------------
   01. INICIALIZAÇÃO DA APLICAÇÃO (LOCAL-FIRST)
   -------------------------------------------------------------------------- */
$(document).ready(function() {
  
  // STEP 1: Monta a interface imediatamente sem esperar por rede ou Firebase
  fn_inicializarInterfaceLocal();

  // STEP 2: Tenta sincronizar com o Firebase de forma assíncrona em segundo plano
  setTimeout(fn_sincronizarFirebaseBackground, 150);

  // STEP 3: Configura escutas de eventos no DOM
  fn_configurarEventosDOM();
});

// 1. Função de Ordenação
function fn_ordenarIncidentes(lista) {
  return lista.sort(function(a, b) {
    var statusA = (a.status || '').toLowerCase().trim();
    var statusB = (b.status || '').toLowerCase().trim();
    var dataFimA = (a.data2 || '').trim();
    var dataFimB = (b.data2 || '').trim();

    var ehNormalizadoA = dataFimA !== '' || statusA.includes('norma') || statusA.includes('fech') || statusA.includes('ok');
    var ehNormalizadoB = dataFimB !== '' || statusB.includes('norma') || statusB.includes('fech') || statusB.includes('ok');

    if (ehNormalizadoA && !ehNormalizadoB) return 1;
    if (!ehNormalizadoA && ehNormalizadoB) return -1;
    return 0;
  });
}

// 2. Validador isolado (Escopo Global)
function fn_validarDataFutura($tr, $inputElemento) {
  var $selectCausa = $tr.find('.select-causa');
  var valCausa = ($selectCausa.val() || '').toLowerCase().trim();
  var textoCausa = ($selectCausa.find('option:selected').text() || '').toLowerCase().trim();

  // Exceção: Se for "Atividade", libera qualquer data/hora futura
  if (valCausa.indexOf('atividade') !== -1 || textoCausa.indexOf('atividade') !== -1) {
    return true;
  }

  var ehBloco2 = $inputElemento.hasClass('input-data2') || $inputElemento.hasClass('input-hora2');
  var dataValor = ehBloco2 ? $tr.find('.input-data2').val() : $tr.find('.input-data1').val();
  var horaValor = ehBloco2 ? $tr.find('.input-hora2').val() : $tr.find('.input-hora1').val();

  // REGRA CHAVE: Só valida se a Data E a Hora estiverem preenchidas juntas.
  // Se preencheu só a data, aguarda a hora ser digitada.
  if (!dataValor || !horaValor) {
    return true;
  }

  var agora = new Date();
  var dataInserida = null;

  // Trata formato DD/MM/YYYY ou YYYY-MM-DD
  if (dataValor.indexOf('/') !== -1) {
    var p = dataValor.split('/');
    if (p.length === 3) dataInserida = new Date(p[2], p[1] - 1, p[0]);
  } else if (dataValor.indexOf('-') !== -1) {
    var pIso = dataValor.split('-');
    if (pIso.length === 3) dataInserida = new Date(pIso[0], pIso[1] - 1, pIso[2]);
  }

  if (!dataInserida) return true;

  // Ajusta hora e minuto exatos digitados
  if (horaValor.indexOf(':') !== -1) {
    var pHora = horaValor.split(':');
    dataInserida.setHours(parseInt(pHora[0], 10), parseInt(pHora[1], 10), 0, 0);
  }

  // Margem de tolerância de 2 minutos para segundos de diferença no relógio
  var margemAgora = new Date(agora.getTime() + 2 * 60 * 1000);

  if (dataInserida > margemAgora) {
    var msg = ehBloco2 ? 'A Data e Hora de término não podem ser no futuro (exceto para "Atividade").' : 'A Data e Hora de início não podem ser no futuro (exceto para "Atividade").';
    alert(msg);
    $inputElemento.val('');
    
    if (typeof fn03_avaliarStatusLinha === 'function') {
      fn03_avaliarStatusLinha($tr);
    }
    return false;
  }

  return true;
}

// 3. Inicialização e Escuta de Eventos
function fn_inicializarInterfaceLocal() {
  fn09_atualizarDropdownsExistentes();
  if (typeof dadosEscalonamento !== 'undefined') {
    fn12_renderizarTabelaEscalonamento(dadosEscalonamento);
  }

  db.ref('passagens').on('value', function(snapshot) {
    if ($(document.activeElement).is('input, select')) {
      return;
    }

    var incidentesSalvos = snapshot.val() || [];
    var $tbody = $('#incidentes tbody');
    $tbody.empty();

    var lista = Array.isArray(incidentesSalvos) ? incidentesSalvos : Object.values(incidentesSalvos || {});

    if (lista.length > 0) {
      lista.forEach(function(item) {
        if (!item) return;
        var $tr = fn08_criarLinhaTabela(item.id || Date.now().toString());

        $tr.find('.select-sitio').val(item.sitio || '');
        fn04_carregarTiposPorSitio($tr, item.sitio);

        $tr.find('.select-tipo').val(item.tipo || '');
        fn05_carregarParceirosPorTipo($tr, item.sitio, item.tipo);

        $tr.find('.input-data1').val(item.data1 || '');
        $tr.find('.input-hora1').val(item.hora1 || '');
        $tr.find('.input-data2').val(item.data2 || '');
        $tr.find('.input-hora2').val(item.hora2 || '');
        $tr.find('.select-falha').val(item.falha || '');
        $tr.find('.select-opcom').val(item.opcom || '');
        $tr.find('.select-impacto').val(item.impacto || '');
        $tr.find('.select-parceiro').val(item.parceiro || '');
        $tr.find('.select-causa').val(item.causa || '');
        $tr.find('.input-ticket').val(item.ticket || '');
        $tr.find('.input-status').val(item.status || '');

        fn03_avaliarStatusLinha($tr);
      });

      $tbody.find('tr').sort(function(a, b) {
        var $a = $(a), $b = $(b);
        var dataFimA = ($a.find('.input-data2').val() || '').trim();
        var dataFimB = ($b.find('.input-data2').val() || '').trim();
        var statusA = ($a.find('.input-status').val() || '').toLowerCase();
        var statusB = ($b.find('.input-status').val() || '').toLowerCase();

        var ehNormalizadoA = dataFimA !== '' || statusA.includes('norma') || $a.hasClass('table-success') || $a.find('.select-sitio').hasClass('bg-success');
        var ehNormalizadoB = dataFimB !== '' || statusB.includes('norma') || $b.hasClass('table-success') || $b.find('.select-sitio').hasClass('bg-success');

        if (ehNormalizadoA && !ehNormalizadoB) return 1;
        if (!ehNormalizadoA && ehNormalizadoB) return -1;
        return 0;
      }).appendTo($tbody);

    } else {
      fn08_criarLinhaTabela(Date.now().toString());
    }
  });

  if (typeof fn_carregarEscalaPlantao === 'function') fn_carregarEscalaPlantao();
  if (typeof fn_carregarLinksProcessos === 'function') fn_carregarLinksProcessos();

  // Registra eventos uma única vez
  $('#incidentes').off('change.validaData').on('change.validaData', '.input-data1, .input-data2, .input-hora1, .input-hora2', function() {
    fn_validarDataFutura($(this).closest('tr'), $(this));
  });

  $('#incidentes').off('change.validaCausa').on('change.validaCausa', '.select-causa', function() {
    var $tr = $(this).closest('tr');
    fn_validarDataFutura($tr, $tr.find('.input-data1'));
    fn_validarDataFutura($tr, $tr.find('.input-hora1'));
  });
}

// 4. Sincronização em segundo plano
function fn_sincronizarFirebaseBackground() {
  if (typeof firebase === 'undefined' || typeof database === 'undefined') return;

  try {
    database.ref('config/dadosSitios').once('value').then(function(snapshot) {
      if (snapshot.exists()) {
        dadosSitios = snapshot.val();
        localStorage.setItem('dadosSitios', JSON.stringify(dadosSitios));
        fn09_atualizarDropdownsExistentes();
      }
    });
  } catch (e) { console.warn("Erro ao sincronizar sítios."); }

  try {
    database.ref('escalonamento').once('value').then(function(snapshot) {
      if (snapshot.exists()) {
        dadosEscalonamento = snapshot.val();
        localStorage.setItem('escalonamento_local', JSON.stringify(dadosEscalonamento));
        fn12_renderizarTabelaEscalonamento(dadosEscalonamento);
      }
    });
  } catch (e) { console.warn("Erro ao sincronizar escalonamento."); }
}

/* --------------------------------------------------------------------------
   03. RENDERIZAÇÃO E REGRAS DE NEGÓCIO DA TABELA DE INCIDENTES
   -------------------------------------------------------------------------- */
function fn01_getOptionsSitio() {
  var options = '<option value="">Selecione...</option>';
  Object.keys(dadosSitios).sort().forEach(function(codigo) {
    options += `<option value="${codigo}">${codigo}</option>`;
  });
  return options;
}

function fn08_criarLinhaTabela(id) {
  var $tbody = $('#incidentes tbody');
  var trHTML = `
    <tr data-id="${id}">
      <td class="text-center align-middle"><input type="checkbox" class="check-item"></td>
      <td class="col-sitio align-middle">
        <select class="form-select form-select-sm select-sitio">${fn01_getOptionsSitio()}</select>
      </td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-tipo"><option value="">Selecione...</option></select>
      </td>
      <td class="align-middle"><input type="date" class="form-control form-control-sm input-data1"></td>
      <td class="align-middle"><input type="time" class="form-control form-control-sm input-hora1"></td>
      <td class="align-middle"><input type="date" class="form-control form-control-sm input-data2"></td>
      <td class="align-middle"><input type="time" class="form-control form-control-sm input-hora2"></td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-falha">
          <option value="">Selecione...</option>
          <option value="ISOLADO">Isolado</option>
          <option value="PRIMÁRIO">Primário</option>
          <option value="SECUNDÁRIO">Secundário</option>
          <option value="TELEFONIA">Telefonia</option>
          <option value="SETORES">Setores</option>
          <option value="REDE INTERNA">Rede Interna</option>
          <option value="SWITCHES / ACCESS POINT">SW / AP</option>
          <option value="L2L 10GBPS">L2L 10Gbps</option>
          <option value="LINK INTERNET 1GBPS">Link Internet 1Gbps</option>
        </select>
      </td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-opcom">
          <option value="">Selecione...</option>
          <option value="N/A">N/A</option>
          <option value="OP-1">OP-1</option>
          <option value="OP-2">OP-2</option>
          <option value="OP-3">OP-3</option>
        </select>
      </td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-impacto">
          <option value="">Selecione...</option>
          <option value="N/A">N/A</option>
          <option value="SIM">Sim</option>
          <option value="NÃO">Não</option>
        </select>
      </td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-parceiro"><option value="">Selecione...</option></select>
      </td>
      <td class="align-middle">
        <select class="form-select form-select-sm select-causa">
          <option value="">Selecione...</option>
          <option value="PENDENTE">Pendente</option>
          <option value="ENERGIA">Energia</option>
          <option value="ROMPIMENTO DE FIBRA">Rompimento de Fibra</option>
          <option value="INTERMITÊNCIA">Intermitência</option>
          <option value="ATIVIDADE">Atividade</option>
          <option value="COMUTADO ROTA">Comutado Rota</option>
          <option value="MASSIVA">Massiva</option>
          <option value="CONFIGURAÇÃO">Configuração</option>
          <option value="ESTAÇÃO DA OPERADORA">Estação da Operadora</option>
          <option value="BACK BONE">Back Bone</option>
        </select>
      </td>
      <td class="align-middle"><input type="text" class="form-control form-control-sm input-ticket" placeholder="Ticket/Chamado"></td>
      <td class="align-middle"><input type="text" class="form-control form-control-sm input-status" placeholder="Observações/Status"></td>
    </tr>
  `;

  var $tr = $(trHTML);
  $tbody.append($tr);
  return $tr;
}

function fn02_reordenarTabela() {
  var $tbody = $('#incidentes tbody');
  var $linhas = $tbody.find('tr').get();

  $linhas.sort(function(a, b) {
    var $selectA = $(a).find('.select-sitio');
    var $selectB = $(b).find('.select-sitio');

    // Função que identifica a prioridade da cor/status
    var getPrioridade = function($select) {
      if ($select.hasClass('bg-info') || $select.hasClass('sitio-azul') || !$select.val()) return 0; // Novas linhas (Azul) no TOPO ABSOLUTO
      if ($select.hasClass('bg-warning') || $select.hasClass('sitio-laranja')) return 1;           // Laranja (Pendentes)
      if ($select.hasClass('bg-secondary') || $select.hasClass('sitio-cinza')) return 2;          // Cinza (Atividades Futuras)
      if ($select.hasClass('bg-success') || $select.hasClass('sitio-verde')) return 3;            // Verde (Concluídos)
      return 1; // Padrão
    };

    var pA = getPrioridade($selectA);
    var pB = getPrioridade($selectB);

    // Se forem de grupos de prioridade/status diferentes, ordena pelo grupo
    if (pA !== pB) return pA - pB;

    // --- Ordenação dentro do mesmo grupo ---
    var valDataA = $(a).find('.input-data1').val() || '';
    var valHoraA = $(a).find('.input-hora1').val() || '';
    var valDataB = $(b).find('.input-data1').val() || '';
    var valHoraB = $(b).find('.input-hora2').val() || $(b).find('.input-hora1').val() || '';

    // Linhas sem data de início ganham prioridade máxima dentro do grupo (ficam no topo)
    if (!valDataA && valDataB) return -1;
    if (valDataA && !valDataB) return 1;

    // Se ambas têm data, ordena da mais recente para a mais antiga
    var dataA = valDataA + ' ' + valHoraA;
    var dataB = valDataB + ' ' + valHoraB;
    return dataB.localeCompare(dataA);
  });

  // Reorganiza no DOM
  $.each($linhas, function(index, row) {
    $tbody.append(row);
  });
}

function fn03_avaliarStatusLinha($tr) {
  var sitioVal    = ($tr.find('.select-sitio').val() || '').trim();
  var tipoVal     = ($tr.find('.select-tipo').val() || '').trim();
  var data1Val    = ($tr.find('.input-data1').val() || '').trim();
  var hora1Val    = ($tr.find('.input-hora1').val() || '').trim();
  var data2Val    = ($tr.find('.input-data2').val() || '').trim();
  var hora2Val    = ($tr.find('.input-hora2').val() || '').trim();
  var causaVal    = ($tr.find('.select-causa').val() || '').toLowerCase().trim();
  var causaText   = ($tr.find('.select-causa option:selected').text() || '').toLowerCase().trim();
  var statusVal   = ($tr.find('.input-status').val() || '').toLowerCase().trim();

  var ehAtividade = causaVal.indexOf('atividade') !== -1 || causaText.indexOf('atividade') !== -1;
  var temDataFim = data2Val !== '' && hora2Val !== '';

  // Verifica se o término está no futuro
  var ehFimFuturo = false;
  if (temDataFim) {
    var agora = new Date();
    var dataFimObj = null;

    if (data2Val.indexOf('/') !== -1) {
      var p = data2Val.split('/');
      if (p.length === 3) dataFimObj = new Date(p[2], p[1] - 1, p[0]);
    } else if (data2Val.indexOf('-') !== -1) {
      var pIso = data2Val.split('-');
      if (pIso.length === 3) dataFimObj = new Date(pIso[0], pIso[1] - 1, pIso[2]);
    }

    if (dataFimObj) {
      if (hora2Val.indexOf(':') !== -1) {
        var pHora = hora2Val.split(':');
        dataFimObj.setHours(parseInt(pHora[0], 10), parseInt(pHora[1], 10), 0, 0);
      }
      if (dataFimObj > agora) {
        ehFimFuturo = true;
      }
    }
  }

  var $selectSitio = $tr.find('.select-sitio');

  // REGRA PARA ATIVIDADE (Pinta de CINZA se o término for futuro)
  if (ehAtividade && ehFimFuturo) {
    $tr.removeClass('table-success table-warning table-danger').addClass('table-secondary');
    $selectSitio.removeClass('bg-success bg-warning bg-danger').addClass('bg-secondary text-white');
    return;
  }

  // CASO GERAL (Incidentes comuns ou atividades concluídas no passado)
  var ehNormalizado = temDataFim || statusVal.includes('norma') || statusVal.includes('fech') || statusVal.includes('ok');

  if (ehNormalizado) {
    $tr.removeClass('table-secondary table-warning table-danger').addClass('table-success');
    $selectSitio.removeClass('bg-secondary bg-warning bg-danger').addClass('bg-success text-white');
  } else {
    $tr.removeClass('table-secondary table-success table-danger');
    $selectSitio.removeClass('bg-secondary bg-success bg-danger').addClass('bg-warning text-dark');
  }
}

function fn04_carregarTiposPorSitio($tr, codigoSitio) {
  var $selectTipo = $tr.find('.select-tipo');
  $selectTipo.empty().append('<option value="">Selecione...</option>');

  if (codigoSitio && dadosSitios[codigoSitio]) {
    Object.keys(dadosSitios[codigoSitio]).forEach(function(tipo) {
      $selectTipo.append(`<option value="${tipo}">${tipo}</option>`);
    });
  }
}

function fn05_carregarParceirosPorTipo($tr, codigoSitio, tipo) {
  var $selectParceiro = $tr.find('.select-parceiro');
  $selectParceiro.empty().append('<option value="">Selecione...</option>');

  if (codigoSitio && tipo && dadosSitios[codigoSitio] && dadosSitios[codigoSitio][tipo]) {
    dadosSitios[codigoSitio][tipo].forEach(function(parceiro) {
      $selectParceiro.append(`<option value="${parceiro}">${parceiro}</option>`);
    });
  }
}

function fn09_atualizarDropdownsExistentes() {
  $('#incidentes tbody tr').each(function() {
    var $tr = $(this);
    var $selectSitio = $tr.find('.select-sitio');
    var valorAtual = $selectSitio.val();

    $selectSitio.html(fn01_getOptionsSitio());
    if (valorAtual) $selectSitio.val(valorAtual);
  });
}

function fn06_salvarDadosStorage() {
  var incidentes = [];
  $('#incidentes tbody tr').each(function() {
    var $tr = $(this);
    var id = $tr.attr('data-id');
    if (!id) return;

    incidentes.push({
      id: id,
      sitio: $tr.find('.select-sitio').val() || '',
      tipo: $tr.find('.select-tipo').val() || '',
      data1: $tr.find('.input-data1').val() || '',
      hora1: $tr.find('.input-hora1').val() || '',
      data2: $tr.find('.input-data2').val() || '',
      hora2: $tr.find('.input-hora2').val() || '',
      falha: $tr.find('.select-falha').val() || '',
      opcom: $tr.find('.select-opcom').val() || '',
      impacto: $tr.find('.select-impacto').val() || '',
      parceiro: $tr.find('.select-parceiro').val() || '',
      causa: $tr.find('.select-causa').val() || '',
      ticket: $tr.find('.input-ticket').val() || '',
      status: $tr.find('.input-status').val() || ''
    });
  });

  // Salva diretamente na nó "passagens" do seu Firebase
  db.ref('passagens').set(incidentes);
}

function fn10_removerTipoSitio(codigo, tipo) {
  if (dadosSitios[codigo] && dadosSitios[codigo][tipo]) {
    delete dadosSitios[codigo][tipo];

    try {
      if (typeof database !== 'undefined') {
        database.ref('config/dadosSitios/' + codigo + '/' + tipo).remove();
      }
    } catch(e) {}

    localStorage.setItem('dadosSitios', JSON.stringify(dadosSitios));
    fn09_atualizarDropdownsExistentes();
    alert(`Tipo ${tipo} removido do sítio ${codigo}.`);
  }
}

/* --------------------------------------------------------------------------
   04. MÓDULOS DE CHECKPOINT & ESCALONAMENTO
   -------------------------------------------------------------------------- */

// Helper 1: Calcula a janela de 24h com ponto de corte fixo às 08:30
// Helper 1: Calcula a janela a partir do último corte das 08:30 até o momento atual
function obterDataCorte24h() {
  var agora = new Date();
  var corteReferencia = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 8, 30, 0, 0);

  // Se o CheckPoint for gerado antes das 08:30 de hoje, a referência das 08:30 passa a ser a de ontem
  if (agora < corteReferencia) {
    corteReferencia.setDate(corteReferencia.getDate() - 1);
  }

  // A janela vai do último ponto de corte (08:30) até o momento em que o relatório é gerado (agora + 1 min para margem)
  var limiteFuturo = new Date(agora.getTime() + (60 * 1000));

  return {
    inicioJanela: corteReferencia, // Ex: 29/09 às 08:30
    fimJanela: limiteFuturo        // Ex: Momento atual (29/09 às 22:44)
  };
}

// Helper 2: Converte string de data (BR/ISO) e hora do formulário em objeto Date
function parseDataHoraCompletos(strData, strHora) {
  if (!strData) return null;

  var dObj = null;
  if (strData.indexOf('/') !== -1) {
    var p = strData.split('/');
    if (p.length === 3) dObj = new Date(p[2], p[1] - 1, p[0]);
  } else if (strData.indexOf('-') !== -1) {
    var pIso = strData.split('-');
    if (pIso.length === 3) dObj = new Date(pIso[0], pIso[1] - 1, pIso[2]);
  }

  if (!dObj) return null;

  if (strHora && strHora.indexOf(':') !== -1) {
    var pH = strHora.split(':');
    dObj.setHours(parseInt(pH[0], 10), parseInt(pH[1], 10), 0, 0);
  } else {
    dObj.setHours(0, 0, 0, 0);
  }

  return dObj;
}

function fn11_gerarCheckPoint() {
  var $tbodyCP = $('#tbodyCheckPoint');
  $tbodyCP.empty();

  var totalItens = 0;
  var janela24h = obterDataCorte24h();

  $('#incidentes tbody tr').each(function() {
    var $tr = $(this);
    var $tdSitio = $tr.find('td.col-sitio');

    // Captura o checkbox da linha (marcado pelo analista)
    var isChecked = $tr.find('.check-item, input[type="checkbox"]').is(':checked');

    // Identifica o tipo e estado da linha pelas classes
    var ehPendente = $tdSitio.hasClass('sitio-laranja') || $tr.find('.select-sitio').hasClass('bg-warning');
    var ehAtividade = $tdSitio.hasClass('sitio-cinza') || $tr.find('.select-sitio').hasClass('bg-secondary');
    var ehConcluido = $tdSitio.hasClass('sitio-verde') || $tr.hasClass('table-success');

    // Coleta as datas e horas de início (data1/hora1) e término (data2/hora2)
    var data1Raw = $tr.find('.input-data1').val() || '';
    var hora1Raw = $tr.find('.input-hora1').val() || '';
    var data2Raw = $tr.find('.input-data2').val() || '';
    var hora2Raw = $tr.find('.input-hora2').val() || '';

    // Converte e verifica se Início OU Fim estão dentro da janela de 24h
    var dtInicioObj = parseDataHoraCompletos(data1Raw, hora1Raw);
    var dtFimObj = parseDataHoraCompletos(data2Raw, hora2Raw);

    var inicioEm24h = dtInicioObj && (dtInicioObj >= janela24h.inicioJanela && dtInicioObj <= janela24h.fimJanela);
    var fimEm24h = dtFimObj && (dtFimObj >= janela24h.inicioJanela && dtFimObj <= janela24h.fimJanela);
    var dentroDaJanela24h = inicioEm24h || fimEm24h;

    // REGRA DE EXIBIÇÃO CUMULATIVA:
    // Deve ser pendência/atividade (não concluído) E (estar nas últimas 24h OU ter sido marcado no checkbox)
    var deveExibir = (ehPendente || ehAtividade) && !ehConcluido && (dentroDaJanela24h || isChecked);

    if (deveExibir) {
      totalItens++;

      var formatarDataBR = function(d) {
        if (!d) return '';
        if (d.indexOf('-') !== -1) {
          var p = d.split('-');
          return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : d;
        }
        return d;
      };

      var sitio       = $tr.find('.select-sitio').val() || '';
      var tipo        = $tr.find('.select-tipo').val() || '';
      var d1Formatted = formatarDataBR(data1Raw);
      var h1          = hora1Raw;
      var d2Formatted = formatarDataBR(data2Raw);
      var h2          = hora2Raw;
      var falha       = $tr.find('.select-falha').val() || '';
      var opcom       = $tr.find('.select-opcom').val() || '';
      var impacto     = $tr.find('.select-impacto').val() || '';
      var parceiro    = $tr.find('.select-parceiro').val() || '';
      var causa       = $tr.find('.select-causa').val() || '';
      var ticket      = $tr.find('.input-ticket').val() || '';
      var status      = $tr.find('.input-status').val() || '';

      var classeAtividade = ehAtividade ? ' cp-row-atividade' : '';

      // Montagem do HTML via concatenação de strings para evitar erros de sintaxe
      var trHTML = '<tr>' +
        '<td class="' + classeAtividade + '"><b>' + sitio + '</b></td>' +
        '<td class="' + classeAtividade + '">' + tipo + '</td>' +
        '<td class="' + classeAtividade + '">' + d1Formatted + '</td>' +
        '<td class="' + classeAtividade + '">' + h1 + '</td>' +
        '<td class="' + classeAtividade + '">' + d2Formatted + '</td>' +
        '<td class="' + classeAtividade + '">' + h2 + '</td>' +
        '<td class="' + classeAtividade + '">' + falha + '</td>' +
        '<td class="' + classeAtividade + '">' + opcom + '</td>' +
        '<td class="' + classeAtividade + '">' + impacto + '</td>' +
        '<td class="' + classeAtividade + '">' + parceiro + '</td>' +
        '<td class="' + classeAtividade + '">' + causa + '</td>' +
        '<td class="cp-col-ticket' + classeAtividade + '">' + ticket + '</td>' +
        '<td class="cp-col-status' + classeAtividade + '">' + status + '</td>' +
      '</tr>';

      $tbodyCP.append(trHTML);
    }
  });

  if (totalItens === 0) {
    alert("Não existem pendências ou atividades registradas no período das últimas 24h ou selecionadas.");
    return;
  }

  var modalElem = document.getElementById('modalCheckPoint');
  var modalInstance = bootstrap.Modal.getInstance(modalElem) || new bootstrap.Modal(modalElem);
  modalInstance.show();
}
function fn12_escHtml(valor) {
  return String(valor ?? "-")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fn12_normalizarFone(valor) {
  var txt = String(valor ?? "-").replace(/\s+/g, " ").trim();
  return txt || "-";
}

function fn12_atualizarAcoesSelecao() {
  var selecionados = $('#tbodyEscalonamento .chk-escalonamento:checked').length;
  var $btnMassa = $('#btnExcluirSelecionadosEscalonamento');
  if ($btnMassa.length) {
    $btnMassa.prop('disabled', selecionados === 0).toggleClass('d-none', selecionados === 0);
  }
}

function fn12_renderizarTabelaEscalonamento(dados, filtroEmpresa, termoBusca) {
  var $tbody = $('#tbodyEscalonamento');
  if ($tbody.length === 0) {
    $tbody = $('.modal.show table tbody, #modalEscalonamento table tbody');
  }
  if ($tbody.length === 0) return;

  $tbody.empty();

  if (!dados || typeof dados !== "object" || Object.keys(dados).length === 0) {
    $tbody.html('<tr><td colspan="9" class="text-center text-muted p-3">Nenhum registro de escalonamento encontrado.</td></tr>');
    fn12_atualizarAcoesSelecao();
    return;
  }

  var filtroNorm = (filtroEmpresa && String(filtroEmpresa).toUpperCase().trim() !== "TODAS")
    ? String(filtroEmpresa).toUpperCase().trim()
    : "TODAS";
  var termo = termoBusca ? String(termoBusca).toLowerCase().trim() : "";
  var linhas = [];

  Object.keys(dados).forEach(function(key) {
    var itemEmpresa = dados[key] || {};
    var empChave = String(key || itemEmpresa.empresa || "-").trim();
    var emp = String(itemEmpresa.empresa || key || "-").trim();

    if (
      filtroNorm !== "TODAS" &&
      emp.toUpperCase() !== filtroNorm &&
      empChave.toUpperCase() !== filtroNorm
    ) {
      return;
    }

    var rawNiveis = itemEmpresa.niveis;
    var entradas = Array.isArray(rawNiveis)
      ? rawNiveis.map(function(n, idx) { return { idx: idx, dados: n }; })
      : (rawNiveis && typeof rawNiveis === "object"
          ? Object.keys(rawNiveis).map(function(k) { return { idx: k, dados: rawNiveis[k] }; })
          : [{ idx: null, dados: itemEmpresa }]);

    entradas.forEach(function(entrada) {
      var n = entrada.dados || {};
      var isFormatoAntigo = !rawNiveis;

      var nivel = String(n.nivel ?? "-").trim() || "-";
      var gestor = String(n.gestor ?? n.nome ?? "-").trim() || "-";
      var cargo = String(n.cargo ?? "-").trim() || "-";
      var atendimento = String(n.atendimento ?? n.time ?? "-").trim() || "-";
      var telefone = fn12_normalizarFone(n.telefone ?? (isFormatoAntigo ? n.contato : "") ?? "-");
      var celular = fn12_normalizarFone(n.celular ?? "-");
      var emailRaw = String(n.email ?? (isFormatoAntigo ? n.obs : "") ?? "-").trim() || "-";

      if (termo) {
        var fullText = `${emp} ${nivel} ${gestor} ${cargo} ${atendimento} ${telefone} ${celular} ${emailRaw}`.toLowerCase();
        if (fullText.indexOf(termo) === -1) return;
      }

      linhas.push({
        empChave: empChave,
        emp: emp,
        idx: entrada.idx,
        nivel: nivel,
        gestor: gestor,
        cargo: cargo,
        atendimento: atendimento,
        telefone: telefone,
        celular: celular,
        emailRaw: emailRaw
      });
    });
  });

  linhas.sort(function(a, b) {
    if (a.emp.toUpperCase() === b.emp.toUpperCase()) {
      return a.nivel.localeCompare(b.nivel, undefined, { numeric: true, sensitivity: 'base' });
    }
    return a.emp.localeCompare(b.emp, undefined, { sensitivity: 'base' });
  });

  linhas.forEach(function(reg) {
    var isUrl = /^https?:\/\//i.test(reg.emailRaw);
    var emailHtml = isUrl
      ? `<a href="${fn12_escHtml(reg.emailRaw)}" target="_blank" rel="noopener noreferrer" class="badge bg-primary text-decoration-none">Abrir Portal</a>`
      : (reg.emailRaw !== "-" && reg.emailRaw !== ""
          ? `<a href="mailto:${fn12_escHtml(reg.emailRaw)}">${fn12_escHtml(reg.emailRaw)}</a>`
          : "-");

    var temIdx = (reg.idx !== null && reg.idx !== undefined && String(reg.idx) !== "");
    var empEsc = fn12_escHtml(reg.empChave);
    var idxEsc = fn12_escHtml(reg.idx);

    var acaoHtml = temIdx
      ? `<div class="d-inline-flex align-items-center gap-1">
           <input type="checkbox" class="form-check-input chk-escalonamento m-0" data-emp="${empEsc}" data-idx="${idxEsc}" title="Selecionar registro">
           <button type="button" class="btn btn-sm btn-outline-danger py-0 px-1 btn-excluir-escalonamento d-none" onclick="excluirContatoEscalonamento('${empEsc}', '${idxEsc}')" title="Excluir"><i class="fas fa-trash-alt"></i></button>
         </div>`
      : "-";

    var tr = `<tr>
      <td><b>${fn12_escHtml(reg.emp)}</b></td>
      <td class="text-center"><span class="badge-nivel badge-nivel-1">${fn12_escHtml(reg.nivel)}</span></td>
      <td>${fn12_escHtml(reg.gestor)}</td>
      <td>${fn12_escHtml(reg.cargo)}</td>
      <td>${fn12_escHtml(reg.atendimento)}</td>
      <td style="white-space: nowrap;">${fn12_escHtml(reg.telefone)}</td>
      <td style="white-space: nowrap;">${fn12_escHtml(reg.celular)}</td>
      <td>${emailHtml}</td>
      <td class="text-center" style="white-space: nowrap;">${acaoHtml}</td>
    </tr>`;

    $tbody.append(tr);
  });

  if (linhas.length === 0) {
    $tbody.html('<tr><td colspan="9" class="text-center text-muted p-3">Nenhum registro encontrado para os filtros selecionados.</td></tr>');
  }

  $tbody.off('change', '.chk-escalonamento').on('change', '.chk-escalonamento', function() {
    var $chk = $(this);
    var $btn = $chk.closest('td').find('.btn-excluir-escalonamento');
    $btn.toggleClass('d-none', !$chk.is(':checked'));
    fn12_atualizarAcoesSelecao();
  });

  fn12_atualizarAcoesSelecao();
}
function fn_carregarEscalaPlantao() {
  var $div = $('#containerEscalaPlantao');
  if ($div.length === 0) return;

  var plantaoHTML = `
    <div class="card p-3 shadow-sm mb-3">
      <h6 class="fw-bold text-primary mb-2"><i class="fas fa-user-clock me-2"></i>Escala do Plantão</h6>
      <div class="row g-2 text-center" style="font-size: 13px;">
        <div class="col"><div class="p-2 border rounded bg-light"><b>Plantão 1:</b> Francisco</div></div>
        <div class="col"><div class="p-2 border rounded bg-light"><b>Plantão 2:</b> Rodrigo</div></div>
        <div class="col"><div class="p-2 border rounded bg-light"><b>Plantão 3:</b> Matheus</div></div>
        <div class="col"><div class="p-2 border rounded bg-light"><b>Sobreaviso:</b> Bruno / Wendel</div></div>
      </div>
    </div>
  `;
  $div.html(plantaoHTML);
}

function fn_carregarLinksProcessos() {
  var $div = $('#containerLinksProcessos');
  if ($div.length === 0) return;

  var linksHTML = `
    <div class="card p-3 shadow-sm mb-3">
      <h6 class="fw-bold text-dark mb-2"><i class="fas fa-folder-open me-2"></i>Processos & Procedimentos Quick Links</h6>
      <div class="d-flex flex-wrap gap-2">
        <a href="#" class="btn btn-sm btn-outline-secondary"><i class="fas fa-book me-1"></i> POP Acionamento Link</a>
        <a href="#" class="btn btn-sm btn-outline-secondary"><i class="fas fa-book me-1"></i> POP Falha de Energia</a>
        <a href="#" class="btn btn-sm btn-outline-secondary"><i class="fas fa-book me-1"></i> POP Roteadores / SD-WAN</a>
        <a href="#" class="btn btn-sm btn-outline-secondary"><i class="fas fa-phone-alt me-1"></i> Contatos Operadoras</a>
      </div>
    </div>
  `;
  $div.html(linksHTML);
}

/* --------------------------------------------------------------------------
   05. PASSAGEM DE TURNO & RELATÓRIOS (WHATSAPP / PDF)
   -------------------------------------------------------------------------- */
function obterValorCampo($row, seletor) {
  var $elem =$row.find(seletor);
  if ($elem.length === 0) return '-';
  var val = $elem.val();
  return (val !== null && val !== undefined && val.trim() !== '') ? val.trim() : '-';
}

function gerarRelatorioWhatsApp() {
  var incidentesLaranja = [];
  var atividadesCinza = [];
  var encerradosVerde = [];

  $('#incidentes tbody tr').each(function() {
    var $row =$(this);
    var $tdSitio =$row.find('td').eq(1);
    var isChecked = $row.find('input[type="checkbox"]').is(':checked');

    var item = {
      sitio: obterValorCampo($row, '.select-sitio, select[name="sitio"]'),
      tipo: obterValorCampo($row, '.select-tipo, select[name="tipo"]'),
      dataIni: obterValorCampo($row, 'input[name="data_inicio"], input[name="data_1"], .input-data1'),
      horaIni: obterValorCampo($row, 'input[name="hora_inicio"], input[name="h_inicio"], .input-hora1'),
      dataFim: obterValorCampo($row, 'input[name="data_fim"], input[name="data_2"], .input-data2'),
      horaFim: obterValorCampo($row, 'input[name="hora_fim"], input[name="h_fim"], .input-hora2'),
      falha: obterValorCampo($row, '.select-falha, select[name="falha"]'),
      opcom: obterValorCampo($row, '.select-opcom, select[name="opcom"]'),
      impacto: obterValorCampo($row, '.select-impacto, select[name="impacto"]'),
      parceiro: obterValorCampo($row, '.select-parceiro, select[name="parceiro"]'),
      causa: obterValorCampo($row, '.select-causa, select[name="causa"]'),
      ticket: obterValorCampo($row, 'input[name="ticket"], .input-ticket'),
      status: obterValorCampo($row, 'input[name="status"], .input-status')
    };

    // Desconsidera linhas completamente vazias
    if (item.sitio === '-' && item.dataIni === '-') return;

    // Identificação de Estado
    var causaLower = item.causa.toLowerCase();
    var ehAtividade = causaLower.indexOf('atividade') !== -1 || $tdSitio.hasClass('sitio-cinza') || $row.find('.select-sitio').hasClass('bg-secondary');
    var ehConcluido = $tdSitio.hasClass('sitio-verde') || $row.hasClass('table-success') || $row.find('.select-sitio').hasClass('bg-success');
    var ehPendente = !ehConcluido && !ehAtividade;

    // CATEGORIZAÇÃO:
    // 1. Incidentes em Aberto (Laranja/Amarelo)
    if (ehPendente) {
      incidentesLaranja.push(item);
    } 
    // 2. Atividades Programadas (Cinza) - Carrega TODAS as ativas sem filtrar data
    else if (ehAtividade && (!ehConcluido || isChecked)) {
      atividadesCinza.push(item);
    } 
    // 3. Incidentes Normalizados (Verde) - Filtro de 24 horas
    else if (ehConcluido) {
      var incluirVerde = false;

      if (isChecked) {
        incluirVerde = true; // Se o operador marcou o checkbox na tabela, força a inclusão
      } else if (item.dataFim && item.dataFim !== '-') {
        var agora = new Date();
        var limite24h = new Date(agora.getTime() - (24 * 60 * 60 * 1000));
        var dataFimObj = null;

        // Converte data final (DD/MM/YYYY ou YYYY-MM-DD)
        if (item.dataFim.indexOf('/') !== -1) {
          var p = item.dataFim.split('/');
          if (p.length === 3) dataFimObj = new Date(p[2], p[1] - 1, p[0]);
        } else if (item.dataFim.indexOf('-') !== -1) {
          var pIso = item.dataFim.split('-');
          if (pIso.length === 3) dataFimObj = new Date(pIso[0], pIso[1] - 1, pIso[2]);
        }

        if (dataFimObj) {
          if (item.horaFim && item.horaFim !== '-' && item.horaFim.indexOf(':') !== -1) {
            var pHora = item.horaFim.split(':');
            dataFimObj.setHours(parseInt(pHora[0], 10), parseInt(pHora[1], 10), 0, 0);
          } else {
            dataFimObj.setHours(23, 59, 59, 999);
          }

          if (dataFimObj >= limite24h) {
            incluirVerde = true;
          }
        }
      }

      if (incluirVerde) {
        encerradosVerde.push(item);
      }
    }
  });

  var turno = $('#selectTurno').val() || 'Turno 1';
  var saindo = $('#selectAnalistaSaindo').val() || 'Francisco';
  var entrando = $('#selectAnalistaEntrando').val() || 'Rodrigo';

  var crOk = $('#checkCastleRock').is(':checked');
  var grOk = $('#checkGrafana').is(':checked');

  var castleRockIcon = crOk ? '<b style="color: #16a34a;">[✔️ CastleRock Validado]</b>' : '<b style="color: #dc2626;">[❌ CastleRock Pendente]</b>';
  var grafanaIcon = grOk ? '<b style="color: #16a34a;">[✔️ Grafana Validado]</b>' : '<b style="color: #dc2626;">[❌ Grafana Pendente]</b>';

  var pontoAtencaoTexto = $('#inputPontoAtencao').val() ? $('#inputPontoAtencao').val().trim() : 'Nenhum ponto de atenção crítico registrado para o turno.';

  var html = `
    <div style="font-family: Arial, sans-serif; font-size: 12px; color: #1e293b;">
      <h3 style="color: #1b0088; border-bottom: 2px solid #1b0088; padding-bottom: 4px; margin-top: 0;">Relatório de Passagem de Turno - Monitoração Brasil</h3>
      
      <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; padding: 8px; border-radius: 4px; margin-bottom: 12px; font-size: 11px;">
        <table style="width: 100%; font-size: 11px;">
          <tr>
            <td><b>Turno:</b> ${turno}</td>
            <td><b>Saindo:</b> ${saindo}</td>
            <td><b>Entrando:</b> ${entrando}</td>
          </tr>
          <tr>
            <td colspan="3" style="padding-top: 5px; border-top: 1px dashed #cbd5e1; margin-top: 5px;">
              <b>Status das Ferramentas:</b> ${castleRockIcon} &nbsp;|&nbsp; ${grafanaIcon}
            </td>
          </tr>
        </table>
      </div>

      <h4 style="color: #c2410c; background-color: #ffedd5; padding: 6px; border-left: 4px solid #f97316; margin-bottom: 6px;">1 - Incidentes em Aberto</h4>
      ${gerarTabelaIncidentes(incidentesLaranja)}

      <h4 style="color: #374151; background-color: #f3f4f6; padding: 6px; border-left: 4px solid #6b7280; margin-bottom: 6px; margin-top: 15px;">2 - Atividades Programadas</h4>
      ${gerarTabelaAtividadesENormalizados(atividadesCinza)}

      <h4 style="color: #854d0e; background-color: #fef9c3; padding: 6px; border-left: 4px solid #eab308; margin-bottom: 6px; margin-top: 15px;">3 - Pontos de Atenção</h4>
      <div style="background-color: #fffbeb; border: 1px solid #fde68a; padding: 10px; border-radius: 4px; font-size: 12px; white-space: pre-line;">
        ${pontoAtencaoTexto}
      </div>

      <h4 style="color: #15803d; background-color: #dcfce7; padding: 6px; border-left: 4px solid #22c55e; margin-bottom: 6px; margin-top: 15px;">4 - Incidentes Normalizados</h4>
      ${gerarTabelaAtividadesENormalizados(encerradosVerde)}
    </div>
  `;

  $('#emailCorpoContainer').html(html);
}

function gerarTabelaIncidentes(lista) {
  if (lista.length === 0) return `<p style="font-style: italic; color: #94a3b8; font-size: 11px; margin: 4px 0;">Nenhum incidente em aberto.</p>`;

  var htmlTable = `
    <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%; font-size: 11px; font-family: Arial, sans-serif; border-color: #cbd5e1;">
      <thead>
        <tr style="background-color: #2563eb; color: #ffffff; text-align: center;">
          <th>Sítio</th>
          <th>Tipo</th>
          <th>Início</th>
          <th>Falha</th>
          <th>Opcom</th>
          <th>Impacto</th>
          <th>Parceiro</th>
          <th>Ticket</th>
          <th>Status / Observações</th>
        </tr>
      </thead>
      <tbody>
  `;

  lista.forEach(function(item) {
    var inicio = `${item.dataIni} ${item.horaIni}`.replace('- -', '-').trim();
    htmlTable += `
      <tr>
        <td style="text-align: center;"><b>${item.sitio}</b></td>
        <td style="text-align: center;">${item.tipo}</td>
        <td style="text-align: center;">${inicio}</td>
        <td style="text-align: center;">${item.falha}</td>
        <td style="text-align: center;">${item.opcom}</td>
        <td style="text-align: center;">${item.impacto}</td>
        <td style="text-align: center;">${item.parceiro}</td>
        <td style="text-align: center;"><b>${item.ticket}</b></td>
        <td>${item.status}</td>
      </tr>
    `;
  });

  return htmlTable + `</tbody></table>`;
}

function gerarTabelaAtividadesENormalizados(lista) {
  if (lista.length === 0) return `<p style="font-style: italic; color: #94a3b8; font-size: 11px; margin: 4px 0;">Nenhum registro nesta categoria.</p>`;

  var htmlTable = `
    <table border="1" cellpadding="5" cellspacing="0" style="border-collapse: collapse; width: 100%; font-size: 11px; font-family: Arial, sans-serif; border-color: #cbd5e1;">
      <thead>
        <tr style="background-color: #475569; color: #ffffff; text-align: center;">
          <th>Sítio</th>
          <th>Tipo</th>
          <th>Início</th>
          <th>Fim</th>
          <th>Falha</th>
          <th>Impacto</th>
          <th>Parceiro</th>
          <th>Ticket</th>
          <th>Status / Observações</th>
        </tr>
      </thead>
      <tbody>
  `;

  lista.forEach(function(item) {
    var inicio = `${item.dataIni} ${item.horaIni}`.replace('- -', '-').trim();
    var fim = `${item.dataFim} ${item.horaFim}`.replace('- -', '-').trim();

    htmlTable += `
      <tr>
        <td style="text-align: center;"><b>${item.sitio}</b></td>
        <td style="text-align: center;">${item.tipo}</td>
        <td style="text-align: center;">${inicio}</td>
        <td style="text-align: center;">${fim}</td>
        <td style="text-align: center;">${item.falha}</td>
        <td style="text-align: center;">${item.impacto}</td>
        <td style="text-align: center;">${item.parceiro}</td>
        <td style="text-align: center;"><b>${item.ticket}</b></td>
        <td>${item.status}</td>
      </tr>
    `;
  });

  return htmlTable + `</tbody></table>`;
}

/* --------------------------------------------------------------------------

   06. CONFIGURAÇÃO DE EVENTOS DOM (JQUERY)

   -------------------------------------------------------------------------- */

function fn_configurarEventosDOM() {



 $('#btnNovoItem').on('click', function() {

    var novoId = Date.now().toString();

    var $tr = fn08_criarLinhaTabela(novoId);

   

    // Insere no topo da tabela

    $('#incidentes tbody').prepend($tr);

   

    // fn02_reordenarTabela(); // Comente ou remova esta linha se ela estiver a mandar o item para baixo

    fn06_salvarDadosStorage();

    $tr.find('.select-sitio').focus();

  });



  $('#incidentes').on('input', 'input', function() {

    var $tr = $(this).closest('tr');

    fn03_avaliarStatusLinha($tr);

   

    clearTimeout(timerSalvarInput);

    timerSalvarInput = setTimeout(function() {

      fn06_salvarDadosStorage();

    }, 1000);

  });



  $('#incidentes').on('change', '.select-causa', function() {

    var $tr = $(this).closest('tr');

    fn03_avaliarStatusLinha($tr);

    fn02_reordenarTabela();

    fn06_salvarDadosStorage();

  });



    $('#incidentes').on('change', '.select-sitio', function() {

    var $tr = $(this).closest('tr');

    fn04_carregarTiposPorSitio($tr, $(this).val());

  });



  $('#incidentes').on('change', '.select-tipo', function() {

    var $tr = $(this).closest('tr');

    var sitio = $tr.find('.select-sitio').val();

    fn05_carregarParceirosPorTipo($tr, sitio, $(this).val());

  });



  $('#btnSalvarNovoSitio').on('click', function() {

    var codigo = $('#inputNovoSitio').val().trim().toUpperCase();

    var tipo = $('#inputNovoTipo').val().trim();

    var parceirosStr = $('#inputNovosParceiros').val().trim();



    if (!codigo || !tipo || !parceirosStr) {

      alert('Por favor, preencha o Sítio, o Tipo e os Parceiros.');

      return;

    }



    var novosParceiros = parceirosStr.split(',').map(s => s.trim()).filter(s => s !== '');



    if (!dadosSitios[codigo]) dadosSitios[codigo] = {};

    if (!dadosSitios[codigo][tipo]) dadosSitios[codigo][tipo] = [];



    novosParceiros.forEach(function(p) {

      if (!dadosSitios[codigo][tipo].includes(p)) dadosSitios[codigo][tipo].push(p);

    });



    localStorage.setItem('dadosSitios', JSON.stringify(dadosSitios));

    fn09_atualizarDropdownsExistentes();



    try {

      if (typeof database !== 'undefined') {

        database.ref('config/dadosSitios/' + codigo + '/' + tipo).set(dadosSitios[codigo][tipo]);

      }

    } catch(e) {}



    $('#formNovoSitio')[0].reset();

    var modalElem = document.getElementById('modalNovoSitio');

    var modalInstance = bootstrap.Modal.getInstance(modalElem) || new bootstrap.Modal(modalElem);

    modalInstance.hide();



    alert(`Dados do sítio "${codigo}" gravados com sucesso!`);

  });



  $('#btnExcluirTipoModal').on('click', function() {

    var codigo = $('#inputNovoSitio').val().trim().toUpperCase();

    var tipo = $('#inputNovoTipo').val().trim();



    if (!codigo || !tipo) {

      alert('Preencha o Código do Sítio e o Tipo que você deseja excluir.');

      return;

    }



    if (confirm(`Tem certeza que deseja apagar o tipo "${tipo}" do sítio "${codigo}"?`)) {

      fn10_removerTipoSitio(codigo, tipo);

    }

  }); 

  $('#btnCheckPoint').on('click', function() {
    fn11_gerarCheckPoint();
  });

  $('#btnCopiarImagemCP').on('click', function() {
    var $btn = $(this);
    $btn.prop('disabled', true).text('Gerando...');

    var container = document.getElementById('containerCheckPointExport');

    html2canvas(container, {
      scale: 2,
      useCORS: true
    }).then(function(canvas) {
      canvas.toBlob(function(blob) {
        try {
          var item = new ClipboardItem({ 'image/png': blob });
          navigator.clipboard.write([item]).then(function() {
            var modalElem = document.getElementById('modalCheckPoint');
            var modalInstance = bootstrap.Modal.getInstance(modalElem);
            if (modalInstance) modalInstance.hide();

            alert('Imagem do Check-Point copiada! Cole (Ctrl+V) no WhatsApp.');
          }).catch(function(err) {
            alert('Erro ao copiar para a área de transferência: ' + err.message);
          });
        } catch (err) {
          alert('Navegador não suporta a cópia direta de imagem.');
        } finally {
          $btn.prop('disabled', false).text('Copiar Imagem');
        }
      }, 'image/png');
    });
  });

  $('#inputCustomSearch').on('keyup', function() {
    var termo = $(this).val().toLowerCase();
    $('#incidentes tbody tr').each(function() {
      var texto = $(this).text().toLowerCase();
      var inputs = $(this).find('input, select').map(function() { return $(this).val(); }).get().join(' ').toLowerCase();
      
      if ((texto + ' ' + inputs).indexOf(termo) !== -1) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  });

  $('#checkAll').on('change', function() {
    $('.check-item').prop('checked', this.checked);
  });

  $('#btnExcluirSelecionado').on('click', function() {
    var $selecionados = $('.check-item:checked');
    if ($selecionados.length === 0) {
      alert('Selecione ao menos um registro para excluir.');
      return;
    }
    if (confirm('Deseja excluir a(s) linha(s) selecionada(s)?')) {
      $selecionados.closest('tr').remove();
      $('#checkAll').prop('checked', false);
      fn06_salvarDadosStorage();
    }
  });

  $('#btnSalvarTudo').on('click', function() {
    fn06_salvarDadosStorage();
    alert('Dados salvos no navegador com sucesso!');
  });

  $('#btnEscalonamento').on('click', function() {
    fn12_renderizarTabelaEscalonamento(dadosEscalonamento);
    var modalElem = document.getElementById('modalEscalonamento');
    if (modalElem) {
      var modalInstance = bootstrap.Modal.getInstance(modalElem) || new bootstrap.Modal(modalElem);
      modalInstance.show();
    }
  });

  $('#filtrosEmpresaEscalonamento button').on('click', function() {
    $('#filtrosEmpresaEscalonamento button').removeClass('active');
    $(this).addClass('active');
    var emp = $(this).attr('data-emp');
    var termo = $('#inputSearchEscalonamento').val();
    fn12_renderizarTabelaEscalonamento(dadosEscalonamento, emp, termo);
  });

  $('#inputSearchEscalonamento').on('keyup search', function() {
    var emp = $('#filtrosEmpresaEscalonamento button.active').attr('data-emp') || "TODAS";
    fn12_renderizarTabelaEscalonamento(dadosEscalonamento, emp, $(this).val());
  });

  // Eventos de Passagem de Turno
  $(document).on('click', '#btnEmail', function() {
    if ($('#containerControlesTurno').length === 0) {
      var controlesHTML = `
        <div id="containerControlesTurno" class="card p-3 mb-3 border-secondary-subtle bg-light">
          <div class="row g-3">
            <div class="col-md-3">
              <label class="form-label fw-bold mb-1" style="font-size:11px;">TURNO:</label>
              <select id="selectTurno" class="form-select form-select-sm">
                <option value="Turno 1">Turno 1</option>
                <option value="Turno 2">Turno 2</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label fw-bold mb-1" style="font-size:11px;">ANALISTA SAINDO:</label>
              <select id="selectAnalistaSaindo" class="form-select form-select-sm">
                <option value="Francisco">Francisco</option>
                <option value="Rodrigo">Rodrigo</option>
                <option value="Matheus">Matheus</option>
                <option value="Bruno">Bruno</option>
                <option value="Wendel">Wendel</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label fw-bold mb-1" style="font-size:11px;">ANALISTA ENTRANDO:</label>
              <select id="selectAnalistaEntrando" class="form-select form-select-sm">
                <option value="Rodrigo">Rodrigo</option>
                <option value="Francisco">Francisco</option>
                <option value="Matheus">Matheus</option>
                <option value="Bruno">Bruno</option>
                <option value="Wendel">Wendel</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label fw-bold mb-1" style="font-size:11px;">VALIDAÇÃO DE FERRAMENTAS:</label>
              <div class="d-flex flex-column gap-1">
                <div class="form-check form-check-inline m-0">
                  <input class="form-check-input check-ferramenta" type="checkbox" id="checkCastleRock">
                  <label class="form-check-label fw-bold" for="checkCastleRock" style="font-size:11px; cursor:pointer;">
                    <i class="fas fa-chess-rook text-primary me-1"></i> CastleRock <span id="stCastleRock" class="ms-1 text-danger">❌</span>
                  </label>
                </div>
                <div class="form-check form-check-inline m-0">
                  <input class="form-check-input check-ferramenta" type="checkbox" id="checkGrafana">
                  <label class="form-check-label fw-bold" for="checkGrafana" style="font-size:11px; cursor:pointer;">
                    <i class="fas fa-chart-line text-warning me-1"></i> Grafana <span id="stGrafana" class="ms-1 text-danger">❌</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      $('#emailCorpoContainer').before(controlesHTML);
    }

    gerarRelatorioWhatsApp();
    
    var modalEl = document.getElementById('modalEmail');
    var modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modalInstance.show();
  });

  $(document).on('change', '#selectTurno, #selectAnalistaSaindo, #selectAnalistaEntrando, .check-ferramenta', function() {
    var crChecked = $('#checkCastleRock').is(':checked');
    var grChecked = $('#checkGrafana').is(':checked');

    $('#stCastleRock').html(crChecked ? '✔️' : '❌').attr('class', crChecked ? 'ms-1 text-success' : 'ms-1 text-danger');
    $('#stGrafana').html(grChecked ? '✔️' : '❌').attr('class', grChecked ? 'ms-1 text-success' : 'ms-1 text-danger');

    gerarRelatorioWhatsApp();
  });

  $(document).on('click', '#btnAtualizarPrevia', function() {
    gerarRelatorioWhatsApp();
  });

  $(document).on('click', '#btnCopiarImagemWhatsApp', function() {
    var $btn = $(this);
    var textoOriginal = $btn.html();
    
    var hoje = new Date();
    var dataFormatada = hoje.toLocaleDateString('pt-BR');

    if ($('#dataRelatorioHeader').length === 0) {
      $('#emailCorpoContainer').prepend(
        '<div id="dataRelatorioHeader" class="text-end text-muted fw-bold mb-2" style="font-size: 13px;">' +
          '<i class="far fa-calendar-alt me-1"></i> Data: ' + dataFormatada +
        '</div>'
      );
    } else {
      $('#dataRelatorioHeader').html('<i class="far fa-calendar-alt me-1"></i> Data: ' + dataFormatada);
    }

    $btn.html('<i class="fas fa-spinner fa-spin me-1"></i> Gerando Imagem...').prop('disabled', true);

    var element = document.getElementById('emailCorpoContainer');

    html2canvas(element, { 
      scale: 2,
      backgroundColor: "#ffffff"
    }).then(function(canvas) {
      canvas.toBlob(function(blob) {
        if (navigator.clipboard && window.ClipboardItem) {
          var item = new ClipboardItem({ "image/png": blob });
          navigator.clipboard.write([item]).then(function() {
            alert("Imagem de Troca de Turno copiada com sucesso! Vá ao WhatsApp e pressione Ctrl+V.");
          }).catch(function(err) {
            alert("Erro ao copiar imagem diretamente.");
          }).finally(function() {
            $btn.html(textoOriginal).prop('disabled', false);
          });
        } else {
          alert("Seu navegador não suporta a cópia direta de imagens.");
          $btn.html(textoOriginal).prop('disabled', false);
        }
      }, 'image/png');
    }).catch(function() {
      alert("Houve um problema ao renderizar a imagem.");
      $btn.html(textoOriginal).prop('disabled', false);
    });
  });

  $(document).on('click', '#btnGerarPDFWhatsApp', function() {
    var element = document.getElementById('emailCorpoContainer');
    var { jsPDF } = window.jspdf;

    html2canvas(element, { scale: 2 }).then(function(canvas) {
      var imgData = canvas.toDataURL('image/png');
      var pdf = new jsPDF('p', 'mm', 'a4');
      
      var imgWidth = 190;
      var pageHeight = 295;
      var imgHeight = (canvas.height * imgWidth) / canvas.width;
      var heightLeft = imgHeight;
      var position = 10;

      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('Relatorio_Passagem_Turno.pdf');
    });
  });

  // Módulos em Construção (Processos, Estrutura)
  $(document).on('click', '#btnProcessos, #btnEstrutura', function(e) {
    e.preventDefault();

    var nomeModulo = $(this).text().trim();

    $('#modalEmDesenvolvimento').remove();
    $('.modal-backdrop').remove();

    var htmlModal = `
      <div class="modal fade" id="modalEmDesenvolvimento" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header bg-dark text-white py-2">
              <h5 class="modal-title fs-6">${nomeModulo}</h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4 text-center">
              <i class="fas fa-tools text-warning mb-3" style="font-size: 2rem;"></i>
              <h5 class="text-muted fw-bold mb-0">Bloco em desenvolvimento</h5>
            </div>
            <div class="modal-footer py-2 justify-content-end">
              <button type="button" class="btn btn-sm btn-secondary" data-bs-dismiss="modal">Fechar</button>
            </div>
          </div>
        </div>
      </div>
    `;

    $('body').append(htmlModal);

    var $modalEl =$('#modalEmDesenvolvimento');
    var modalInstance = new bootstrap.Modal($modalEl[0]);

    $modalEl.on('hidden.bs.modal', function () {$modalEl.remove();
      $('.modal-backdrop').remove();$('body').removeClass('modal-open').css('overflow', 'auto');
    });

    modalInstance.show();
  });

  // Salva automaticamente no Firebase ao alterar qualquer input ou select da tabela
$('#incidentes').on('change input', 'input, select', function() {
  fn06_salvarDadosStorage();
});

}
