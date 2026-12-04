use('GLPTRACE');

// ● Colección plantas (100 documentos)
db.plantas.insertMany([
  {
    "_id": 1,
    "codOsinergmin": "PE-GLP-0001",
    "razonSocial": "Energía y Gas Andino S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150125,
      "departamento": "Lima"
    }
  },
  {
    "_id": 2,
    "codOsinergmin": "PE-GLP-0002",
    "razonSocial": "Energía y Gas San Cristóbal S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150137,
      "departamento": "Lima"
    }
  },
  {
    "_id": 3,
    "codOsinergmin": "PE-GLP-0003",
    "razonSocial": "Gas Inca E.I.R.L.",
    "estado": "Inactivo",
    "ubicacion": {
      "codUbigeo": 70101,
      "departamento": "Callao"
    }
  },
  {
    "_id": 4,
    "codOsinergmin": "PE-GLP-0004",
    "razonSocial": "Inversiones Primavera E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 220901,
      "departamento": "San Martín"
    }
  },
  {
    "_id": 5,
    "codOsinergmin": "PE-GLP-0005",
    "razonSocial": "Multigas San Cristóbal S.A.C.",
    "estado": "Suspendido",
    "ubicacion": {
      "codUbigeo": 150142,
      "departamento": "Lima"
    }
  },
  {
    "_id": 6,
    "codOsinergmin": "PE-GLP-0006",
    "razonSocial": "Corporación Horizonte S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150801,
      "departamento": "Lima"
    }
  },
  {
    "_id": 7,
    "codOsinergmin": "PE-GLP-0007",
    "razonSocial": "Inversiones Libertad S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 211101,
      "departamento": "Puno"
    }
  },
  {
    "_id": 8,
    "codOsinergmin": "PE-GLP-0008",
    "razonSocial": "Envasadora Central S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40201,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 9,
    "codOsinergmin": "PE-GLP-0009",
    "razonSocial": "Multigas Primavera S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 130105,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 10,
    "codOsinergmin": "PE-GLP-0010",
    "razonSocial": "Energía y Gas Inca E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 250101,
      "departamento": "Ucayali"
    }
  },
  {
    "_id": 11,
    "codOsinergmin": "PE-GLP-0011",
    "razonSocial": "Grupo Central S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150103,
      "departamento": "Lima"
    }
  },
  {
    "_id": 12,
    "codOsinergmin": "PE-GLP-0012",
    "razonSocial": "Grupo Horizonte S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 80101,
      "departamento": "Cusco"
    }
  },
  {
    "_id": 13,
    "codOsinergmin": "PE-GLP-0013",
    "razonSocial": "Distribuidora Volcán E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40104,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 14,
    "codOsinergmin": "PE-GLP-0014",
    "razonSocial": "GLP Progreso S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 20101,
      "departamento": "Áncash"
    }
  },
  {
    "_id": 15,
    "codOsinergmin": "PE-GLP-0015",
    "razonSocial": "Envasadora del Pacífico S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 180201,
      "departamento": "Moquegua"
    }
  },
  {
    "_id": 16,
    "codOsinergmin": "PE-GLP-0016",
    "razonSocial": "Energía y Gas Sierra Verde S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 120701,
      "departamento": "Junín"
    }
  },
  {
    "_id": 17,
    "codOsinergmin": "PE-GLP-0017",
    "razonSocial": "Multigas Progreso S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200115,
      "departamento": "Piura"
    }
  },
  {
    "_id": 18,
    "codOsinergmin": "PE-GLP-0018",
    "razonSocial": "Energía y Gas Valle Verde S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150135,
      "departamento": "Lima"
    }
  },
  {
    "_id": 19,
    "codOsinergmin": "PE-GLP-0019",
    "razonSocial": "Multigas Cumbre S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 140105,
      "departamento": "Lambayeque"
    }
  },
  {
    "_id": 20,
    "codOsinergmin": "PE-GLP-0020",
    "razonSocial": "Gas Libertad S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 230111,
      "departamento": "Tacna"
    }
  },
  {
    "_id": 21,
    "codOsinergmin": "PE-GLP-0021",
    "razonSocial": "Multigas del Sol S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70106,
      "departamento": "Callao"
    }
  },
  {
    "_id": 22,
    "codOsinergmin": "PE-GLP-0022",
    "razonSocial": "Gas Inca S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 110201,
      "departamento": "Ica"
    }
  },
  {
    "_id": 23,
    "codOsinergmin": "PE-GLP-0023",
    "razonSocial": "Gas Chan Chan S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 131201,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 24,
    "codOsinergmin": "PE-GLP-0024",
    "razonSocial": "Energía y Gas Costa Azul S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 230101,
      "departamento": "Tacna"
    }
  },
  {
    "_id": 25,
    "codOsinergmin": "PE-GLP-0025",
    "razonSocial": "Corporación Rímac S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150117,
      "departamento": "Lima"
    }
  },
  {
    "_id": 26,
    "codOsinergmin": "PE-GLP-0026",
    "razonSocial": "Petrogas Cordillera E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200104,
      "departamento": "Piura"
    }
  },
  {
    "_id": 27,
    "codOsinergmin": "PE-GLP-0027",
    "razonSocial": "GLP Villa Hermosa S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150118,
      "departamento": "Lima"
    }
  },
  {
    "_id": 28,
    "codOsinergmin": "PE-GLP-0028",
    "razonSocial": "Inversiones Volcán S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40122,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 29,
    "codOsinergmin": "PE-GLP-0029",
    "razonSocial": "Gas Chalaca S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70106,
      "departamento": "Callao"
    }
  },
  {
    "_id": 30,
    "codOsinergmin": "PE-GLP-0030",
    "razonSocial": "Envasadora del Sol S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 250107,
      "departamento": "Ucayali"
    }
  },
  {
    "_id": 31,
    "codOsinergmin": "PE-GLP-0031",
    "razonSocial": "Gasocentro Wanchaq S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 80601,
      "departamento": "Cusco"
    }
  },
  {
    "_id": 32,
    "codOsinergmin": "PE-GLP-0032",
    "razonSocial": "Gasocentro Costa Azul E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 120101,
      "departamento": "Junín"
    }
  },
  {
    "_id": 33,
    "codOsinergmin": "PE-GLP-0033",
    "razonSocial": "Multigas del Pacífico S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70103,
      "departamento": "Callao"
    }
  },
  {
    "_id": 34,
    "codOsinergmin": "PE-GLP-0034",
    "razonSocial": "Gas Santa Rosa S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 211101,
      "departamento": "Puno"
    }
  },
  {
    "_id": 35,
    "codOsinergmin": "PE-GLP-0035",
    "razonSocial": "Distribuidora Callao S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70101,
      "departamento": "Callao"
    }
  },
  {
    "_id": 36,
    "codOsinergmin": "PE-GLP-0036",
    "razonSocial": "Gasocentro Ica S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 110101,
      "departamento": "Ica"
    }
  },
  {
    "_id": 37,
    "codOsinergmin": "PE-GLP-0037",
    "razonSocial": "Petrogas Valle Verde S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70106,
      "departamento": "Callao"
    }
  },
  {
    "_id": 38,
    "codOsinergmin": "PE-GLP-0038",
    "razonSocial": "Distribuidora Progreso S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40701,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 39,
    "codOsinergmin": "PE-GLP-0039",
    "razonSocial": "Multigas Central S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150119,
      "departamento": "Lima"
    }
  },
  {
    "_id": 40,
    "codOsinergmin": "PE-GLP-0040",
    "razonSocial": "Petrogas Lima Sur S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150103,
      "departamento": "Lima"
    }
  },
  {
    "_id": 41,
    "codOsinergmin": "PE-GLP-0041",
    "razonSocial": "Gasocentro Lurín E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150119,
      "departamento": "Lima"
    }
  },
  {
    "_id": 42,
    "codOsinergmin": "PE-GLP-0042",
    "razonSocial": "GLP Progreso E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 120114,
      "departamento": "Junín"
    }
  },
  {
    "_id": 43,
    "codOsinergmin": "PE-GLP-0043",
    "razonSocial": "GLP Central E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150509,
      "departamento": "Lima"
    }
  },
  {
    "_id": 44,
    "codOsinergmin": "PE-GLP-0044",
    "razonSocial": "Corporación Santa Rosa S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150135,
      "departamento": "Lima"
    }
  },
  {
    "_id": 45,
    "codOsinergmin": "PE-GLP-0045",
    "razonSocial": "Inversiones Los Andes S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 60801,
      "departamento": "Cajamarca"
    }
  },
  {
    "_id": 46,
    "codOsinergmin": "PE-GLP-0046",
    "razonSocial": "Inversiones Villa Hermosa S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150101,
      "departamento": "Lima"
    }
  },
  {
    "_id": 47,
    "codOsinergmin": "PE-GLP-0047",
    "razonSocial": "Corporación San Cristóbal S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200601,
      "departamento": "Piura"
    }
  },
  {
    "_id": 48,
    "codOsinergmin": "PE-GLP-0048",
    "razonSocial": "Gasocentro Andino S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 21809,
      "departamento": "Áncash"
    }
  },
  {
    "_id": 49,
    "codOsinergmin": "PE-GLP-0049",
    "razonSocial": "Petrogas del Sol S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150117,
      "departamento": "Lima"
    }
  },
  {
    "_id": 50,
    "codOsinergmin": "PE-GLP-0050",
    "razonSocial": "Corporación Cordillera S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 130102,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 51,
    "codOsinergmin": "PE-GLP-0051",
    "razonSocial": "Grupo Cordillera E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70102,
      "departamento": "Callao"
    }
  },
  {
    "_id": 52,
    "codOsinergmin": "PE-GLP-0052",
    "razonSocial": "Inversiones Progreso S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 110501,
      "departamento": "Ica"
    }
  },
  {
    "_id": 53,
    "codOsinergmin": "PE-GLP-0053",
    "razonSocial": "Gas Sur S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200101,
      "departamento": "Piura"
    }
  },
  {
    "_id": 54,
    "codOsinergmin": "PE-GLP-0054",
    "razonSocial": "Distribuidora Lima Sur S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150132,
      "departamento": "Lima"
    }
  },
  {
    "_id": 55,
    "codOsinergmin": "PE-GLP-0055",
    "razonSocial": "Petrogas Chillón S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150106,
      "departamento": "Lima"
    }
  },
  {
    "_id": 56,
    "codOsinergmin": "PE-GLP-0056",
    "razonSocial": "Grupo Lima Norte S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150102,
      "departamento": "Lima"
    }
  },
  {
    "_id": 57,
    "codOsinergmin": "PE-GLP-0057",
    "razonSocial": "GLP Valle Verde S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150142,
      "departamento": "Lima"
    }
  },
  {
    "_id": 58,
    "codOsinergmin": "PE-GLP-0058",
    "razonSocial": "Inversiones Andino S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150128,
      "departamento": "Lima"
    }
  },
  {
    "_id": 59,
    "codOsinergmin": "PE-GLP-0059",
    "razonSocial": "GLP Villa Hermosa S.A.C.",
    "estado": "Inactivo",
    "ubicacion": {
      "codUbigeo": 150501,
      "departamento": "Lima"
    }
  },
  {
    "_id": 60,
    "codOsinergmin": "PE-GLP-0060",
    "razonSocial": "GLP Chillón S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150201,
      "departamento": "Lima"
    }
  },
  {
    "_id": 61,
    "codOsinergmin": "PE-GLP-0061",
    "razonSocial": "Distribuidora Norte S.A.C.",
    "estado": "Suspendido",
    "ubicacion": {
      "codUbigeo": 130401,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 62,
    "codOsinergmin": "PE-GLP-0062",
    "razonSocial": "GLP Ciudad Blanca S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40129,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 63,
    "codOsinergmin": "PE-GLP-0063",
    "razonSocial": "Grupo Amazonas S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 160101,
      "departamento": "Loreto"
    }
  },
  {
    "_id": 64,
    "codOsinergmin": "PE-GLP-0064",
    "razonSocial": "Distribuidora Norte S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 190101,
      "departamento": "Pasco"
    }
  },
  {
    "_id": 65,
    "codOsinergmin": "PE-GLP-0065",
    "razonSocial": "Inversiones Costa Azul S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150125,
      "departamento": "Lima"
    }
  },
  {
    "_id": 66,
    "codOsinergmin": "PE-GLP-0066",
    "razonSocial": "Multigas Lima Este S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150601,
      "departamento": "Lima"
    }
  },
  {
    "_id": 67,
    "codOsinergmin": "PE-GLP-0067",
    "razonSocial": "Grupo Libertad S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 240101,
      "departamento": "Tumbes"
    }
  },
  {
    "_id": 68,
    "codOsinergmin": "PE-GLP-0068",
    "razonSocial": "GLP del Pacífico S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 130101,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 69,
    "codOsinergmin": "PE-GLP-0069",
    "razonSocial": "Inversiones Andino S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150118,
      "departamento": "Lima"
    }
  },
  {
    "_id": 70,
    "codOsinergmin": "PE-GLP-0070",
    "razonSocial": "Gasocentro Oriente S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150202,
      "departamento": "Lima"
    }
  },
  {
    "_id": 71,
    "codOsinergmin": "PE-GLP-0071",
    "razonSocial": "Corporación Oriente S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150132,
      "departamento": "Lima"
    }
  },
  {
    "_id": 72,
    "codOsinergmin": "PE-GLP-0072",
    "razonSocial": "Distribuidora Oriente S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150103,
      "departamento": "Lima"
    }
  },
  {
    "_id": 73,
    "codOsinergmin": "PE-GLP-0073",
    "razonSocial": "Grupo Santa Rosa S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 160201,
      "departamento": "Loreto"
    }
  },
  {
    "_id": 74,
    "codOsinergmin": "PE-GLP-0074",
    "razonSocial": "Inversiones Primavera S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150505,
      "departamento": "Lima"
    }
  },
  {
    "_id": 75,
    "codOsinergmin": "PE-GLP-0075",
    "razonSocial": "GLP Rímac S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150115,
      "departamento": "Lima"
    }
  },
  {
    "_id": 76,
    "codOsinergmin": "PE-GLP-0076",
    "razonSocial": "Inversiones Horizonte S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 60101,
      "departamento": "Cajamarca"
    }
  },
  {
    "_id": 77,
    "codOsinergmin": "PE-GLP-0077",
    "razonSocial": "Energía y Gas Muchik S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 140301,
      "departamento": "Lambayeque"
    }
  },
  {
    "_id": 78,
    "codOsinergmin": "PE-GLP-0078",
    "razonSocial": "Petrogas Santa Anita S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150143,
      "departamento": "Lima"
    }
  },
  {
    "_id": 79,
    "codOsinergmin": "PE-GLP-0079",
    "razonSocial": "Envasadora Chillón S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150801,
      "departamento": "Lima"
    }
  },
  {
    "_id": 80,
    "codOsinergmin": "PE-GLP-0080",
    "razonSocial": "Envasadora Sipán S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 140106,
      "departamento": "Lambayeque"
    }
  },
  {
    "_id": 81,
    "codOsinergmin": "PE-GLP-0081",
    "razonSocial": "GLP Costa Azul S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150106,
      "departamento": "Lima"
    }
  },
  {
    "_id": 82,
    "codOsinergmin": "PE-GLP-0082",
    "razonSocial": "Energía y Gas Primavera E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 210101,
      "departamento": "Puno"
    }
  },
  {
    "_id": 83,
    "codOsinergmin": "PE-GLP-0083",
    "razonSocial": "Energía y Gas Huallaga S.A.C.",
    "estado": "Inactivo",
    "ubicacion": {
      "codUbigeo": 220101,
      "departamento": "San Martín"
    }
  },
  {
    "_id": 84,
    "codOsinergmin": "PE-GLP-0084",
    "razonSocial": "Corporación Progreso S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200701,
      "departamento": "Piura"
    }
  },
  {
    "_id": 85,
    "codOsinergmin": "PE-GLP-0085",
    "razonSocial": "Petrogas Primavera S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70101,
      "departamento": "Callao"
    }
  },
  {
    "_id": 86,
    "codOsinergmin": "PE-GLP-0086",
    "razonSocial": "Inversiones Primavera S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 170101,
      "departamento": "Madre de Dios"
    }
  },
  {
    "_id": 87,
    "codOsinergmin": "PE-GLP-0087",
    "razonSocial": "Grupo Libertad E.I.R.L.",
    "estado": "Suspendido",
    "ubicacion": {
      "codUbigeo": 80105,
      "departamento": "Cusco"
    }
  },
  {
    "_id": 88,
    "codOsinergmin": "PE-GLP-0088",
    "razonSocial": "Gas Central S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 200104,
      "departamento": "Piura"
    }
  },
  {
    "_id": 89,
    "codOsinergmin": "PE-GLP-0089",
    "razonSocial": "Petrogas Sierra Verde S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150110,
      "departamento": "Lima"
    }
  },
  {
    "_id": 90,
    "codOsinergmin": "PE-GLP-0090",
    "razonSocial": "GLP Los Andes S.A.",
    "estado": "Inactivo",
    "ubicacion": {
      "codUbigeo": 40104,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 91,
    "codOsinergmin": "PE-GLP-0091",
    "razonSocial": "Petrogas Chan Chan S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 130104,
      "departamento": "La Libertad"
    }
  },
  {
    "_id": 92,
    "codOsinergmin": "PE-GLP-0092",
    "razonSocial": "Petrogas Cordillera S.A.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 50101,
      "departamento": "Ayacucho"
    }
  },
  {
    "_id": 93,
    "codOsinergmin": "PE-GLP-0093",
    "razonSocial": "GLP Sierra Verde S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150111,
      "departamento": "Lima"
    }
  },
  {
    "_id": 94,
    "codOsinergmin": "PE-GLP-0094",
    "razonSocial": "Corporación Inca S.A.C.",
    "estado": "Inactivo",
    "ubicacion": {
      "codUbigeo": 21801,
      "departamento": "Áncash"
    }
  },
  {
    "_id": 95,
    "codOsinergmin": "PE-GLP-0095",
    "razonSocial": "Gas Tahuantinsuyo E.I.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 70101,
      "departamento": "Callao"
    }
  },
  {
    "_id": 96,
    "codOsinergmin": "PE-GLP-0096",
    "razonSocial": "Inversiones Santa Rosa S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 100101,
      "departamento": "Huánuco"
    }
  },
  {
    "_id": 97,
    "codOsinergmin": "PE-GLP-0097",
    "razonSocial": "Gas Los Andes S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 40112,
      "departamento": "Arequipa"
    }
  },
  {
    "_id": 98,
    "codOsinergmin": "PE-GLP-0098",
    "razonSocial": "GLP Norte S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 30201,
      "departamento": "Apurímac"
    }
  },
  {
    "_id": 99,
    "codOsinergmin": "PE-GLP-0099",
    "razonSocial": "GLP San Cristóbal S.R.L.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 140101,
      "departamento": "Lambayeque"
    }
  },
  {
    "_id": 100,
    "codOsinergmin": "PE-GLP-0100",
    "razonSocial": "GLP Santa Rosa S.A.C.",
    "estado": "Activo",
    "ubicacion": {
      "codUbigeo": 150123,
      "departamento": "Lima"
    }
  }
]);

// ● Colección usuarios (120 documentos)
db.usuarios.insertMany([
  {
    "_id": 1,
    "nombres": "Carmen",
    "apellidos": "Yupanqui Paredes",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 1,
      "razonSocial": "Energía y Gas Andino S.A.C."
    }
  },
  {
    "_id": 2,
    "nombres": "Javier",
    "apellidos": "Cabrera Prado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 2,
      "razonSocial": "Energía y Gas San Cristóbal S.A.C."
    }
  },
  {
    "_id": 3,
    "nombres": "Isabel",
    "apellidos": "Arce Herrera",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 3,
      "razonSocial": "Gas Inca E.I.R.L."
    }
  },
  {
    "_id": 4,
    "nombres": "Mónica",
    "apellidos": "Vera Cruz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 4,
      "razonSocial": "Inversiones Primavera E.I.R.L."
    }
  },
  {
    "_id": 5,
    "nombres": "Valeria",
    "apellidos": "Delgado Herrera",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 5,
      "razonSocial": "Multigas San Cristóbal S.A.C."
    }
  },
  {
    "_id": 6,
    "nombres": "Julia",
    "apellidos": "Carrasco García",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 6,
      "razonSocial": "Corporación Horizonte S.A.C."
    }
  },
  {
    "_id": 7,
    "nombres": "Natalia",
    "apellidos": "García Ponce",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 7,
      "razonSocial": "Inversiones Libertad S.A.C."
    }
  },
  {
    "_id": 8,
    "nombres": "Álvaro",
    "apellidos": "Delgado Villanueva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 8,
      "razonSocial": "Envasadora Central S.A.C."
    }
  },
  {
    "_id": 9,
    "nombres": "Fernando",
    "apellidos": "Fernández Sánchez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 9,
      "razonSocial": "Multigas Primavera S.R.L."
    }
  },
  {
    "_id": 10,
    "nombres": "Teresa",
    "apellidos": "Reyes Chunga",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 10,
      "razonSocial": "Energía y Gas Inca E.I.R.L."
    }
  },
  {
    "_id": 11,
    "nombres": "Mario",
    "apellidos": "Vargas Silva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 11,
      "razonSocial": "Grupo Central S.A.C."
    }
  },
  {
    "_id": 12,
    "nombres": "Elena",
    "apellidos": "García Guerrero",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 12,
      "razonSocial": "Grupo Horizonte S.A.C."
    }
  },
  {
    "_id": 13,
    "nombres": "Álvaro",
    "apellidos": "Carrasco Silva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 13,
      "razonSocial": "Distribuidora Volcán E.I.R.L."
    }
  },
  {
    "_id": 14,
    "nombres": "Rosa",
    "apellidos": "Rueda Paredes",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 14,
      "razonSocial": "GLP Progreso S.A."
    }
  },
  {
    "_id": 15,
    "nombres": "Pilar",
    "apellidos": "Navarro Chávez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 15,
      "razonSocial": "Envasadora del Pacífico S.A.C."
    }
  },
  {
    "_id": 16,
    "nombres": "Roberto",
    "apellidos": "Reyes Flores",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 16,
      "razonSocial": "Energía y Gas Sierra Verde S.A."
    }
  },
  {
    "_id": 17,
    "nombres": "Patricia",
    "apellidos": "Rivas Rueda",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 17,
      "razonSocial": "Multigas Progreso S.R.L."
    }
  },
  {
    "_id": 18,
    "nombres": "Alberto",
    "apellidos": "Ferreyra Lozano",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 18,
      "razonSocial": "Energía y Gas Valle Verde S.A.C."
    }
  },
  {
    "_id": 19,
    "nombres": "Gabriela",
    "apellidos": "Castañeda Bellido",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 19,
      "razonSocial": "Multigas Cumbre S.A.C."
    }
  },
  {
    "_id": 20,
    "nombres": "Óscar",
    "apellidos": "Medina Quispe",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 20,
      "razonSocial": "Gas Libertad S.A.C."
    }
  },
  {
    "_id": 21,
    "nombres": "Mónica",
    "apellidos": "Zevallos Zevallos",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 21,
      "razonSocial": "Multigas del Sol S.A.C."
    }
  },
  {
    "_id": 22,
    "nombres": "Álvaro",
    "apellidos": "García Condori",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 22,
      "razonSocial": "Gas Inca S.A.C."
    }
  },
  {
    "_id": 23,
    "nombres": "Julia",
    "apellidos": "Salcedo Ferreyra",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 23,
      "razonSocial": "Gas Chan Chan S.A.C."
    }
  },
  {
    "_id": 24,
    "nombres": "Milagros",
    "apellidos": "Flores Vilca",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 24,
      "razonSocial": "Energía y Gas Costa Azul S.A."
    }
  },
  {
    "_id": 25,
    "nombres": "Mario",
    "apellidos": "Salcedo Mamani",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 25,
      "razonSocial": "Corporación Rímac S.A.C."
    }
  },
  {
    "_id": 26,
    "nombres": "Walter",
    "apellidos": "Ruiz Arce",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 26,
      "razonSocial": "Petrogas Cordillera E.I.R.L."
    }
  },
  {
    "_id": 27,
    "nombres": "Raúl",
    "apellidos": "Gómez Mendoza",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 27,
      "razonSocial": "GLP Villa Hermosa S.A."
    }
  },
  {
    "_id": 28,
    "nombres": "Carmen",
    "apellidos": "Montes Herrera",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 28,
      "razonSocial": "Inversiones Volcán S.A.C."
    }
  },
  {
    "_id": 29,
    "nombres": "María",
    "apellidos": "Pinedo Torres",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 29,
      "razonSocial": "Gas Chalaca S.A."
    }
  },
  {
    "_id": 30,
    "nombres": "Miguel",
    "apellidos": "Lozano Ayala",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 30,
      "razonSocial": "Envasadora del Sol S.A.C."
    }
  },
  {
    "_id": 31,
    "nombres": "Pilar",
    "apellidos": "Linares Núñez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 31,
      "razonSocial": "Gasocentro Wanchaq S.A.C."
    }
  },
  {
    "_id": 32,
    "nombres": "Lucía",
    "apellidos": "Cruz Castillo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 32,
      "razonSocial": "Gasocentro Costa Azul E.I.R.L."
    }
  },
  {
    "_id": 33,
    "nombres": "Manuel",
    "apellidos": "Tapia Cáceres",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 33,
      "razonSocial": "Multigas del Pacífico S.A.C."
    }
  },
  {
    "_id": 34,
    "nombres": "Miguel",
    "apellidos": "Fernández Cárdenas",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 34,
      "razonSocial": "Gas Santa Rosa S.R.L."
    }
  },
  {
    "_id": 35,
    "nombres": "Milagros",
    "apellidos": "Ccori Zevallos",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 35,
      "razonSocial": "Distribuidora Callao S.A.C."
    }
  },
  {
    "_id": 36,
    "nombres": "Lucía",
    "apellidos": "Ayala Campos",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 36,
      "razonSocial": "Gasocentro Ica S.A."
    }
  },
  {
    "_id": 37,
    "nombres": "Patricia",
    "apellidos": "Fernández Vilca",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 37,
      "razonSocial": "Petrogas Valle Verde S.R.L."
    }
  },
  {
    "_id": 38,
    "nombres": "Juan",
    "apellidos": "Cornejo García",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 38,
      "razonSocial": "Distribuidora Progreso S.A.C."
    }
  },
  {
    "_id": 39,
    "nombres": "Julia",
    "apellidos": "Herrera Ccori",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 39,
      "razonSocial": "Multigas Central S.A.C."
    }
  },
  {
    "_id": 40,
    "nombres": "Sandra",
    "apellidos": "Apaza Benavides",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 40,
      "razonSocial": "Petrogas Lima Sur S.A.C."
    }
  },
  {
    "_id": 41,
    "nombres": "Javier",
    "apellidos": "Huamán Benavides",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 41,
      "razonSocial": "Gasocentro Lurín E.I.R.L."
    }
  },
  {
    "_id": 42,
    "nombres": "Rubén",
    "apellidos": "Vera Chunga",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 42,
      "razonSocial": "GLP Progreso E.I.R.L."
    }
  },
  {
    "_id": 43,
    "nombres": "Andrés",
    "apellidos": "Cornejo Campos",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 43,
      "razonSocial": "GLP Central E.I.R.L."
    }
  },
  {
    "_id": 44,
    "nombres": "Walter",
    "apellidos": "Apaza Paz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 44,
      "razonSocial": "Corporación Santa Rosa S.A.C."
    }
  },
  {
    "_id": 45,
    "nombres": "Sandra",
    "apellidos": "Bravo Arce",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 45,
      "razonSocial": "Inversiones Los Andes S.A.C."
    }
  },
  {
    "_id": 46,
    "nombres": "Yesenia",
    "apellidos": "García Tapia",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 46,
      "razonSocial": "Inversiones Villa Hermosa S.A.C."
    }
  },
  {
    "_id": 47,
    "nombres": "Mario",
    "apellidos": "Carrasco Zevallos",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 47,
      "razonSocial": "Corporación San Cristóbal S.A.C."
    }
  },
  {
    "_id": 48,
    "nombres": "Flor",
    "apellidos": "García Reyes",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 48,
      "razonSocial": "Gasocentro Andino S.A.C."
    }
  },
  {
    "_id": 49,
    "nombres": "Teresa",
    "apellidos": "Paredes Torres",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 49,
      "razonSocial": "Petrogas del Sol S.A."
    }
  },
  {
    "_id": 50,
    "nombres": "Valeria",
    "apellidos": "Chávez Vera",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 50,
      "razonSocial": "Corporación Cordillera S.R.L."
    }
  },
  {
    "_id": 51,
    "nombres": "César",
    "apellidos": "Ríos Silva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 51,
      "razonSocial": "Grupo Cordillera E.I.R.L."
    }
  },
  {
    "_id": 52,
    "nombres": "Silvia",
    "apellidos": "Rojas León",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 52,
      "razonSocial": "Inversiones Progreso S.A.C."
    }
  },
  {
    "_id": 53,
    "nombres": "Elena",
    "apellidos": "Vargas Herrera",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 53,
      "razonSocial": "Gas Sur S.A."
    }
  },
  {
    "_id": 54,
    "nombres": "Carmen",
    "apellidos": "Castañeda Castañeda",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 54,
      "razonSocial": "Distribuidora Lima Sur S.A."
    }
  },
  {
    "_id": 55,
    "nombres": "Pedro",
    "apellidos": "Rojas Cuba",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 55,
      "razonSocial": "Petrogas Chillón S.A."
    }
  },
  {
    "_id": 56,
    "nombres": "Ana",
    "apellidos": "Gutiérrez Castañeda",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 56,
      "razonSocial": "Grupo Lima Norte S.R.L."
    }
  },
  {
    "_id": 57,
    "nombres": "Javier",
    "apellidos": "Reyes Vega",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 57,
      "razonSocial": "GLP Valle Verde S.A.C."
    }
  },
  {
    "_id": 58,
    "nombres": "Roberto",
    "apellidos": "Cuba Aguirre",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 58,
      "razonSocial": "Inversiones Andino S.A.C."
    }
  },
  {
    "_id": 59,
    "nombres": "Gabriela",
    "apellidos": "Zevallos Bustamante",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 59,
      "razonSocial": "GLP Villa Hermosa S.A.C."
    }
  },
  {
    "_id": 60,
    "nombres": "Víctor",
    "apellidos": "Pinto Salazar",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 60,
      "razonSocial": "GLP Chillón S.R.L."
    }
  },
  {
    "_id": 61,
    "nombres": "Rubén",
    "apellidos": "Tito Sandoval",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 61,
      "razonSocial": "Distribuidora Norte S.A.C."
    }
  },
  {
    "_id": 62,
    "nombres": "Lucía",
    "apellidos": "Quispe Sandoval",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 62,
      "razonSocial": "GLP Ciudad Blanca S.A.C."
    }
  },
  {
    "_id": 63,
    "nombres": "Pilar",
    "apellidos": "Rueda Bravo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 63,
      "razonSocial": "Grupo Amazonas S.A.C."
    }
  },
  {
    "_id": 64,
    "nombres": "Elena",
    "apellidos": "Delgado Zapata",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 64,
      "razonSocial": "Distribuidora Norte S.R.L."
    }
  },
  {
    "_id": 65,
    "nombres": "Pedro",
    "apellidos": "Silva Ortiz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 65,
      "razonSocial": "Inversiones Costa Azul S.A.C."
    }
  },
  {
    "_id": 66,
    "nombres": "Andrés",
    "apellidos": "Chávez Delgado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 66,
      "razonSocial": "Multigas Lima Este S.A.C."
    }
  },
  {
    "_id": 67,
    "nombres": "César",
    "apellidos": "Bravo Rivas",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 67,
      "razonSocial": "Grupo Libertad S.A.C."
    }
  },
  {
    "_id": 68,
    "nombres": "Diana",
    "apellidos": "Linares Flores",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 68,
      "razonSocial": "GLP del Pacífico S.A."
    }
  },
  {
    "_id": 69,
    "nombres": "Sofía",
    "apellidos": "Ugarte Ocampo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 69,
      "razonSocial": "Inversiones Andino S.R.L."
    }
  },
  {
    "_id": 70,
    "nombres": "Elena",
    "apellidos": "Apaza Mendoza",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 70,
      "razonSocial": "Gasocentro Oriente S.A.C."
    }
  },
  {
    "_id": 71,
    "nombres": "José",
    "apellidos": "Ugarte Cornejo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 71,
      "razonSocial": "Corporación Oriente S.A."
    }
  },
  {
    "_id": 72,
    "nombres": "Pedro",
    "apellidos": "Vargas Pinedo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 72,
      "razonSocial": "Distribuidora Oriente S.A.C."
    }
  },
  {
    "_id": 73,
    "nombres": "Luis",
    "apellidos": "Dávila Silva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 73,
      "razonSocial": "Grupo Santa Rosa S.R.L."
    }
  },
  {
    "_id": 74,
    "nombres": "Marta",
    "apellidos": "Palomino Delgado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 74,
      "razonSocial": "Inversiones Primavera S.A.C."
    }
  },
  {
    "_id": 75,
    "nombres": "Edwin",
    "apellidos": "Herrera Fernández",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 75,
      "razonSocial": "GLP Rímac S.A.C."
    }
  },
  {
    "_id": 76,
    "nombres": "Diego",
    "apellidos": "Prado Prado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 76,
      "razonSocial": "Inversiones Horizonte S.A."
    }
  },
  {
    "_id": 77,
    "nombres": "Raúl",
    "apellidos": "Ríos Ruiz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 77,
      "razonSocial": "Energía y Gas Muchik S.A.C."
    }
  },
  {
    "_id": 78,
    "nombres": "Daniel",
    "apellidos": "Flores Carrasco",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 78,
      "razonSocial": "Petrogas Santa Anita S.A.C."
    }
  },
  {
    "_id": 79,
    "nombres": "Marco",
    "apellidos": "Zapata Prado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 79,
      "razonSocial": "Envasadora Chillón S.A.C."
    }
  },
  {
    "_id": 80,
    "nombres": "Daniel",
    "apellidos": "Rivas Cornejo",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 80,
      "razonSocial": "Envasadora Sipán S.A.C."
    }
  },
  {
    "_id": 81,
    "nombres": "Valeria",
    "apellidos": "Cárdenas Aguirre",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 81,
      "razonSocial": "GLP Costa Azul S.A.C."
    }
  },
  {
    "_id": 82,
    "nombres": "Luz",
    "apellidos": "Ferreyra Dávila",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 82,
      "razonSocial": "Energía y Gas Primavera E.I.R.L."
    }
  },
  {
    "_id": 83,
    "nombres": "Claudia",
    "apellidos": "Prado Zapata",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 83,
      "razonSocial": "Energía y Gas Huallaga S.A.C."
    }
  },
  {
    "_id": 84,
    "nombres": "María",
    "apellidos": "Apaza Apaza",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 84,
      "razonSocial": "Corporación Progreso S.A."
    }
  },
  {
    "_id": 85,
    "nombres": "Pilar",
    "apellidos": "Condori Gutiérrez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 85,
      "razonSocial": "Petrogas Primavera S.A.C."
    }
  },
  {
    "_id": 86,
    "nombres": "Manuel",
    "apellidos": "Sandoval Gutiérrez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 86,
      "razonSocial": "Inversiones Primavera S.A."
    }
  },
  {
    "_id": 87,
    "nombres": "Mónica",
    "apellidos": "Ocampo Díaz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 87,
      "razonSocial": "Grupo Libertad E.I.R.L."
    }
  },
  {
    "_id": 88,
    "nombres": "Teresa",
    "apellidos": "Ponce Villanueva",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 88,
      "razonSocial": "Gas Central S.A.C."
    }
  },
  {
    "_id": 89,
    "nombres": "Rocío",
    "apellidos": "Rodríguez Ugarte",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 89,
      "razonSocial": "Petrogas Sierra Verde S.R.L."
    }
  },
  {
    "_id": 90,
    "nombres": "Raúl",
    "apellidos": "Rodríguez Díaz",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 90,
      "razonSocial": "GLP Los Andes S.A."
    }
  },
  {
    "_id": 91,
    "nombres": "Pedro",
    "apellidos": "Ccori Medina",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 91,
      "razonSocial": "Petrogas Chan Chan S.A.C."
    }
  },
  {
    "_id": 92,
    "nombres": "José",
    "apellidos": "Montes Fernández",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 92,
      "razonSocial": "Petrogas Cordillera S.A."
    }
  },
  {
    "_id": 93,
    "nombres": "Diana",
    "apellidos": "Apaza Pinto",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 93,
      "razonSocial": "GLP Sierra Verde S.R.L."
    }
  },
  {
    "_id": 94,
    "nombres": "Pedro",
    "apellidos": "Torres Sánchez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 94,
      "razonSocial": "Corporación Inca S.A.C."
    }
  },
  {
    "_id": 95,
    "nombres": "Marco",
    "apellidos": "Dávila Rosales",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 95,
      "razonSocial": "Gas Tahuantinsuyo E.I.R.L."
    }
  },
  {
    "_id": 96,
    "nombres": "Percy",
    "apellidos": "Ccori Rodríguez",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 96,
      "razonSocial": "Inversiones Santa Rosa S.A.C."
    }
  },
  {
    "_id": 97,
    "nombres": "Diego",
    "apellidos": "Mendoza Montes",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 97,
      "razonSocial": "Gas Los Andes S.A.C."
    }
  },
  {
    "_id": 98,
    "nombres": "Álvaro",
    "apellidos": "Villanueva León",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 98,
      "razonSocial": "GLP Norte S.R.L."
    }
  },
  {
    "_id": 99,
    "nombres": "Patricia",
    "apellidos": "Cruz Delgado",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 99,
      "razonSocial": "GLP San Cristóbal S.R.L."
    }
  },
  {
    "_id": 100,
    "nombres": "Pedro",
    "apellidos": "Vega Navarro",
    "rol": {
      "codRol": 4,
      "nombreRol": "Operador de planta"
    },
    "planta": {
      "codPlan": 100,
      "razonSocial": "GLP Santa Rosa S.A.C."
    }
  },
  {
    "_id": 101,
    "nombres": "Javier",
    "apellidos": "Ugarte Guerrero",
    "rol": {
      "codRol": 9,
      "nombreRol": "Coordinador"
    },
    "planta": {
      "codPlan": 95,
      "razonSocial": "Gas Tahuantinsuyo E.I.R.L."
    }
  },
  {
    "_id": 102,
    "nombres": "Percy",
    "apellidos": "Ramírez Bravo",
    "rol": {
      "codRol": 6,
      "nombreRol": "Consulta"
    },
    "planta": {
      "codPlan": 20,
      "razonSocial": "Gas Libertad S.A.C."
    }
  },
  {
    "_id": 103,
    "nombres": "Edwin",
    "apellidos": "Ccori Reyes",
    "rol": {
      "codRol": 6,
      "nombreRol": "Consulta"
    },
    "planta": {
      "codPlan": 82,
      "razonSocial": "Energía y Gas Primavera E.I.R.L."
    }
  },
  {
    "_id": 104,
    "nombres": "Andrés",
    "apellidos": "Bustamante Cáceres",
    "rol": {
      "codRol": 5,
      "nombreRol": "Auditor"
    },
    "planta": {
      "codPlan": 26,
      "razonSocial": "Petrogas Cordillera E.I.R.L."
    }
  },
  {
    "_id": 105,
    "nombres": "Claudia",
    "apellidos": "Reyes Aguirre",
    "rol": {
      "codRol": 7,
      "nombreRol": "Legal"
    },
    "planta": {
      "codPlan": 90,
      "razonSocial": "GLP Los Andes S.A."
    }
  },
  {
    "_id": 106,
    "nombres": "Diana",
    "apellidos": "Cornejo Fernández",
    "rol": {
      "codRol": 7,
      "nombreRol": "Legal"
    },
    "planta": {
      "codPlan": 73,
      "razonSocial": "Grupo Santa Rosa S.R.L."
    }
  },
  {
    "_id": 107,
    "nombres": "Walter",
    "apellidos": "Flores Linares",
    "rol": {
      "codRol": 8,
      "nombreRol": "Técnico"
    },
    "planta": {
      "codPlan": 67,
      "razonSocial": "Grupo Libertad S.A.C."
    }
  },
  {
    "_id": 108,
    "nombres": "Luz",
    "apellidos": "Montes Gómez",
    "rol": {
      "codRol": 8,
      "nombreRol": "Técnico"
    },
    "planta": {
      "codPlan": 19,
      "razonSocial": "Multigas Cumbre S.A.C."
    }
  },
  {
    "_id": 109,
    "nombres": "Alberto",
    "apellidos": "Rodríguez Benavides",
    "rol": {
      "codRol": 8,
      "nombreRol": "Técnico"
    },
    "planta": {
      "codPlan": 24,
      "razonSocial": "Energía y Gas Costa Azul S.A."
    }
  },
  {
    "_id": 110,
    "nombres": "Julia",
    "apellidos": "Arévalo Ccori",
    "rol": {
      "codRol": 8,
      "nombreRol": "Técnico"
    },
    "planta": {
      "codPlan": 85,
      "razonSocial": "Petrogas Primavera S.A.C."
    }
  },
  {
    "_id": 111,
    "nombres": "Flor",
    "apellidos": "Silva Vilca",
    "rol": {
      "codRol": 8,
      "nombreRol": "Técnico"
    },
    "planta": {
      "codPlan": 28,
      "razonSocial": "Inversiones Volcán S.A.C."
    }
  },
  {
    "_id": 112,
    "nombres": "Edwin",
    "apellidos": "Cornejo Salcedo",
    "rol": {
      "codRol": 1,
      "nombreRol": "Administrador"
    },
    "planta": {
      "codPlan": 83,
      "razonSocial": "Energía y Gas Huallaga S.A.C."
    }
  },
  {
    "_id": 113,
    "nombres": "Javier",
    "apellidos": "Torres Aguirre",
    "rol": {
      "codRol": 1,
      "nombreRol": "Administrador"
    },
    "planta": {
      "codPlan": 16,
      "razonSocial": "Energía y Gas Sierra Verde S.A."
    }
  },
  {
    "_id": 114,
    "nombres": "Silvia",
    "apellidos": "Chávez Arévalo",
    "rol": {
      "codRol": 1,
      "nombreRol": "Administrador"
    },
    "planta": {
      "codPlan": 91,
      "razonSocial": "Petrogas Chan Chan S.A.C."
    }
  },
  {
    "_id": 115,
    "nombres": "Carlos",
    "apellidos": "Salazar León",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 46,
      "razonSocial": "Inversiones Villa Hermosa S.A.C."
    }
  },
  {
    "_id": 116,
    "nombres": "Luis",
    "apellidos": "Cáceres Ferreyra",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 78,
      "razonSocial": "Petrogas Santa Anita S.A.C."
    }
  },
  {
    "_id": 117,
    "nombres": "Rubén",
    "apellidos": "Linares Rodríguez",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 54,
      "razonSocial": "Distribuidora Lima Sur S.A."
    }
  },
  {
    "_id": 118,
    "nombres": "Manuel",
    "apellidos": "Quispe Chunga",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 6,
      "razonSocial": "Corporación Horizonte S.A.C."
    }
  },
  {
    "_id": 119,
    "nombres": "Walter",
    "apellidos": "Bellido Salazar",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 26,
      "razonSocial": "Petrogas Cordillera E.I.R.L."
    }
  },
  {
    "_id": 120,
    "nombres": "Walter",
    "apellidos": "Vilca Núñez",
    "rol": {
      "codRol": 2,
      "nombreRol": "Supervisor"
    },
    "planta": {
      "codPlan": 77,
      "razonSocial": "Energía y Gas Muchik S.A.C."
    }
  }
]);

// ● Colección inspectores (100 documentos)
db.inspectores.insertMany([
  {
    "_id": 1,
    "nombres": "Valeria",
    "apellidos": "Fernández Delgado",
    "estado": "Activo"
  },
  {
    "_id": 2,
    "nombres": "Jorge",
    "apellidos": "Ponce Ugarte",
    "estado": "Activo"
  },
  {
    "_id": 3,
    "nombres": "Sandra",
    "apellidos": "Espinoza Salcedo",
    "estado": "Activo"
  },
  {
    "_id": 4,
    "nombres": "Elena",
    "apellidos": "Quispe Apaza",
    "estado": "Activo"
  },
  {
    "_id": 5,
    "nombres": "Carmen",
    "apellidos": "Ponce Ocampo",
    "estado": "Activo"
  },
  {
    "_id": 6,
    "nombres": "Patricia",
    "apellidos": "Díaz Villanueva",
    "estado": "Activo"
  },
  {
    "_id": 7,
    "nombres": "Marco",
    "apellidos": "Prado Ramírez",
    "estado": "Activo"
  },
  {
    "_id": 8,
    "nombres": "Fernando",
    "apellidos": "Guerrero Rivas",
    "estado": "Activo"
  },
  {
    "_id": 9,
    "nombres": "Víctor",
    "apellidos": "Herrera Pinto",
    "estado": "Activo"
  },
  {
    "_id": 10,
    "nombres": "Diana",
    "apellidos": "Medina Villanueva",
    "estado": "Activo"
  },
  {
    "_id": 11,
    "nombres": "Karen",
    "apellidos": "Castillo Rodríguez",
    "estado": "Activo"
  },
  {
    "_id": 12,
    "nombres": "Jorge",
    "apellidos": "Castañeda Vera",
    "estado": "Activo"
  },
  {
    "_id": 13,
    "nombres": "Jorge",
    "apellidos": "León Montes",
    "estado": "Activo"
  },
  {
    "_id": 14,
    "nombres": "Hugo",
    "apellidos": "Rojas Apaza",
    "estado": "Activo"
  },
  {
    "_id": 15,
    "nombres": "Sandra",
    "apellidos": "Cáceres Gómez",
    "estado": "Activo"
  },
  {
    "_id": 16,
    "nombres": "Edwin",
    "apellidos": "Arévalo Mendoza",
    "estado": "Activo"
  },
  {
    "_id": 17,
    "nombres": "Flor",
    "apellidos": "Herrera Cabrera",
    "estado": "Inactivo"
  },
  {
    "_id": 18,
    "nombres": "Raúl",
    "apellidos": "Rosales Flores",
    "estado": "Inactivo"
  },
  {
    "_id": 19,
    "nombres": "Gabriela",
    "apellidos": "Cabrera Ugarte",
    "estado": "Inactivo"
  },
  {
    "_id": 20,
    "nombres": "Walter",
    "apellidos": "Bustamante Bravo",
    "estado": "Activo"
  },
  {
    "_id": 21,
    "nombres": "Juan",
    "apellidos": "Paredes Rueda",
    "estado": "Activo"
  },
  {
    "_id": 22,
    "nombres": "Carlos",
    "apellidos": "Zapata Benavides",
    "estado": "Activo"
  },
  {
    "_id": 23,
    "nombres": "Carmen",
    "apellidos": "Ramírez Tito",
    "estado": "Activo"
  },
  {
    "_id": 24,
    "nombres": "Isabel",
    "apellidos": "Ayala Vega",
    "estado": "Inactivo"
  },
  {
    "_id": 25,
    "nombres": "Elena",
    "apellidos": "Montes Cruz",
    "estado": "Activo"
  },
  {
    "_id": 26,
    "nombres": "Sandra",
    "apellidos": "Herrera Vera",
    "estado": "Activo"
  },
  {
    "_id": 27,
    "nombres": "Andrés",
    "apellidos": "Palomino Condori",
    "estado": "Activo"
  },
  {
    "_id": 28,
    "nombres": "Sandra",
    "apellidos": "Tito Herrera",
    "estado": "Activo"
  },
  {
    "_id": 29,
    "nombres": "Gabriela",
    "apellidos": "Medina Castañeda",
    "estado": "Activo"
  },
  {
    "_id": 30,
    "nombres": "Hugo",
    "apellidos": "Rojas Campos",
    "estado": "Activo"
  },
  {
    "_id": 31,
    "nombres": "Javier",
    "apellidos": "Soto Ferreyra",
    "estado": "Activo"
  },
  {
    "_id": 32,
    "nombres": "Álvaro",
    "apellidos": "Salcedo Ayala",
    "estado": "Activo"
  },
  {
    "_id": 33,
    "nombres": "Lucía",
    "apellidos": "Valdivia Ruiz",
    "estado": "Activo"
  },
  {
    "_id": 34,
    "nombres": "Óscar",
    "apellidos": "Huamán Carrasco",
    "estado": "Activo"
  },
  {
    "_id": 35,
    "nombres": "Claudia",
    "apellidos": "Díaz Fernández",
    "estado": "Activo"
  },
  {
    "_id": 36,
    "nombres": "Jorge",
    "apellidos": "Reyes Castañeda",
    "estado": "Activo"
  },
  {
    "_id": 37,
    "nombres": "Gladys",
    "apellidos": "Tapia Cáceres",
    "estado": "Activo"
  },
  {
    "_id": 38,
    "nombres": "Pedro",
    "apellidos": "Gómez Campos",
    "estado": "Activo"
  },
  {
    "_id": 39,
    "nombres": "Patricia",
    "apellidos": "Cabrera Soto",
    "estado": "Activo"
  },
  {
    "_id": 40,
    "nombres": "Luz",
    "apellidos": "Chunga Cáceres",
    "estado": "Activo"
  },
  {
    "_id": 41,
    "nombres": "Verónica",
    "apellidos": "Chávez Cabrera",
    "estado": "Activo"
  },
  {
    "_id": 42,
    "nombres": "Luz",
    "apellidos": "Mejía Rojas",
    "estado": "Activo"
  },
  {
    "_id": 43,
    "nombres": "Gladys",
    "apellidos": "Ramírez Yupanqui",
    "estado": "Activo"
  },
  {
    "_id": 44,
    "nombres": "Miguel",
    "apellidos": "Paz Sánchez",
    "estado": "Activo"
  },
  {
    "_id": 45,
    "nombres": "Claudia",
    "apellidos": "Ferreyra Villanueva",
    "estado": "Activo"
  },
  {
    "_id": 46,
    "nombres": "Héctor",
    "apellidos": "Salazar Silva",
    "estado": "Activo"
  },
  {
    "_id": 47,
    "nombres": "Ricardo",
    "apellidos": "Palomino Ruiz",
    "estado": "Activo"
  },
  {
    "_id": 48,
    "nombres": "Marta",
    "apellidos": "Cuba Cárdenas",
    "estado": "Activo"
  },
  {
    "_id": 49,
    "nombres": "Mario",
    "apellidos": "Espinoza Castillo",
    "estado": "Activo"
  },
  {
    "_id": 50,
    "nombres": "Sandra",
    "apellidos": "Sandoval Mendoza",
    "estado": "Activo"
  },
  {
    "_id": 51,
    "nombres": "Gladys",
    "apellidos": "Quispe Palomino",
    "estado": "Activo"
  },
  {
    "_id": 52,
    "nombres": "Óscar",
    "apellidos": "Cabrera Pinedo",
    "estado": "Activo"
  },
  {
    "_id": 53,
    "nombres": "Luz",
    "apellidos": "Chávez Núñez",
    "estado": "Activo"
  },
  {
    "_id": 54,
    "nombres": "Mónica",
    "apellidos": "Palomino Ponce",
    "estado": "Activo"
  },
  {
    "_id": 55,
    "nombres": "Lucía",
    "apellidos": "Villanueva Delgado",
    "estado": "Activo"
  },
  {
    "_id": 56,
    "nombres": "Natalia",
    "apellidos": "Mendoza Herrera",
    "estado": "Activo"
  },
  {
    "_id": 57,
    "nombres": "Manuel",
    "apellidos": "Mamani Torres",
    "estado": "Activo"
  },
  {
    "_id": 58,
    "nombres": "Mario",
    "apellidos": "Rojas Cabrera",
    "estado": "Activo"
  },
  {
    "_id": 59,
    "nombres": "Valeria",
    "apellidos": "Pinedo Arce",
    "estado": "Inactivo"
  },
  {
    "_id": 60,
    "nombres": "Miguel",
    "apellidos": "Rueda Castillo",
    "estado": "Activo"
  },
  {
    "_id": 61,
    "nombres": "Flor",
    "apellidos": "Ferreyra Zapata",
    "estado": "Activo"
  },
  {
    "_id": 62,
    "nombres": "Mario",
    "apellidos": "Ferreyra Sandoval",
    "estado": "Activo"
  },
  {
    "_id": 63,
    "nombres": "Juan",
    "apellidos": "Rojas Rosales",
    "estado": "Activo"
  },
  {
    "_id": 64,
    "nombres": "Edwin",
    "apellidos": "Arce Ugarte",
    "estado": "Inactivo"
  },
  {
    "_id": 65,
    "nombres": "Mario",
    "apellidos": "Bravo Paz",
    "estado": "Activo"
  },
  {
    "_id": 66,
    "nombres": "Claudia",
    "apellidos": "Dávila Dávila",
    "estado": "Activo"
  },
  {
    "_id": 67,
    "nombres": "Rosa",
    "apellidos": "Montes Espinoza",
    "estado": "Activo"
  },
  {
    "_id": 68,
    "nombres": "Sofía",
    "apellidos": "Ponce Reyes",
    "estado": "Activo"
  },
  {
    "_id": 69,
    "nombres": "Víctor",
    "apellidos": "Delgado Condori",
    "estado": "Activo"
  },
  {
    "_id": 70,
    "nombres": "María",
    "apellidos": "Tapia Gómez",
    "estado": "Activo"
  },
  {
    "_id": 71,
    "nombres": "Rosa",
    "apellidos": "Linares Rivas",
    "estado": "Activo"
  },
  {
    "_id": 72,
    "nombres": "Marco",
    "apellidos": "Silva Rivas",
    "estado": "Activo"
  },
  {
    "_id": 73,
    "nombres": "Silvia",
    "apellidos": "Salcedo Ortiz",
    "estado": "Activo"
  },
  {
    "_id": 74,
    "nombres": "Flor",
    "apellidos": "Cárdenas Ruiz",
    "estado": "Activo"
  },
  {
    "_id": 75,
    "nombres": "Luis",
    "apellidos": "Castillo Ponce",
    "estado": "Activo"
  },
  {
    "_id": 76,
    "nombres": "Luz",
    "apellidos": "Rivas Reyes",
    "estado": "Activo"
  },
  {
    "_id": 77,
    "nombres": "Gladys",
    "apellidos": "Arce Condori",
    "estado": "Activo"
  },
  {
    "_id": 78,
    "nombres": "Miguel",
    "apellidos": "Herrera Prado",
    "estado": "Activo"
  },
  {
    "_id": 79,
    "nombres": "Sofía",
    "apellidos": "Soto Ríos",
    "estado": "Inactivo"
  },
  {
    "_id": 80,
    "nombres": "Sofía",
    "apellidos": "Navarro Cruz",
    "estado": "Activo"
  },
  {
    "_id": 81,
    "nombres": "Luz",
    "apellidos": "Zapata Quispe",
    "estado": "Activo"
  },
  {
    "_id": 82,
    "nombres": "Milagros",
    "apellidos": "Delgado Tapia",
    "estado": "Activo"
  },
  {
    "_id": 83,
    "nombres": "Luz",
    "apellidos": "Rodríguez Arévalo",
    "estado": "Activo"
  },
  {
    "_id": 84,
    "nombres": "Raúl",
    "apellidos": "Paz Vega",
    "estado": "Activo"
  },
  {
    "_id": 85,
    "nombres": "Sandra",
    "apellidos": "Paz Fernández",
    "estado": "Activo"
  },
  {
    "_id": 86,
    "nombres": "Elena",
    "apellidos": "Salazar Condori",
    "estado": "Activo"
  },
  {
    "_id": 87,
    "nombres": "Rocío",
    "apellidos": "Castañeda Medina",
    "estado": "Activo"
  },
  {
    "_id": 88,
    "nombres": "Diana",
    "apellidos": "Zapata Rivas",
    "estado": "Activo"
  },
  {
    "_id": 89,
    "nombres": "Elena",
    "apellidos": "Rivas Quispe",
    "estado": "Activo"
  },
  {
    "_id": 90,
    "nombres": "Flor",
    "apellidos": "Silva Yupanqui",
    "estado": "Activo"
  },
  {
    "_id": 91,
    "nombres": "Karen",
    "apellidos": "Soto Cáceres",
    "estado": "Activo"
  },
  {
    "_id": 92,
    "nombres": "Valeria",
    "apellidos": "Salazar Vega",
    "estado": "Activo"
  },
  {
    "_id": 93,
    "nombres": "Víctor",
    "apellidos": "Reyes Zapata",
    "estado": "Activo"
  },
  {
    "_id": 94,
    "nombres": "José",
    "apellidos": "Rivas Ortiz",
    "estado": "Activo"
  },
  {
    "_id": 95,
    "nombres": "Roberto",
    "apellidos": "Ramírez Salazar",
    "estado": "Activo"
  },
  {
    "_id": 96,
    "nombres": "Raúl",
    "apellidos": "Carrasco Rueda",
    "estado": "Activo"
  },
  {
    "_id": 97,
    "nombres": "Roberto",
    "apellidos": "Cáceres Pinto",
    "estado": "Activo"
  },
  {
    "_id": 98,
    "nombres": "Gladys",
    "apellidos": "Castañeda Chunga",
    "estado": "Activo"
  },
  {
    "_id": 99,
    "nombres": "Patricia",
    "apellidos": "Bravo Castañeda",
    "estado": "Activo"
  },
  {
    "_id": 100,
    "nombres": "Ana",
    "apellidos": "Yupanqui Yupanqui",
    "estado": "Activo"
  }
]);

// ● Colección cilindros (300 documentos)
db.cilindros.insertMany([
  {"_id": 1, "serie": "CIL-2022-00001", "codBarras": "7750001000013", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2022-04-25T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-07T10:15:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-06-12T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-06-12T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-06-12T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-06-12T13:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0030"}, {"fechaCambio": ISODate("2026-06-12T20:24:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-06-13T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 2, "serie": "CIL-2024-00002", "codBarras": "7750001000020", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-09-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 55, "razonSocial": "Petrogas Chillón S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-25T09:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-26T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-11-26T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-05-01T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Oxidación avanzada en el casco del cilindro"}, {"fechaCambio": ISODate("2026-05-01T16:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0023"}, {"fechaCambio": ISODate("2026-05-03T06:38:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2026-05-06T11:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 3, "serie": "CIL-2018-00003", "codBarras": "7750001000037", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-01-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-07-28T08:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 4, "serie": "CIL-2015-00004", "codBarras": "7750001000044", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2026-01-21T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 53, "razonSocial": "Gas Sur S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-04-15T08:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-06T15:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 09/2025"}, {"fechaCambio": ISODate("2026-01-06T16:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0004"}, {"fechaCambio": ISODate("2026-01-11T15:14:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-01-21T14:22:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 5, "serie": "CIL-2014-00005", "codBarras": "7750001000051", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2024-12-07T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 17, "razonSocial": "Multigas Progreso S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-11-18T08:01:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-19T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Ranuras o rayaduras profundas en el casco"}, {"fechaCambio": ISODate("2026-06-19T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0032"}, {"fechaCambio": ISODate("2026-07-01T11:25:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 6, "serie": "CIL-2021-00006", "codBarras": "7750001000068", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2026-06-28T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 77, "razonSocial": "Energía y Gas Muchik S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-21T09:28:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-08T10:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}]},
  {"_id": 7, "serie": "CIL-2023-00007", "codBarras": "7750001000075", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-06-15T00:00:00Z"), "estadoActual": {"codEstado": 4, "nombreEstado": "Inmovilizado"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-24T09:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-30T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga leve en la rosca de unión de la válvula"}, {"fechaCambio": ISODate("2026-09-30T16:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0052"}]},
  {"_id": 8, "serie": "CIL-2024-00008", "codBarras": "7750001000082", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-07-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-07-23T10:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 9, "serie": "CIL-2022-00009", "codBarras": "7750001000099", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-01-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 2, "razonSocial": "Energía y Gas San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-18T09:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 10, "serie": "CIL-2021-00010", "codBarras": "7750001000105", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2021-11-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 7, "razonSocial": "Inversiones Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-16T09:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-06-29T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-06-29T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 11, "serie": "CIL-2012-00011", "codBarras": "7750001000112", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-07-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 16, "razonSocial": "Energía y Gas Sierra Verde S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-05T08:59:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 12, "serie": "CIL-2019-00012", "codBarras": "7750001000129", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-10-02T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 97, "razonSocial": "Gas Los Andes S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-30T10:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-09-26T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-09-26T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-08-26T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-08-26T10:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0044"}, {"fechaCambio": ISODate("2026-08-31T10:09:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-09-10T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 13, "serie": "CIL-2019-00013", "codBarras": "7750001000136", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2024-06-19T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 69, "razonSocial": "Inversiones Andino S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-07T10:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 14, "serie": "CIL-2020-00014", "codBarras": "7750001000143", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2025-04-06T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 34, "razonSocial": "Gas Santa Rosa S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-03T10:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-15T10:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Ranuras o rayaduras profundas en el casco"}, {"fechaCambio": ISODate("2025-08-15T11:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0008"}, {"fechaCambio": ISODate("2025-08-18T04:03:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por ranuras o rayaduras profundas"}, {"fechaCambio": ISODate("2025-08-23T14:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T15:20:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 15, "serie": "CIL-2024-00015", "codBarras": "7750001000150", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-06-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 81, "razonSocial": "GLP Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-07-19T09:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 16, "serie": "CIL-2019-00016", "codBarras": "7750001000167", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2019-03-08T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 13, "razonSocial": "Distribuidora Volcán E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-04-02T09:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-11T12:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2024"}, {"fechaCambio": ISODate("2026-09-11T13:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0050"}, {"fechaCambio": ISODate("2026-10-02T15:28:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}, {"fechaCambio": ISODate("2026-10-26T11:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2024"}]},
  {"_id": 17, "serie": "CIL-2023-00017", "codBarras": "7750001000174", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-07-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 36, "razonSocial": "Gasocentro Ica S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-09-14T09:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 18, "serie": "CIL-2012-00018", "codBarras": "7750001000181", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2022-08-09T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-03-24T09:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 19, "serie": "CIL-2010-00019", "codBarras": "7750001000198", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2021-01-02T00:00:00Z"), "estadoActual": {"codEstado": 9, "nombreEstado": "Dado de baja"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-05-18T10:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-25T15:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2025-07-25T16:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0004"}, {"fechaCambio": ISODate("2025-07-28T22:16:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2025-08-04T11:00:00Z"), "codEstado": 9, "nombreEstado": "Dado de baja", "motivo": "Cilindro dado de baja definitivamente"}]},
  {"_id": 20, "serie": "CIL-2023-00020", "codBarras": "7750001000204", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-09-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 67, "razonSocial": "Grupo Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-22T10:40:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 21, "serie": "CIL-2020-00021", "codBarras": "7750001000211", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-02-28T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 16, "razonSocial": "Energía y Gas Sierra Verde S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-07T10:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-05-18T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-05-18T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T12:45:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 22, "serie": "CIL-2020-00022", "codBarras": "7750001000228", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2025-04-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-11-03T10:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-04T15:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2025-11-30T10:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 23, "serie": "CIL-2022-00023", "codBarras": "7750001000235", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-11-08T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-27T09:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-07-17T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-4.50 kg)"}, {"fechaCambio": ISODate("2026-08-17T14:34:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 24, "serie": "CIL-2023-00024", "codBarras": "7750001000242", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2024-01-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 75, "razonSocial": "GLP Rímac S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-02-16T10:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-08T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-04-08T12:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0014"}, {"fechaCambio": ISODate("2026-04-08T21:02:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-04-09T16:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 25, "serie": "CIL-2015-00025", "codBarras": "7750001000259", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-10-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 72, "razonSocial": "Distribuidora Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-10-01T10:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 26, "serie": "CIL-2016-00026", "codBarras": "7750001000266", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2026-01-31T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 93, "razonSocial": "GLP Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-11-26T08:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 27, "serie": "CIL-2025-00027", "codBarras": "7750001000273", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-09-16T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A."}, "historialEstados": [{"fechaCambio": ISODate("2025-11-02T09:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 28, "serie": "CIL-2025-00028", "codBarras": "7750001000280", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-03-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-05-13T08:21:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-11T09:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-11-11T09:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0020"}, {"fechaCambio": ISODate("2025-11-12T03:20:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2025-11-13T15:41:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2025-11-20T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-11-20T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 29, "serie": "CIL-2015-00029", "codBarras": "7750001000297", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2025-07-03T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-12T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-03T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-04-19T10:57:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 30, "serie": "CIL-2025-00030", "codBarras": "7750001000303", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2025-06-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 44, "razonSocial": "Corporación Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-06-21T09:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-03-09T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (13.65 kg) difiere del valor marcado (15.15 kg)"}, {"fechaCambio": ISODate("2026-03-15T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-08-28T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-09-05T16:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 31, "serie": "CIL-2021-00031", "codBarras": "7750001000310", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2026-08-15T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 78, "razonSocial": "Petrogas Santa Anita S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-10-03T10:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-01T15:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-01-09T10:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T11:08:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 32, "serie": "CIL-2012-00032", "codBarras": "7750001000327", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-01-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-02T09:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-08-08T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-08-08T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-08-08T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2025-08-28T10:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 33, "serie": "CIL-2018-00033", "codBarras": "7750001000334", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2026-04-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 86, "razonSocial": "Inversiones Primavera S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-07-16T09:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-27T15:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 10/2023"}, {"fechaCambio": ISODate("2026-04-27T16:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0019"}, {"fechaCambio": ISODate("2026-04-27T21:53:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-04-28T10:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 34, "serie": "CIL-2020-00034", "codBarras": "7750001000341", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-07-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 9, "razonSocial": "Multigas Primavera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-12T09:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 35, "serie": "CIL-2020-00035", "codBarras": "7750001000358", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2025-02-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 38, "razonSocial": "Distribuidora Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-17T08:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 36, "serie": "CIL-2016-00036", "codBarras": "7750001000365", "marca": "Tecnogas", "fechaPruebaHidrostatica": null, "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 100, "razonSocial": "GLP Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-09-29T09:37:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-24T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2025-07-24T17:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0002"}, {"fechaCambio": ISODate("2025-08-04T10:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 37, "serie": "CIL-2022-00037", "codBarras": "7750001000372", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2022-03-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 10, "razonSocial": "Energía y Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-04-07T10:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 38, "serie": "CIL-2024-00038", "codBarras": "7750001000389", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2024-08-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-04T09:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 39, "serie": "CIL-2012-00039", "codBarras": "7750001000396", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2022-07-06T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 56, "razonSocial": "Grupo Lima Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-11-05T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-07-15T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-07-15T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-07-30T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Oxidación avanzada en el casco del cilindro"}, {"fechaCambio": ISODate("2025-07-30T17:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0005"}, {"fechaCambio": ISODate("2025-08-01T00:29:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2025-08-03T15:39:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T16:16:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 40, "serie": "CIL-2010-00040", "codBarras": "7750001000402", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2025-03-03T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 76, "razonSocial": "Inversiones Horizonte S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-05-25T09:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-07T11:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Ranuras o rayaduras profundas en el casco"}, {"fechaCambio": ISODate("2026-09-07T12:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0047"}, {"fechaCambio": ISODate("2026-09-21T15:57:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 41, "serie": "CIL-2022-00041", "codBarras": "7750001000419", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2022-06-24T00:00:00Z"), "estadoActual": {"codEstado": 4, "nombreEstado": "Inmovilizado"}, "planta": {"codPlan": 41, "razonSocial": "Gasocentro Lurín E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-29T10:06:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-03-06T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-03-06T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-10-03T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2025-10-03T12:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0015"}]},
  {"_id": 42, "serie": "CIL-2017-00042", "codBarras": "7750001000426", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2022-08-09T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 82, "razonSocial": "Energía y Gas Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-10-28T10:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 43, "serie": "CIL-2013-00043", "codBarras": "7750001000433", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-10-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 28, "razonSocial": "Inversiones Volcán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-26T08:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-07-04T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-07-04T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 44, "serie": "CIL-2020-00044", "codBarras": "7750001000440", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2025-04-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 28, "razonSocial": "Inversiones Volcán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-07-21T10:28:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 45, "serie": "CIL-2023-00045", "codBarras": "7750001000457", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-09-26T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 31, "razonSocial": "Gasocentro Wanchaq S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-18T09:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:57:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 46, "serie": "CIL-2015-00046", "codBarras": "7750001000464", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2020-11-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 95, "razonSocial": "Gas Tahuantinsuyo E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-07T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 47, "serie": "CIL-2016-00047", "codBarras": "7750001000471", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-01-13T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 76, "razonSocial": "Inversiones Horizonte S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-10-08T10:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T08:13:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 48, "serie": "CIL-2025-00048", "codBarras": "7750001000488", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-11-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 82, "razonSocial": "Energía y Gas Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2025-12-22T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 49, "serie": "CIL-2021-00049", "codBarras": "7750001000495", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-10-20T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 46, "razonSocial": "Inversiones Villa Hermosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-05T09:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 50, "serie": "CIL-2017-00050", "codBarras": "7750001000501", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2022-10-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 72, "razonSocial": "Distribuidora Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-26T08:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-08-12T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-08-12T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-09-09T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado superior al permitido (+2.82 kg)"}, {"fechaCambio": ISODate("2026-09-09T10:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0049"}, {"fechaCambio": ISODate("2026-09-11T14:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 51, "serie": "CIL-2023-00051", "codBarras": "7750001000518", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-04-27T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-18T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T08:21:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 52, "serie": "CIL-2022-00052", "codBarras": "7750001000525", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-07-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-05-23T08:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-02T14:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2026-01-25T14:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 53, "serie": "CIL-2019-00053", "codBarras": "7750001000532", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-11-02T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 19, "razonSocial": "Multigas Cumbre S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-01-11T08:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 54, "serie": "CIL-2023-00054", "codBarras": "7750001000549", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-10-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 17, "razonSocial": "Multigas Progreso S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-27T09:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-19T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-06-19T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0033"}, {"fechaCambio": ISODate("2026-06-24T10:24:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-07-04T10:24:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 55, "serie": "CIL-2017-00055", "codBarras": "7750001000556", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-10-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 95, "razonSocial": "Gas Tahuantinsuyo E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-22T10:52:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-02T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-01-02T17:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0002"}, {"fechaCambio": ISODate("2026-01-17T15:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 56, "serie": "CIL-2024-00056", "codBarras": "7750001000563", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-08-21T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 7, "razonSocial": "Inversiones Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-10-18T09:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-17T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-04-17T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0016"}, {"fechaCambio": ISODate("2026-04-17T19:45:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-04-18T14:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 57, "serie": "CIL-2012-00057", "codBarras": "7750001000570", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2022-05-12T00:00:00Z"), "estadoActual": {"codEstado": 5, "nombreEstado": "En mantenimiento"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-26T08:59:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-10-24T14:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Ranuras o rayaduras profundas en el casco"}, {"fechaCambio": ISODate("2025-10-24T15:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0016"}, {"fechaCambio": ISODate("2025-11-01T16:26:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por ranuras o rayaduras profundas"}]},
  {"_id": 58, "serie": "CIL-2021-00058", "codBarras": "7750001000587", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-07-10T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-12T08:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 59, "serie": "CIL-2017-00059", "codBarras": "7750001000594", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2022-12-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 69, "razonSocial": "Inversiones Andino S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-10-10T09:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 60, "serie": "CIL-2022-00060", "codBarras": "7750001000600", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-07-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 50, "razonSocial": "Corporación Cordillera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-10-21T09:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 61, "serie": "CIL-2014-00061", "codBarras": "7750001000617", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2026-08-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 21, "razonSocial": "Multigas del Sol S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-02-20T10:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-18T09:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 01/2025"}, {"fechaCambio": ISODate("2026-08-18T10:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0040"}, {"fechaCambio": ISODate("2026-08-21T17:51:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-08-28T10:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 62, "serie": "CIL-2025-00062", "codBarras": "7750001000624", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2025-01-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 32, "razonSocial": "Gasocentro Costa Azul E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2025-03-26T08:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-25T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-07-09T10:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 63, "serie": "CIL-2017-00063", "codBarras": "7750001000631", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-08-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-11-20T09:59:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-02-06T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-02-06T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 64, "serie": "CIL-2023-00064", "codBarras": "7750001000648", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-07-09T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 12, "razonSocial": "Grupo Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-26T10:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T13:45:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 65, "serie": "CIL-2021-00065", "codBarras": "7750001000655", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2026-03-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 46, "razonSocial": "Inversiones Villa Hermosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-14T10:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 66, "serie": "CIL-2020-00066", "codBarras": "7750001000662", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-10-22T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 96, "razonSocial": "Inversiones Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-20T10:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:53:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 67, "serie": "CIL-2021-00067", "codBarras": "7750001000679", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2026-05-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-05-29T10:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-04T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2026"}, {"fechaCambio": ISODate("2026-05-05T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2026"}, {"fechaCambio": ISODate("2026-05-05T10:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0024"}, {"fechaCambio": ISODate("2026-05-06T21:38:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-05-09T18:05:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-05-11T16:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-05-18T11:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 68, "serie": "CIL-2021-00068", "codBarras": "7750001000686", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-01-13T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 38, "razonSocial": "Distribuidora Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-05-03T10:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 69, "serie": "CIL-2023-00069", "codBarras": "7750001000693", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-08-24T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 34, "razonSocial": "Gas Santa Rosa S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-07T09:29:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-11-05T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-11-05T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T11:34:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 70, "serie": "CIL-2017-00070", "codBarras": "7750001000709", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-02-19T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-16T08:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 71, "serie": "CIL-2020-00071", "codBarras": "7750001000716", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2025-07-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-08-15T09:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-30T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-10-21T10:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 72, "serie": "CIL-2023-00072", "codBarras": "7750001000723", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-07-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-08T10:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-10T14:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-04-30T14:15:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 73, "serie": "CIL-2023-00073", "codBarras": "7750001000730", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-10-14T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-21T10:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-16T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-01-16T12:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0006"}, {"fechaCambio": ISODate("2026-01-19T03:50:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-01-24T11:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-05-13T12:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2026-06-17T10:06:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 74, "serie": "CIL-2013-00074", "codBarras": "7750001000747", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-10-03T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 88, "razonSocial": "Gas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-09T09:28:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-14T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-09-21T14:24:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 75, "serie": "CIL-2023-00075", "codBarras": "7750001000754", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-08-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 87, "razonSocial": "Grupo Libertad E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-09-17T10:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-25T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-09-10T14:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 76, "serie": "CIL-2021-00076", "codBarras": "7750001000761", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-01-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 5, "razonSocial": "Multigas San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-16T09:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 77, "serie": "CIL-2014-00077", "codBarras": "7750001000778", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2024-03-20T00:00:00Z"), "estadoActual": {"codEstado": 5, "nombreEstado": "En mantenimiento"}, "planta": {"codPlan": 83, "razonSocial": "Energía y Gas Huallaga S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-07T08:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-09T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cuello del cilindro con deformación"}, {"fechaCambio": ISODate("2026-04-09T15:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0015"}, {"fechaCambio": ISODate("2026-05-04T10:26:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por cuello deformado"}]},
  {"_id": 78, "serie": "CIL-2023-00078", "codBarras": "7750001000785", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-02-22T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 44, "razonSocial": "Corporación Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-29T09:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-06T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-02-06T17:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0009"}, {"fechaCambio": ISODate("2026-02-07T22:56:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-02-10T11:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-03-09T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión en la base del cilindro"}, {"fechaCambio": ISODate("2026-03-09T17:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0010"}, {"fechaCambio": ISODate("2026-03-23T15:49:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 79, "serie": "CIL-2018-00079", "codBarras": "7750001000792", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-11-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-27T08:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-26T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2026-06-26T12:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0036"}, {"fechaCambio": ISODate("2026-06-27T13:19:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2026-06-29T15:37:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 80, "serie": "CIL-2016-00080", "codBarras": "7750001000808", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2026-09-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 9, "razonSocial": "Multigas Primavera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-06T10:19:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 81, "serie": "CIL-2020-00081", "codBarras": "7750001000815", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2025-03-31T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 72, "razonSocial": "Distribuidora Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-03-30T10:12:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 82, "serie": "CIL-2014-00082", "codBarras": "7750001000822", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-12-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 67, "razonSocial": "Grupo Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-07T09:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 83, "serie": "CIL-2024-00083", "codBarras": "7750001000839", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-06-11T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-06-19T09:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-04T11:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga leve en la rosca de unión de la válvula"}, {"fechaCambio": ISODate("2025-07-04T11:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0001"}, {"fechaCambio": ISODate("2025-07-18T10:54:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 84, "serie": "CIL-2024-00084", "codBarras": "7750001000846", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2024-11-06T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 1, "razonSocial": "Energía y Gas Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-12-07T08:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-09-01T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cilindro de otra marca envasado sin autorización del titular"}, {"fechaCambio": ISODate("2025-09-01T13:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0011"}, {"fechaCambio": ISODate("2025-09-14T11:43:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-11-10T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}]},
  {"_id": 85, "serie": "CIL-2015-00085", "codBarras": "7750001000853", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-10-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-06-10T09:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-22T14:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-10-22T15:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0055"}, {"fechaCambio": ISODate("2026-10-28T13:27:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-11-09T10:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-11-10T09:24:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 86, "serie": "CIL-2018-00086", "codBarras": "7750001000860", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-03-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 92, "razonSocial": "Petrogas Cordillera S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-06-01T08:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-07-04T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-07-04T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-08-29T08:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2025-08-29T09:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0010"}, {"fechaCambio": ISODate("2025-08-31T02:52:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2025-09-03T15:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 87, "serie": "CIL-2014-00087", "codBarras": "7750001000877", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-10-13T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-14T08:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-05-24T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-05-24T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 88, "serie": "CIL-2018-00088", "codBarras": "7750001000884", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2023-10-12T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-10-23T08:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-01-12T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-01-12T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-11-10T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}]},
  {"_id": 89, "serie": "CIL-2022-00089", "codBarras": "7750001000891", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2023-01-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 26, "razonSocial": "Petrogas Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-16T09:24:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-22T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (38.79 kg) difiere del valor marcado (37.34 kg)"}, {"fechaCambio": ISODate("2026-04-28T15:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 90, "serie": "CIL-2023-00090", "codBarras": "7750001000907", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-03-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 45, "razonSocial": "Inversiones Los Andes S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-03-08T10:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-13T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2026-01-13T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-01-15T10:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.30 kg)"}, {"fechaCambio": ISODate("2026-02-17T11:06:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-03-20T14:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cuello del cilindro con deformación"}, {"fechaCambio": ISODate("2026-03-20T14:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0012"}, {"fechaCambio": ISODate("2026-03-23T14:51:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por cuello deformado"}, {"fechaCambio": ISODate("2026-03-29T16:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 91, "serie": "CIL-2023-00091", "codBarras": "7750001000914", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-05-30T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 36, "razonSocial": "Gasocentro Ica S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-16T10:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T11:14:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 92, "serie": "CIL-2016-00092", "codBarras": "7750001000921", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2026-04-13T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-26T09:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 93, "serie": "CIL-2018-00093", "codBarras": "7750001000938", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-06-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-04-01T10:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 94, "serie": "CIL-2021-00094", "codBarras": "7750001000945", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-04-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 47, "razonSocial": "Corporación San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-07T09:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-29T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cilindro de otra marca envasado sin autorización del titular"}, {"fechaCambio": ISODate("2026-01-09T15:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 95, "serie": "CIL-2018-00095", "codBarras": "7750001000952", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-05-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-17T10:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-03T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (35.88 kg) difiere del valor marcado (36.69 kg)"}, {"fechaCambio": ISODate("2026-04-08T11:01:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 96, "serie": "CIL-2025-00096", "codBarras": "7750001000969", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-12-25T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2025-12-21T08:19:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T16:26:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 97, "serie": "CIL-2023-00097", "codBarras": "7750001000976", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-11-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 84, "razonSocial": "Corporación Progreso S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-06T10:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-04T14:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2026-02-05T16:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 98, "serie": "CIL-2017-00098", "codBarras": "7750001000983", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-06-03T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-06-01T08:01:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T13:08:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 99, "serie": "CIL-2025-00099", "codBarras": "7750001000990", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2025-03-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-04-18T08:39:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 100, "serie": "CIL-2012-00100", "codBarras": "7750001001003", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-03-08T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 92, "razonSocial": "Petrogas Cordillera S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-02-22T09:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 101, "serie": "CIL-2021-00101", "codBarras": "7750001001010", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-05-07T00:00:00Z"), "estadoActual": {"codEstado": 5, "nombreEstado": "En mantenimiento"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-06-10T09:24:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-12-25T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-12-25T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-12-08T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-12-08T17:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0023"}, {"fechaCambio": ISODate("2025-12-15T15:51:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por válvula defectuosa"}]},
  {"_id": 102, "serie": "CIL-2019-00102", "codBarras": "7750001001027", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-09-26T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 82, "razonSocial": "Energía y Gas Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-16T10:19:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-08-07T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-08-07T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T08:52:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 103, "serie": "CIL-2018-00103", "codBarras": "7750001001034", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-01-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-02-15T08:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 104, "serie": "CIL-2017-00104", "codBarras": "7750001001041", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-03-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 38, "razonSocial": "Distribuidora Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-22T09:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 105, "serie": "CIL-2024-00105", "codBarras": "7750001001058", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-04-25T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 43, "razonSocial": "GLP Central E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-04-25T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 106, "serie": "CIL-2019-00106", "codBarras": "7750001001065", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-11-21T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-19T09:22:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T13:27:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 107, "serie": "CIL-2019-00107", "codBarras": "7750001001072", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-02-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 14, "razonSocial": "GLP Progreso S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-09T09:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-18T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2025-08-01T15:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-06-26T08:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-06-28T01:15:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-07-01T10:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 108, "serie": "CIL-2020-00108", "codBarras": "7750001001089", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2025-12-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 32, "razonSocial": "Gasocentro Costa Azul E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-22T09:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-25T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2026-07-20T16:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 109, "serie": "CIL-2019-00109", "codBarras": "7750001001096", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-10-19T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-11-16T08:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-03-06T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-03-06T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-07-17T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-08-25T10:32:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 110, "serie": "CIL-2016-00110", "codBarras": "7750001001102", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2021-10-08T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 4, "razonSocial": "Inversiones Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-29T09:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-29T12:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2025-09-21T10:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-01-29T15:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}]},
  {"_id": 111, "serie": "CIL-2014-00111", "codBarras": "7750001001119", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-03-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-10T10:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-12T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-1.70 kg)"}, {"fechaCambio": ISODate("2026-06-15T14:12:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-09-30T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-09-30T16:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0053"}, {"fechaCambio": ISODate("2026-10-03T15:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 112, "serie": "CIL-2021-00112", "codBarras": "7750001001126", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2026-10-21T00:00:00Z"), "estadoActual": {"codEstado": 4, "nombreEstado": "Inmovilizado"}, "planta": {"codPlan": 31, "razonSocial": "Gasocentro Wanchaq S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-06-24T09:41:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-11-09T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2026-11-09T14:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0057"}]},
  {"_id": 113, "serie": "CIL-2023-00113", "codBarras": "7750001001133", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2023-03-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-30T09:29:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-25T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2025-11-28T13:45:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2025-12-04T16:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 114, "serie": "CIL-2024-00114", "codBarras": "7750001001140", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-03-08T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 77, "razonSocial": "Energía y Gas Muchik S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-05-03T08:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-08T10:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-3.34 kg)"}, {"fechaCambio": ISODate("2026-06-08T15:08:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 115, "serie": "CIL-2025-00115", "codBarras": "7750001001157", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2026-01-16T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 76, "razonSocial": "Inversiones Horizonte S.A."}, "historialEstados": [{"fechaCambio": ISODate("2026-02-17T09:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-07T11:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2026-09-07T12:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0046"}, {"fechaCambio": ISODate("2026-09-16T11:44:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 116, "serie": "CIL-2022-00116", "codBarras": "7750001001164", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-03-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-24T10:04:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-03-11T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cuello del cilindro con deformación"}, {"fechaCambio": ISODate("2026-03-11T10:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0011"}, {"fechaCambio": ISODate("2026-03-24T15:23:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por cuello deformado"}, {"fechaCambio": ISODate("2026-05-01T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2026-05-17T15:21:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 117, "serie": "CIL-2025-00117", "codBarras": "7750001001171", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2025-12-11T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2026-01-13T08:04:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-03T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-1.78 kg)"}, {"fechaCambio": ISODate("2026-05-08T10:48:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 118, "serie": "CIL-2021-00118", "codBarras": "7750001001188", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2026-09-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-10-15T08:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 119, "serie": "CIL-2025-00119", "codBarras": "7750001001195", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-12-03T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 54, "razonSocial": "Distribuidora Lima Sur S.A."}, "historialEstados": [{"fechaCambio": ISODate("2026-01-23T08:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T16:38:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 120, "serie": "CIL-2023-00120", "codBarras": "7750001001201", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-01-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 66, "razonSocial": "Multigas Lima Este S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-24T09:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-12-10T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-12-10T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-12-12T08:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-01-10T16:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 121, "serie": "CIL-2018-00121", "codBarras": "7750001001218", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-11-07T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 54, "razonSocial": "Distribuidora Lima Sur S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-08T10:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-04T15:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2023"}, {"fechaCambio": ISODate("2025-11-05T13:45:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2025-11-07T10:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T16:15:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 122, "serie": "CIL-2015-00122", "codBarras": "7750001001225", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-03-18T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 22, "razonSocial": "Gas Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-03-28T08:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-30T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-04-30T13:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0022"}, {"fechaCambio": ISODate("2026-05-06T12:44:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-05-18T11:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T08:07:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 123, "serie": "CIL-2022-00123", "codBarras": "7750001001232", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2022-09-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 73, "razonSocial": "Grupo Santa Rosa S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-11-20T10:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-18T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2026-06-18T16:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0031"}, {"fechaCambio": ISODate("2026-06-21T07:37:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2026-06-26T14:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 124, "serie": "CIL-2019-00124", "codBarras": "7750001001249", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2024-08-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 22, "razonSocial": "Gas Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-05T08:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 125, "serie": "CIL-2015-00125", "codBarras": "7750001001256", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-05-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 64, "razonSocial": "Distribuidora Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-25T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 126, "serie": "CIL-2014-00126", "codBarras": "7750001001263", "marca": "Andes Steel", "fechaPruebaHidrostatica": null, "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 69, "razonSocial": "Inversiones Andino S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-04T09:15:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 127, "serie": "CIL-2016-00127", "codBarras": "7750001001270", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2021-08-04T00:00:00Z"), "estadoActual": {"codEstado": 6, "nombreEstado": "En prueba hidrostática"}, "planta": {"codPlan": 27, "razonSocial": "GLP Villa Hermosa S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-08-11T09:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-25T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 08/2026"}, {"fechaCambio": ISODate("2026-08-25T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0042"}, {"fechaCambio": ISODate("2026-09-11T15:08:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}]},
  {"_id": 128, "serie": "CIL-2016-00128", "codBarras": "7750001001287", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2026-02-27T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 100, "razonSocial": "GLP Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-29T08:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-24T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2025-07-24T17:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0003"}, {"fechaCambio": ISODate("2025-07-26T16:04:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2025-07-30T14:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T10:19:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 129, "serie": "CIL-2021-00129", "codBarras": "7750001001294", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2026-04-20T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 58, "razonSocial": "Inversiones Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-12-16T08:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:35:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 130, "serie": "CIL-2025-00130", "codBarras": "7750001001300", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2025-04-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2025-04-28T09:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T15:19:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 131, "serie": "CIL-2022-00131", "codBarras": "7750001001317", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2022-06-09T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-11T09:04:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-21T17:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-11-21T17:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0021"}, {"fechaCambio": ISODate("2025-11-24T16:29:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2025-11-30T15:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-11-10T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.96 kg)"}]},
  {"_id": 132, "serie": "CIL-2024-00132", "codBarras": "7750001001324", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-05-24T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 25, "razonSocial": "Corporación Rímac S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-09-13T09:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T08:25:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 133, "serie": "CIL-2024-00133", "codBarras": "7750001001331", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-11-26T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-22T08:04:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-10-09T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-10-09T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-02-23T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-02-24T19:02:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-02-27T10:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T09:27:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 134, "serie": "CIL-2022-00134", "codBarras": "7750001001348", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-04-16T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-11T09:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-07-28T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-08-01T00:01:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-08-07T15:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 135, "serie": "CIL-2021-00135", "codBarras": "7750001001355", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-07-22T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 78, "razonSocial": "Petrogas Santa Anita S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-08-27T10:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-01T15:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-01-02T06:01:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-01-03T11:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 136, "serie": "CIL-2015-00136", "codBarras": "7750001001362", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2025-12-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 21, "razonSocial": "Multigas del Sol S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-09T08:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 137, "serie": "CIL-2020-00137", "codBarras": "7750001001379", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2025-03-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-08-04T08:43:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 138, "serie": "CIL-2025-00138", "codBarras": "7750001001386", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-08-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 88, "razonSocial": "Gas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-10-18T08:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 139, "serie": "CIL-2023-00139", "codBarras": "7750001001393", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-05-02T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-05T10:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 140, "serie": "CIL-2021-00140", "codBarras": "7750001001409", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2026-09-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-20T08:01:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-08-06T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-08-06T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 141, "serie": "CIL-2015-00141", "codBarras": "7750001001416", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-02-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 63, "razonSocial": "Grupo Amazonas S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-11-21T08:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-10-19T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-10-19T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 142, "serie": "CIL-2015-00142", "codBarras": "7750001001423", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-06-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 74, "razonSocial": "Inversiones Primavera S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-01-06T09:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 143, "serie": "CIL-2023-00143", "codBarras": "7750001001430", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-01-02T00:00:00Z"), "estadoActual": {"codEstado": 9, "nombreEstado": "Dado de baja"}, "planta": {"codPlan": 96, "razonSocial": "Inversiones Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-02-14T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-01-21T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-01-21T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-08-14T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión en la base del cilindro"}, {"fechaCambio": ISODate("2026-08-14T15:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0039"}, {"fechaCambio": ISODate("2026-08-16T05:09:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por base corroída"}, {"fechaCambio": ISODate("2026-08-19T10:37:00Z"), "codEstado": 9, "nombreEstado": "Dado de baja", "motivo": "Cilindro dado de baja definitivamente"}]},
  {"_id": 144, "serie": "CIL-2022-00144", "codBarras": "7750001001447", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-05-16T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 22, "razonSocial": "Gas Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-15T08:52:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-30T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2026-05-07T14:29:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 145, "serie": "CIL-2022-00145", "codBarras": "7750001001454", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2022-06-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 63, "razonSocial": "Grupo Amazonas S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-13T08:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 146, "serie": "CIL-2022-00146", "codBarras": "7750001001461", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-03-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-24T09:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-03T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2026-04-03T12:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0013"}, {"fechaCambio": ISODate("2026-04-05T21:04:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-04-10T16:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 147, "serie": "CIL-2018-00147", "codBarras": "7750001001478", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-06-09T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 70, "razonSocial": "Gasocentro Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-12T10:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:38:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 148, "serie": "CIL-2024-00148", "codBarras": "7750001001485", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-10-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 57, "razonSocial": "GLP Valle Verde S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-29T09:21:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-28T09:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2026-09-28T09:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0051"}, {"fechaCambio": ISODate("2026-09-28T17:37:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2026-09-29T10:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 149, "serie": "CIL-2022-00149", "codBarras": "7750001001492", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2022-10-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-14T10:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 150, "serie": "CIL-2022-00150", "codBarras": "7750001001508", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2022-04-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-02-08T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 151, "serie": "CIL-2021-00151", "codBarras": "7750001001515", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2026-01-20T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 11, "razonSocial": "Grupo Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-10-21T08:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-01-05T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-01-05T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-09-05T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}]},
  {"_id": 152, "serie": "CIL-2017-00152", "codBarras": "7750001001522", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-07-12T00:00:00Z"), "estadoActual": {"codEstado": 9, "nombreEstado": "Dado de baja"}, "planta": {"codPlan": 94, "razonSocial": "Corporación Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-17T09:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-15T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión en la base del cilindro"}, {"fechaCambio": ISODate("2026-05-15T10:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0025"}, {"fechaCambio": ISODate("2026-05-17T01:47:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por base corroída"}, {"fechaCambio": ISODate("2026-05-20T10:32:00Z"), "codEstado": 9, "nombreEstado": "Dado de baja", "motivo": "Cilindro dado de baja definitivamente"}]},
  {"_id": 153, "serie": "CIL-2019-00153", "codBarras": "7750001001539", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2024-06-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-06T10:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 154, "serie": "CIL-2021-00154", "codBarras": "7750001001546", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2026-07-04T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 98, "razonSocial": "GLP Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-26T09:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-26T13:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-05-26T14:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0028"}, {"fechaCambio": ISODate("2026-05-29T14:06:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-06-04T15:30:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 155, "serie": "CIL-2021-00155", "codBarras": "7750001001553", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2026-09-26T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-12-21T09:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-05-05T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-05-05T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T14:33:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 156, "serie": "CIL-2021-00156", "codBarras": "7750001001560", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-02-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-05T10:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 157, "serie": "CIL-2024-00157", "codBarras": "7750001001577", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-05-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-08-15T10:06:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-10-24T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (13.90 kg) difiere del valor marcado (14.95 kg)"}, {"fechaCambio": ISODate("2025-11-05T15:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-07T12:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2026-10-07T13:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0054"}, {"fechaCambio": ISODate("2026-10-09T21:33:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2026-10-14T15:21:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 158, "serie": "CIL-2014-00158", "codBarras": "7750001001584", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2019-05-28T00:00:00Z"), "estadoActual": {"codEstado": 6, "nombreEstado": "En prueba hidrostática"}, "planta": {"codPlan": 69, "razonSocial": "Inversiones Andino S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-06T08:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-07T15:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 05/2024"}, {"fechaCambio": ISODate("2025-08-07T16:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0007"}, {"fechaCambio": ISODate("2025-08-09T14:32:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}]},
  {"_id": 159, "serie": "CIL-2023-00159", "codBarras": "7750001001591", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-01-31T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 97, "razonSocial": "Gas Los Andes S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-17T09:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-02-01T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-02-01T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-08-26T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-08-26T10:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0043"}, {"fechaCambio": ISODate("2026-08-27T02:15:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-08-28T10:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-27T10:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-10-31T10:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 160, "serie": "CIL-2024-00160", "codBarras": "7750001001607", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-05-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 81, "razonSocial": "GLP Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-06-06T08:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-11-18T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-11-18T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 161, "serie": "CIL-2020-00161", "codBarras": "7750001001614", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-11-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 49, "razonSocial": "Petrogas del Sol S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-04-14T10:37:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-19T11:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 11/2025"}, {"fechaCambio": ISODate("2025-11-22T12:32:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2025-11-28T15:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-04-10T13:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.46 kg)"}, {"fechaCambio": ISODate("2026-04-11T11:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 162, "serie": "CIL-2025-00162", "codBarras": "7750001001621", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2025-12-31T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 93, "razonSocial": "GLP Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2026-02-14T08:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 163, "serie": "CIL-2017-00163", "codBarras": "7750001001638", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2022-08-20T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 11, "razonSocial": "Grupo Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-30T08:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 164, "serie": "CIL-2024-00164", "codBarras": "7750001001645", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2024-10-25T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 43, "razonSocial": "GLP Central E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-12-21T08:30:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 165, "serie": "CIL-2022-00165", "codBarras": "7750001001652", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-07-24T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 43, "razonSocial": "GLP Central E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-18T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-09-05T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-09-05T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 166, "serie": "CIL-2020-00166", "codBarras": "7750001001669", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-03-31T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 39, "razonSocial": "Multigas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-21T10:37:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-06-25T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-06-25T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T12:44:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 167, "serie": "CIL-2010-00167", "codBarras": "7750001001676", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-09-09T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-03T09:06:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-11-12T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-11-12T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-10-31T09:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.34 kg)"}, {"fechaCambio": ISODate("2025-11-19T15:01:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 168, "serie": "CIL-2020-00168", "codBarras": "7750001001683", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2025-12-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 82, "razonSocial": "Energía y Gas Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-03T09:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-12T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "No se registra fecha de prueba hidrostática"}, {"fechaCambio": ISODate("2025-12-13T11:44:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2025-12-15T16:24:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 169, "serie": "CIL-2019-00169", "codBarras": "7750001001690", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2024-09-22T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 77, "razonSocial": "Energía y Gas Muchik S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-04-05T10:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-02-22T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-02-22T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 170, "serie": "CIL-2015-00170", "codBarras": "7750001001706", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2025-04-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 30, "razonSocial": "Envasadora del Sol S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-10-14T10:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-15T12:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-05-25T10:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 171, "serie": "CIL-2024-00171", "codBarras": "7750001001713", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2024-11-13T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 37, "razonSocial": "Petrogas Valle Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-14T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:42:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 172, "serie": "CIL-2020-00172", "codBarras": "7750001001720", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-05-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 21, "razonSocial": "Multigas del Sol S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-27T09:59:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-11T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2026-02-11T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 173, "serie": "CIL-2018-00173", "codBarras": "7750001001737", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2023-02-01T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 9, "razonSocial": "Multigas Primavera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-11-10T09:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:17:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 174, "serie": "CIL-2023-00174", "codBarras": "7750001001744", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2023-02-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-03T09:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 175, "serie": "CIL-2024-00175", "codBarras": "7750001001751", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2024-01-09T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 50, "razonSocial": "Corporación Cordillera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-27T09:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-06T08:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}]},
  {"_id": 176, "serie": "CIL-2024-00176", "codBarras": "7750001001768", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-03-06T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 18, "razonSocial": "Energía y Gas Valle Verde S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-17T08:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:35:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 177, "serie": "CIL-2020-00177", "codBarras": "7750001001775", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2025-11-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-23T08:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-11-30T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-11-30T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 178, "serie": "CIL-2014-00178", "codBarras": "7750001001782", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-05-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-01-06T08:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-03T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Cuello del cilindro con deformación"}, {"fechaCambio": ISODate("2026-02-03T16:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0008"}, {"fechaCambio": ISODate("2026-02-07T23:41:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por cuello deformado"}, {"fechaCambio": ISODate("2026-02-16T14:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-08-24T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2026-08-24T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 179, "serie": "CIL-2022-00179", "codBarras": "7750001001799", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-07-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-26T09:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 180, "serie": "CIL-2023-00180", "codBarras": "7750001001805", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-10-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 81, "razonSocial": "GLP Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-06T08:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 181, "serie": "CIL-2017-00181", "codBarras": "7750001001812", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-09-08T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 39, "razonSocial": "Multigas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-04T08:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T11:23:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 182, "serie": "CIL-2016-00182", "codBarras": "7750001001829", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-04-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-12T09:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-08-20T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-08-20T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 183, "serie": "CIL-2022-00183", "codBarras": "7750001001836", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-07-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-16T09:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 184, "serie": "CIL-2019-00184", "codBarras": "7750001001843", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2024-03-30T00:00:00Z"), "estadoActual": {"codEstado": 4, "nombreEstado": "Inmovilizado"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A."}, "historialEstados": [{"fechaCambio": ISODate("2020-05-12T09:43:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-23T11:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2026-10-23T11:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0056"}]},
  {"_id": 185, "serie": "CIL-2023-00185", "codBarras": "7750001001850", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-11-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 65, "razonSocial": "Inversiones Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-14T10:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 186, "serie": "CIL-2018-00186", "codBarras": "7750001001867", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2023-11-22T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-25T10:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:15:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 187, "serie": "CIL-2018-00187", "codBarras": "7750001001874", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2024-01-08T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 24, "razonSocial": "Energía y Gas Costa Azul S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-23T09:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-20T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-08-20T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-09-16T09:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2025-09-16T10:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0013"}, {"fechaCambio": ISODate("2025-09-19T18:34:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2025-09-26T11:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 188, "serie": "CIL-2016-00188", "codBarras": "7750001001881", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2022-01-08T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 12, "razonSocial": "Grupo Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-11T09:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 189, "serie": "CIL-2025-00189", "codBarras": "7750001001898", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2025-07-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 92, "razonSocial": "Petrogas Cordillera S.A."}, "historialEstados": [{"fechaCambio": ISODate("2025-10-30T10:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 190, "serie": "CIL-2024-00190", "codBarras": "7750001001904", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2024-05-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-08-18T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 191, "serie": "CIL-2021-00191", "codBarras": "7750001001911", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2021-06-11T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 87, "razonSocial": "Grupo Libertad E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-08T10:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-04-02T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-04-02T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-08-25T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 06/2026"}, {"fechaCambio": ISODate("2026-09-19T14:48:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 192, "serie": "CIL-2019-00192", "codBarras": "7750001001928", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-01-20T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 72, "razonSocial": "Distribuidora Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-05T09:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-09T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2026-09-09T10:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0048"}, {"fechaCambio": ISODate("2026-09-11T11:08:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2026-09-15T14:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T11:41:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 193, "serie": "CIL-2014-00193", "codBarras": "7750001001935", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2024-05-21T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-08T10:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-10-14T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-10-14T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 194, "serie": "CIL-2011-00194", "codBarras": "7750001001942", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2026-09-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 47, "razonSocial": "Corporación San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-07-05T08:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 195, "serie": "CIL-2015-00195", "codBarras": "7750001001959", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-04-16T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-21T09:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 196, "serie": "CIL-2018-00196", "codBarras": "7750001001966", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-11-27T00:00:00Z"), "estadoActual": {"codEstado": 9, "nombreEstado": "Dado de baja"}, "planta": {"codPlan": 49, "razonSocial": "Petrogas del Sol S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-28T08:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-19T11:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión en la base del cilindro"}, {"fechaCambio": ISODate("2026-05-19T12:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0026"}, {"fechaCambio": ISODate("2026-05-22T20:56:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por base corroída"}, {"fechaCambio": ISODate("2026-05-29T15:29:00Z"), "codEstado": 9, "nombreEstado": "Dado de baja", "motivo": "Cilindro dado de baja definitivamente"}]},
  {"_id": 197, "serie": "CIL-2015-00197", "codBarras": "7750001001973", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-10-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 87, "razonSocial": "Grupo Libertad E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2020-08-20T08:12:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-01-03T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-01-03T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 198, "serie": "CIL-2019-00198", "codBarras": "7750001001980", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-11-30T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 78, "razonSocial": "Petrogas Santa Anita S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-06-08T09:15:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-01-04T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-01-04T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-01-01T15:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2026-01-01T16:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0001"}, {"fechaCambio": ISODate("2026-01-19T11:47:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 199, "serie": "CIL-2018-00199", "codBarras": "7750001001997", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2023-10-13T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 40, "razonSocial": "Petrogas Lima Sur S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-03-07T09:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 200, "serie": "CIL-2017-00200", "codBarras": "7750001002000", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2022-11-24T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 11, "razonSocial": "Grupo Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-12-31T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:17:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 201, "serie": "CIL-2013-00201", "codBarras": "7750001002017", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2023-03-21T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-04-14T10:03:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:14:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 202, "serie": "CIL-2024-00202", "codBarras": "7750001002024", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2024-03-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 74, "razonSocial": "Inversiones Primavera S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-05-29T08:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-05-17T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-05-17T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 203, "serie": "CIL-2021-00203", "codBarras": "7750001002031", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-01-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-01-27T10:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 204, "serie": "CIL-2022-00204", "codBarras": "7750001002048", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-04-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 27, "razonSocial": "GLP Villa Hermosa S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-31T10:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-25T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (15.86 kg) difiere del valor marcado (14.73 kg)"}, {"fechaCambio": ISODate("2026-09-08T16:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 205, "serie": "CIL-2021-00205", "codBarras": "7750001002055", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-01-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-01-02T09:37:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-21T09:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2025-11-26T14:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2025-12-08T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-12-08T17:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0024"}, {"fechaCambio": ISODate("2025-12-12T08:38:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2025-12-19T16:04:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 206, "serie": "CIL-2018-00206", "codBarras": "7750001002062", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-02-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 10, "razonSocial": "Energía y Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-28T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-15T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-11-15T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-04-01T16:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (13.67 kg) difiere del valor marcado (14.88 kg)"}, {"fechaCambio": ISODate("2026-04-28T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 207, "serie": "CIL-2014-00207", "codBarras": "7750001002079", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-03-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 5, "razonSocial": "Multigas San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-03-09T10:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2021-08-09T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2021-08-09T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 208, "serie": "CIL-2023-00208", "codBarras": "7750001002086", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-03-19T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 20, "razonSocial": "Gas Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-21T08:13:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T08:21:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 209, "serie": "CIL-2018-00209", "codBarras": "7750001002093", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-12-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-08-13T09:35:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-28T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-08-28T14:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0045"}, {"fechaCambio": ISODate("2026-08-31T11:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-09-07T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-09-12T05:11:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-09-21T14:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 210, "serie": "CIL-2020-00210", "codBarras": "7750001002109", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2025-01-17T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-06-22T08:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-29T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-05-29T15:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0029"}, {"fechaCambio": ISODate("2026-06-07T11:22:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 211, "serie": "CIL-2024-00211", "codBarras": "7750001002116", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2024-05-24T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-08-02T10:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 212, "serie": "CIL-2016-00212", "codBarras": "7750001002123", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2026-05-04T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 75, "razonSocial": "GLP Rímac S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-12-26T10:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-30T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 03/2026"}, {"fechaCambio": ISODate("2026-04-30T13:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0021"}, {"fechaCambio": ISODate("2026-05-01T20:22:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-05-04T10:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-06-05T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2026-06-05T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 213, "serie": "CIL-2018-00213", "codBarras": "7750001002130", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2023-10-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 94, "razonSocial": "Corporación Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-02-26T09:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-15T09:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2026-06-09T10:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T13:03:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 214, "serie": "CIL-2024-00214", "codBarras": "7750001002147", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2024-12-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 61, "razonSocial": "Distribuidora Norte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-02-21T09:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-25T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2026-05-25T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 215, "serie": "CIL-2016-00215", "codBarras": "7750001002154", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-05-11T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 13, "razonSocial": "Distribuidora Volcán E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-09T08:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-26T11:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (15.75 kg) difiere del valor marcado (14.61 kg)"}]},
  {"_id": 216, "serie": "CIL-2016-00216", "codBarras": "7750001002161", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2026-06-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-12T09:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-09-04T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-09-04T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-06-26T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 01/2026"}, {"fechaCambio": ISODate("2026-06-26T12:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0035"}, {"fechaCambio": ISODate("2026-06-26T20:54:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-06-27T14:22:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 217, "serie": "CIL-2022-00217", "codBarras": "7750001002178", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2022-11-14T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-20T10:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-11-25T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-11-25T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-11-25T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2025-11-25T13:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0022"}, {"fechaCambio": ISODate("2025-11-29T21:47:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2025-12-08T16:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T15:23:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 218, "serie": "CIL-2017-00218", "codBarras": "7750001002185", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-04-19T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 66, "razonSocial": "Multigas Lima Este S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-08T08:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 219, "serie": "CIL-2022-00219", "codBarras": "7750001002192", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-12-20T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-03-19T08:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-10-31T09:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-10-31T09:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0018"}, {"fechaCambio": ISODate("2025-11-14T15:51:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 220, "serie": "CIL-2020-00220", "codBarras": "7750001002208", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-11-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 6, "razonSocial": "Corporación Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-06-12T08:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-10-30T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 04/2025"}, {"fechaCambio": ISODate("2025-10-30T15:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0017"}, {"fechaCambio": ISODate("2025-11-01T22:32:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2025-11-06T14:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 221, "serie": "CIL-2021-00221", "codBarras": "7750001002215", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2021-12-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 56, "razonSocial": "Grupo Lima Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-01T09:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 222, "serie": "CIL-2022-00222", "codBarras": "7750001002222", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-01-28T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 45, "razonSocial": "Inversiones Los Andes S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-04-29T09:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-12-11T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-12-11T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-01-15T10:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga de gas en el vástago de la válvula detectada con agua jabonosa"}, {"fechaCambio": ISODate("2026-01-15T11:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0005"}, {"fechaCambio": ISODate("2026-01-24T15:36:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}, {"fechaCambio": ISODate("2026-03-20T14:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-04-21T11:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 223, "serie": "CIL-2023-00223", "codBarras": "7750001002239", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2023-12-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 20, "razonSocial": "Gas Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-26T10:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 224, "serie": "CIL-2018-00224", "codBarras": "7750001002246", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2023-02-09T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 64, "razonSocial": "Distribuidora Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-11T10:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-06T10:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2026-02-12T16:43:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 225, "serie": "CIL-2023-00225", "codBarras": "7750001002253", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2023-06-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-29T10:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-20T13:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-01-20T14:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0007"}, {"fechaCambio": ISODate("2026-01-31T16:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 226, "serie": "CIL-2025-00226", "codBarras": "7750001002260", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-12-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 85, "razonSocial": "Petrogas Primavera S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2026-03-03T08:41:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 227, "serie": "CIL-2018-00227", "codBarras": "7750001002277", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-04-10T00:00:00Z"), "estadoActual": {"codEstado": 5, "nombreEstado": "En mantenimiento"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-05-24T10:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-09-22T14:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2025-09-22T15:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0014"}, {"fechaCambio": ISODate("2025-10-03T14:44:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por fuga en válvula"}]},
  {"_id": 228, "serie": "CIL-2024-00228", "codBarras": "7750001002284", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2024-03-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-28T10:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-07-13T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.44 kg)"}, {"fechaCambio": ISODate("2026-07-29T15:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 229, "serie": "CIL-2018-00229", "codBarras": "7750001002291", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2023-05-22T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 55, "razonSocial": "Petrogas Chillón S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-05-24T09:11:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 230, "serie": "CIL-2018-00230", "codBarras": "7750001002307", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2023-07-26T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 57, "razonSocial": "GLP Valle Verde S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-10-23T10:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-21T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-08-21T12:45:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0041"}, {"fechaCambio": ISODate("2026-09-28T09:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-1.72 kg)"}, {"fechaCambio": ISODate("2026-11-03T14:18:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 231, "serie": "CIL-2023-00231", "codBarras": "7750001002314", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-11-01T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 37, "razonSocial": "Petrogas Valle Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-02-14T08:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-01T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2025-08-01T17:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0006"}, {"fechaCambio": ISODate("2025-08-20T15:39:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 232, "serie": "CIL-2017-00232", "codBarras": "7750001002321", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-09-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-07T08:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 233, "serie": "CIL-2021-00233", "codBarras": "7750001002338", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2021-12-08T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-06-08T09:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-15T11:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2026-04-18T15:28:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 234, "serie": "CIL-2021-00234", "codBarras": "7750001002345", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2026-03-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 81, "razonSocial": "GLP Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-13T08:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-04-16T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-04-16T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T09:58:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 235, "serie": "CIL-2024-00235", "codBarras": "7750001002352", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2024-09-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 45, "razonSocial": "Inversiones Los Andes S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-10-22T09:24:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-03-20T14:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-03-26T13:22:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-04-07T11:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 236, "serie": "CIL-2017-00236", "codBarras": "7750001002369", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-07-03T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-08-23T09:07:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 237, "serie": "CIL-2022-00237", "codBarras": "7750001002376", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-08-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 59, "razonSocial": "GLP Villa Hermosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-02-05T10:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 238, "serie": "CIL-2024-00238", "codBarras": "7750001002383", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-04-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 12, "razonSocial": "Grupo Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-04-16T09:38:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 239, "serie": "CIL-2025-00239", "codBarras": "7750001002390", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-02-10T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 88, "razonSocial": "Gas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-05-21T08:18:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 240, "serie": "CIL-2021-00240", "codBarras": "7750001002406", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2026-04-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-05-03T09:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 241, "serie": "CIL-2014-00241", "codBarras": "7750001002413", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-07-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 47, "razonSocial": "Corporación San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-05-25T08:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-29T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2025-12-29T09:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0025"}, {"fechaCambio": ISODate("2025-12-30T11:13:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2026-01-01T16:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 242, "serie": "CIL-2013-00242", "codBarras": "7750001002420", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2026-06-28T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 14, "razonSocial": "GLP Progreso S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-10-11T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-06-10T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2025-06-10T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-07-18T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2025-07-27T11:17:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-06-26T08:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 04/2023"}, {"fechaCambio": ISODate("2026-06-26T09:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0034"}, {"fechaCambio": ISODate("2026-06-27T01:10:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-06-28T10:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T08:14:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 243, "serie": "CIL-2017-00243", "codBarras": "7750001002437", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-02-19T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 75, "razonSocial": "GLP Rímac S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-04-09T08:56:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-09-22T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (15.72 kg) difiere del valor marcado (14.66 kg)"}, {"fechaCambio": ISODate("2026-10-06T10:25:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T09:22:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 244, "serie": "CIL-2024-00244", "codBarras": "7750001002444", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2024-11-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 6, "razonSocial": "Corporación Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-26T08:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 245, "serie": "CIL-2025-00245", "codBarras": "7750001002451", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-11-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 16, "razonSocial": "Energía y Gas Sierra Verde S.A."}, "historialEstados": [{"fechaCambio": ISODate("2026-01-30T10:06:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 246, "serie": "CIL-2023-00246", "codBarras": "7750001002468", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-02-25T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 39, "razonSocial": "Multigas Central S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-09-29T10:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-04-30T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-04-30T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-05-14T15:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}]},
  {"_id": 247, "serie": "CIL-2022-00247", "codBarras": "7750001002475", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-12-30T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 70, "razonSocial": "Gasocentro Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-03-02T09:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-02-13T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-02-13T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 248, "serie": "CIL-2023-00248", "codBarras": "7750001002482", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-10-30T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 14, "razonSocial": "GLP Progreso S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-18T10:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T12:42:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 249, "serie": "CIL-2023-00249", "codBarras": "7750001002499", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2023-06-30T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 19, "razonSocial": "Multigas Cumbre S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-24T08:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T15:06:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 250, "serie": "CIL-2023-00250", "codBarras": "7750001002505", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-02-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 98, "razonSocial": "GLP Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-05-13T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-05-26T13:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Precinto de seguridad roto o ausente al momento de la inspección"}, {"fechaCambio": ISODate("2026-06-20T15:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 251, "serie": "CIL-2022-00251", "codBarras": "7750001002512", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2022-03-29T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 31, "razonSocial": "Gasocentro Wanchaq S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-05-18T08:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-30T11:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula que no sella correctamente al cerrar"}, {"fechaCambio": ISODate("2026-04-30T12:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0020"}, {"fechaCambio": ISODate("2026-05-01T20:23:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por válvula defectuosa"}, {"fechaCambio": ISODate("2026-05-04T14:19:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 252, "serie": "CIL-2022-00252", "codBarras": "7750001002529", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-05-17T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 59, "razonSocial": "GLP Villa Hermosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-06-10T10:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 253, "serie": "CIL-2012-00253", "codBarras": "7750001002536", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2026-04-23T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 83, "razonSocial": "Energía y Gas Huallaga S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-06-07T09:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-09T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 05/2022"}, {"fechaCambio": ISODate("2026-04-14T05:28:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-04-23T11:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T13:53:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 254, "serie": "CIL-2024-00254", "codBarras": "7750001002543", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2024-08-23T00:00:00Z"), "estadoActual": {"codEstado": 5, "nombreEstado": "En mantenimiento"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-10-20T08:45:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-27T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-04-27T13:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0018"}, {"fechaCambio": ISODate("2026-05-01T16:42:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro en reparación por abolladura"}]},
  {"_id": 255, "serie": "CIL-2020-00255", "codBarras": "7750001002550", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-10-20T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 37, "razonSocial": "Petrogas Valle Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-07-07T09:58:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-07-08T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-07-08T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 256, "serie": "CIL-2022-00256", "codBarras": "7750001002567", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-07-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 63, "razonSocial": "Grupo Amazonas S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-10-12T09:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-09-12T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Número de serie ilegible en el casco"}, {"fechaCambio": ISODate("2025-09-12T17:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0012"}, {"fechaCambio": ISODate("2025-09-17T16:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 257, "serie": "CIL-2022-00257", "codBarras": "7750001002574", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-02-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 37, "razonSocial": "Petrogas Valle Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-03-04T08:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 258, "serie": "CIL-2021-00258", "codBarras": "7750001002581", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2021-11-25T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 73, "razonSocial": "Grupo Santa Rosa S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-07-17T09:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-06-18T16:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-06-28T10:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 259, "serie": "CIL-2023-00259", "codBarras": "7750001002598", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-12-24T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 26, "razonSocial": "Petrogas Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-18T09:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-22T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2026-05-03T11:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 260, "serie": "CIL-2017-00260", "codBarras": "7750001002604", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2022-08-12T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 38, "razonSocial": "Distribuidora Progreso S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-10-18T10:03:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2023-10-24T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2023-10-24T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 261, "serie": "CIL-2015-00261", "codBarras": "7750001002611", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2025-04-24T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A."}, "historialEstados": [{"fechaCambio": ISODate("2021-08-09T08:46:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T16:09:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 262, "serie": "CIL-2023-00262", "codBarras": "7750001002628", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-09-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 73, "razonSocial": "Grupo Santa Rosa S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-09-19T10:52:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 263, "serie": "CIL-2023-00263", "codBarras": "7750001002635", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2023-11-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 2, "razonSocial": "Energía y Gas San Cristóbal S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-05T10:57:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 264, "serie": "CIL-2017-00264", "codBarras": "7750001002642", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2022-12-10T00:00:00Z"), "estadoActual": {"codEstado": 7, "nombreEstado": "Observado"}, "planta": {"codPlan": 63, "razonSocial": "Grupo Amazonas S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-30T08:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-05-19T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-05-19T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-09-12T16:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}]},
  {"_id": 265, "serie": "CIL-2023-00265", "codBarras": "7750001002659", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2024-01-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 94, "razonSocial": "Corporación Inca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-01-12T08:26:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 266, "serie": "CIL-2020-00266", "codBarras": "7750001002666", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2025-05-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-11T10:32:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-08-11T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-08-11T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-10-15T16:14:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 267, "serie": "CIL-2021-00267", "codBarras": "7750001002673", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-07-15T00:00:00Z"), "estadoActual": {"codEstado": 9, "nombreEstado": "Dado de baja"}, "planta": {"codPlan": 61, "razonSocial": "Distribuidora Norte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-21T08:39:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-03-15T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-03-15T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2026-06-29T12:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-06-29T13:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0037"}, {"fechaCambio": ISODate("2026-07-02T13:17:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-07-08T14:02:00Z"), "codEstado": 9, "nombreEstado": "Dado de baja", "motivo": "Cilindro dado de baja definitivamente"}]},
  {"_id": 268, "serie": "CIL-2017-00268", "codBarras": "7750001002680", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-06-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 70, "razonSocial": "Gasocentro Oriente S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-03-29T08:02:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2022-07-29T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2022-07-29T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}]},
  {"_id": 269, "serie": "CIL-2021-00269", "codBarras": "7750001002697", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2026-06-15T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-09-26T08:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 270, "serie": "CIL-2024-00270", "codBarras": "7750001002703", "marca": "Cilindros del Perú", "fechaPruebaHidrostatica": ISODate("2024-05-21T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-05-30T10:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 271, "serie": "CIL-2022-00271", "codBarras": "7750001002710", "marca": "Zeta Gas", "fechaPruebaHidrostatica": ISODate("2022-09-29T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 84, "razonSocial": "Corporación Progreso S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-05-24T09:19:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-02-04T14:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-03-07T16:40:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 272, "serie": "CIL-2017-00272", "codBarras": "7750001002727", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2026-09-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 40, "razonSocial": "Petrogas Lima Sur S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-20T09:33:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-08-31T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Prueba hidrostática vencida desde 05/2022"}, {"fechaCambio": ISODate("2026-09-06T14:34:00Z"), "codEstado": 6, "nombreEstado": "En prueba hidrostática", "motivo": "Cilindro enviado a prueba hidrostática"}, {"fechaCambio": ISODate("2026-09-18T10:54:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 273, "serie": "CIL-2024-00273", "codBarras": "7750001002734", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2024-10-06T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 24, "razonSocial": "Energía y Gas Costa Azul S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-12-28T10:23:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 274, "serie": "CIL-2017-00274", "codBarras": "7750001002741", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2022-10-27T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 65, "razonSocial": "Inversiones Costa Azul S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-09-10T08:16:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-26T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2025-08-26T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0009"}, {"fechaCambio": ISODate("2025-08-29T18:26:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2025-09-05T10:29:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T11:14:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 275, "serie": "CIL-2025-00275", "codBarras": "7750001002758", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-03-21T00:00:00Z"), "estadoActual": {"codEstado": 8, "nombreEstado": "Fuera de servicio"}, "planta": {"codPlan": 19, "razonSocial": "Multigas Cumbre S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-05-06T08:21:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-19T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-01-10T14:15:00Z"), "codEstado": 8, "nombreEstado": "Fuera de servicio", "motivo": "Subsanación rechazada: cilindro fuera de servicio"}]},
  {"_id": 276, "serie": "CIL-2021-00276", "codBarras": "7750001002765", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2026-08-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 53, "razonSocial": "Gas Sur S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-04-29T10:52:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-01-06T15:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Se detecta fuga de gas en la válvula del cilindro"}, {"fechaCambio": ISODate("2026-01-06T16:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0003"}, {"fechaCambio": ISODate("2026-01-08T06:20:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en válvula"}, {"fechaCambio": ISODate("2026-01-11T11:42:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 277, "serie": "CIL-2024-00277", "codBarras": "7750001002772", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2024-11-15T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 64, "razonSocial": "Distribuidora Norte S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2025-02-20T08:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T13:08:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 278, "serie": "CIL-2012-00278", "codBarras": "7750001002789", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-12-25T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 25, "razonSocial": "Corporación Rímac S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-06-04T08:12:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-07-25T16:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Tara verificada (8.33 kg) difiere del valor marcado (9.20 kg)"}, {"fechaCambio": ISODate("2025-08-25T10:35:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 279, "serie": "CIL-2022-00279", "codBarras": "7750001002796", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2022-05-23T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 30, "razonSocial": "Envasadora del Sol S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-26T08:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-07-28T14:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Abolladura en el casco, profundidad mayor a lo permitido"}, {"fechaCambio": ISODate("2026-07-28T15:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0038"}, {"fechaCambio": ISODate("2026-07-31T06:17:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por abolladura"}, {"fechaCambio": ISODate("2026-08-05T14:03:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T10:54:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 280, "serie": "CIL-2022-00280", "codBarras": "7750001002802", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2022-10-07T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-05T09:40:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-26T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Collarín protector de la válvula dañado o ausente"}, {"fechaCambio": ISODate("2026-01-10T14:50:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-05-21T10:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Corrosión superficial en el casco del cilindro con pérdida de espesor"}, {"fechaCambio": ISODate("2026-05-21T11:30:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0027"}, {"fechaCambio": ISODate("2026-05-25T10:48:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por corrosión del casco"}, {"fechaCambio": ISODate("2026-06-02T10:36:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T16:13:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 281, "serie": "CIL-2025-00281", "codBarras": "7750001002819", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2025-10-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 12, "razonSocial": "Grupo Horizonte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-12-10T10:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 282, "serie": "CIL-2023-00282", "codBarras": "7750001002826", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2023-09-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 4, "razonSocial": "Inversiones Primavera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2023-11-24T09:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2024-11-08T07:30:00Z"), "codEstado": 10, "nombreEstado": "En tránsito", "motivo": "Traslado entre plantas"}, {"fechaCambio": ISODate("2024-11-08T15:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Recepción en planta de destino y verificación de ingreso"}, {"fechaCambio": ISODate("2025-08-29T12:55:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.56 kg)"}, {"fechaCambio": ISODate("2025-09-15T14:34:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 283, "serie": "CIL-2025-00283", "codBarras": "7750001002833", "marca": "Tecnogas", "fechaPruebaHidrostatica": ISODate("2025-03-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 58, "razonSocial": "Inversiones Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2025-02-28T08:20:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-08-27T12:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Etiqueta con datos parcialmente ilegibles"}, {"fechaCambio": ISODate("2025-09-10T15:49:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 284, "serie": "CIL-2024-00284", "codBarras": "7750001002840", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-09-12T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 24, "razonSocial": "Energía y Gas Costa Azul S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-11-23T08:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-10-15T14:35:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 285, "serie": "CIL-2020-00285", "codBarras": "7750001002857", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2025-05-11T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 26, "razonSocial": "Petrogas Cordillera E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-11-01T08:30:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 286, "serie": "CIL-2024-00286", "codBarras": "7750001002864", "marca": "Famesa", "fechaPruebaHidrostatica": ISODate("2024-02-26T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 66, "razonSocial": "Multigas Lima Este S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-25T08:53:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 287, "serie": "CIL-2022-00287", "codBarras": "7750001002871", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2022-02-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2022-09-20T08:30:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-11-04T15:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Fuga leve en la rosca de unión de la válvula"}, {"fechaCambio": ISODate("2025-11-04T16:15:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2025-0019"}, {"fechaCambio": ISODate("2025-11-07T22:25:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por fuga en rosca de válvula"}, {"fechaCambio": ISODate("2025-11-14T11:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 288, "serie": "CIL-2021-00288", "codBarras": "7750001002888", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2022-01-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 18, "razonSocial": "Energía y Gas Valle Verde S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-26T10:44:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 289, "serie": "CIL-2022-00289", "codBarras": "7750001002895", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2022-07-07T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 19, "razonSocial": "Multigas Cumbre S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-08-27T09:51:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-12-19T12:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Válvula sin tapa de seguridad"}, {"fechaCambio": ISODate("2026-01-17T14:08:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 290, "serie": "CIL-2024-00290", "codBarras": "7750001002901", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2024-07-01T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 7, "razonSocial": "Inversiones Libertad S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-06-29T08:31:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-04-17T10:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Rosca de la boca del cilindro con desgaste"}, {"fechaCambio": ISODate("2026-04-17T11:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0017"}, {"fechaCambio": ISODate("2026-04-21T18:20:00Z"), "codEstado": 5, "nombreEstado": "En mantenimiento", "motivo": "Cilindro enviado a mantenimiento por rosca dañada"}, {"fechaCambio": ISODate("2026-04-30T10:10:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}]},
  {"_id": 291, "serie": "CIL-2021-00291", "codBarras": "7750001002918", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2026-07-22T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 50, "razonSocial": "Corporación Cordillera S.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-10-24T08:47:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 292, "serie": "CIL-2016-00292", "codBarras": "7750001002925", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2026-05-05T00:00:00Z"), "estadoActual": {"codEstado": 4, "nombreEstado": "Inmovilizado"}, "planta": {"codPlan": 1, "razonSocial": "Energía y Gas Andino S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2022-12-16T10:55:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2025-09-01T13:10:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Peso de llenado inferior al nominal (-0.63 kg)"}, {"fechaCambio": ISODate("2025-09-05T10:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-11-10T08:25:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Oxidación avanzada en el casco del cilindro"}, {"fechaCambio": ISODate("2026-11-10T09:00:00Z"), "codEstado": 4, "nombreEstado": "Inmovilizado", "motivo": "Inmovilizado con precinto PRE-2026-0058"}]},
  {"_id": 293, "serie": "CIL-2020-00293", "codBarras": "7750001002932", "marca": "Industrias Metálicas Andinas", "fechaPruebaHidrostatica": ISODate("2025-05-23T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 96, "razonSocial": "Inversiones Santa Rosa S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2020-07-27T08:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 294, "serie": "CIL-2023-00294", "codBarras": "7750001002949", "marca": "Sima", "fechaPruebaHidrostatica": ISODate("2023-12-13T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 85, "razonSocial": "Petrogas Primavera S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2024-03-31T08:48:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 295, "serie": "CIL-2021-00295", "codBarras": "7750001002956", "marca": "Cilmetal", "fechaPruebaHidrostatica": ISODate("2026-02-09T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A."}, "historialEstados": [{"fechaCambio": ISODate("2022-02-28T08:09:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 296, "serie": "CIL-2014-00296", "codBarras": "7750001002963", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2019-03-14T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 61, "razonSocial": "Distribuidora Norte S.A.C."}, "historialEstados": [{"fechaCambio": ISODate("2021-07-08T08:05:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 297, "serie": "CIL-2012-00297", "codBarras": "7750001002970", "marca": "Aceros Lima", "fechaPruebaHidrostatica": ISODate("2022-04-18T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 41, "razonSocial": "Gasocentro Lurín E.I.R.L."}, "historialEstados": [{"fechaCambio": ISODate("2021-01-04T08:00:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 298, "serie": "CIL-2024-00298", "codBarras": "7750001002987", "marca": "Peruana de Cilindros", "fechaPruebaHidrostatica": ISODate("2024-06-28T00:00:00Z"), "estadoActual": {"codEstado": 2, "nombreEstado": "En llenado"}, "planta": {"codPlan": 36, "razonSocial": "Gasocentro Ica S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-09-17T09:12:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}, {"fechaCambio": ISODate("2026-03-06T12:40:00Z"), "codEstado": 7, "nombreEstado": "Observado", "motivo": "Pintura deteriorada que impide identificar el producto"}, {"fechaCambio": ISODate("2026-03-22T16:27:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Subsanación aprobada: cilindro apto para uso"}, {"fechaCambio": ISODate("2026-10-15T13:59:00Z"), "codEstado": 2, "nombreEstado": "En llenado", "motivo": "Cilindro en proceso de envasado"}]},
  {"_id": 299, "serie": "CIL-2024-00299", "codBarras": "7750001002994", "marca": "Andes Steel", "fechaPruebaHidrostatica": ISODate("2024-10-27T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 86, "razonSocial": "Inversiones Primavera S.A."}, "historialEstados": [{"fechaCambio": ISODate("2024-10-22T10:14:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]},
  {"_id": 300, "serie": "CIL-2020-00300", "codBarras": "7750001003007", "marca": "Metalpar", "fechaPruebaHidrostatica": ISODate("2025-07-05T00:00:00Z"), "estadoActual": {"codEstado": 1, "nombreEstado": "Operativo"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A."}, "historialEstados": [{"fechaCambio": ISODate("2023-08-16T08:03:00Z"), "codEstado": 1, "nombreEstado": "Operativo", "motivo": "Registro inicial del cilindro en el sistema"}]}
]);

// ● Colección inspecciones (160 documentos)
db.inspecciones.insertMany([
  {"_id": 1, "nroActa": "ACTA-2025-0001", "fechaInspeccion": ISODate("2025-07-04T00:00:00Z"), "horaInspeccion": "10:45:00", "cantidadCilindros": 255, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0023"}, "inspectores": [{"codInspector": 40, "nombres": "Luz", "apellidos": "Chunga Cáceres", "rol": "Líder de inspección"}, {"codInspector": 62, "nombres": "Mario", "apellidos": "Ferreyra Sandoval", "rol": "Inspector de apoyo"}, {"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Observador"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Falta señalización de prohibido fumar en el ingreso"}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Ventanas de ventilación obstruidas por cilindros"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 63, "serie": "CIL-2017-00063", "resultado": "Conforme", "pesoVerificado": 24.54}, {"codCilindro": 83, "serie": "CIL-2024-00083", "resultado": "Rechazado", "pesoVerificado": 14.47}], "observaciones": [{"codObservacion": 1, "codCilindro": 83, "serie": "CIL-2024-00083", "falla": {"codFalla": 17, "nombreFalla": "Fuga en rosca de válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Reemplazar el sello o empaque de la rosca de la válvula"]}, "fechaObservacion": ISODate("2025-07-04T00:00:00Z"), "plazoSubsanacion": ISODate("2025-07-11T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 1, "fechaInmovilizacion": ISODate("2025-07-04T00:00:00Z"), "motivo": "Fuga en rosca de la válvula", "nroPrecinto": "PRE-2025-0001", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 1, "codUsuario": 23, "fechaSubsanacion": ISODate("2025-07-18T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 1, "fechaInfraccion": ISODate("2025-07-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 1, "nombre": "Falta de señalización", "multaUIT": 0.5, "gravedad": {"codNivelGravedad": 1, "nombre": "Leve"}}, "sanciones": [{"codSancion": 1, "monto": 2675.0, "nroResolucion": "RES-2025-0003", "fechaResolucion": ISODate("2025-09-21T00:00:00Z"), "estado": "Apelada"}]}, {"codInfraccion": 2, "fechaInfraccion": ISODate("2025-07-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 12, "nombre": "Ventilación inadecuada del almacén", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 2, "monto": 16050.0, "nroResolucion": "RES-2025-0001", "fechaResolucion": ISODate("2025-09-17T00:00:00Z"), "estado": "En fraccionamiento"}]}]},
  {"_id": 2, "nroActa": "ACTA-2025-0002", "fechaInspeccion": ISODate("2025-07-14T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 299, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 7, "razonSocial": "Inversiones Libertad S.A.C.", "codOsinergmin": "PE-GLP-0007"}, "inspectores": [{"codInspector": 3, "nombres": "Sandra", "apellidos": "Espinoza Salcedo", "rol": "Líder de inspección"}, {"codInspector": 26, "nombres": "Sandra", "apellidos": "Herrera Vera", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}], "cilindrosVerificados": [{"codCilindro": 10, "serie": "CIL-2021-00010", "resultado": "Conforme", "pesoVerificado": 81.81}, {"codCilindro": 56, "serie": "CIL-2024-00056", "resultado": "Conforme", "pesoVerificado": 82.04}, {"codCilindro": 290, "serie": "CIL-2024-00290", "resultado": "Conforme", "pesoVerificado": 25.16}], "observaciones": [], "infracciones": []},
  {"_id": 3, "nroActa": "ACTA-2025-0003", "fechaInspeccion": ISODate("2025-07-18T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 238, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 14, "razonSocial": "GLP Progreso S.A.", "codOsinergmin": "PE-GLP-0014"}, "inspectores": [{"codInspector": 32, "nombres": "Álvaro", "apellidos": "Salcedo Ayala", "rol": "Observador"}, {"codInspector": 74, "nombres": "Flor", "apellidos": "Cárdenas Ruiz", "rol": "Líder de inspección"}, {"codInspector": 78, "nombres": "Miguel", "apellidos": "Herrera Prado", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores sin tarjeta de inspección mensual ni precinto"}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 107, "serie": "CIL-2019-00107", "resultado": "Observado", "pesoVerificado": 81.94}, {"codCilindro": 242, "serie": "CIL-2013-00242", "resultado": "Observado", "pesoVerificado": 32.78}, {"codCilindro": 248, "serie": "CIL-2023-00248", "resultado": "Conforme", "pesoVerificado": 14.3}], "observaciones": [{"codObservacion": 2, "codCilindro": 107, "serie": "CIL-2019-00107", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2025-07-18T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-17T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 2, "codUsuario": 14, "fechaSubsanacion": ISODate("2025-08-01T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 3, "codCilindro": 242, "serie": "CIL-2013-00242", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2025-07-18T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-17T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 3, "codUsuario": 14, "fechaSubsanacion": ISODate("2025-07-27T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 3, "fechaInfraccion": ISODate("2025-07-18T00:00:00Z"), "tipo": {"codTipoInfraccion": 2, "nombre": "Extintores vencidos", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": [{"codSancion": 3, "monto": 5350.0, "nroResolucion": "RES-2025-0002", "fechaResolucion": ISODate("2025-09-18T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 4, "nroActa": "ACTA-2025-0004", "fechaInspeccion": ISODate("2025-07-24T00:00:00Z"), "horaInspeccion": "16:15:00", "cantidadCilindros": 106, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 100, "razonSocial": "GLP Santa Rosa S.A.C.", "codOsinergmin": "PE-GLP-0100"}, "inspectores": [{"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores sin tarjeta de inspección mensual ni precinto"}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 36, "serie": "CIL-2016-00036", "resultado": "Observado", "pesoVerificado": 32.3}, {"codCilindro": 128, "serie": "CIL-2016-00128", "resultado": "Rechazado", "pesoVerificado": 32.16}], "observaciones": [{"codObservacion": 4, "codCilindro": 36, "serie": "CIL-2016-00036", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-07-24T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-08T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 2, "fechaInmovilizacion": ISODate("2025-07-24T00:00:00Z"), "motivo": "Serie ilegible", "nroPrecinto": "PRE-2025-0002", "fechaLevantamiento": ISODate("2025-08-07T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 4, "codUsuario": 100, "fechaSubsanacion": ISODate("2025-08-04T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 5, "codCilindro": 128, "serie": "CIL-2016-00128", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-07-24T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-03T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 3, "fechaInmovilizacion": ISODate("2025-07-24T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2025-0003", "fechaLevantamiento": ISODate("2025-08-01T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 5, "codUsuario": 100, "fechaSubsanacion": ISODate("2025-07-30T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 4, "fechaInfraccion": ISODate("2025-07-24T00:00:00Z"), "tipo": {"codTipoInfraccion": 2, "nombre": "Extintores vencidos", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": []}]},
  {"_id": 5, "nroActa": "ACTA-2025-0005", "fechaInspeccion": ISODate("2025-07-25T00:00:00Z"), "horaInspeccion": "15:30:00", "cantidadCilindros": 327, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C.", "codOsinergmin": "PE-GLP-0080"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Observador"}, {"codInspector": 70, "nombres": "María", "apellidos": "Tapia Gómez", "rol": "Líder de inspección"}, {"codInspector": 93, "nombres": "Víctor", "apellidos": "Reyes Zapata", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Presión de agua por debajo de lo requerido en un sector"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Parcial", "observacion": "Certificado de calibración próximo a vencer"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Obstáculo parcial en una vía de evacuación"}], "cilindrosVerificados": [{"codCilindro": 19, "serie": "CIL-2010-00019", "resultado": "Rechazado", "pesoVerificado": 24.87}, {"codCilindro": 118, "serie": "CIL-2021-00118", "resultado": "Conforme", "pesoVerificado": 24.48}, {"codCilindro": 157, "serie": "CIL-2024-00157", "resultado": "Conforme", "pesoVerificado": 24.83}, {"codCilindro": 195, "serie": "CIL-2015-00195", "resultado": "Conforme", "pesoVerificado": 24.76}], "observaciones": [{"codObservacion": 6, "codCilindro": 19, "serie": "CIL-2010-00019", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-07-25T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 4, "fechaInmovilizacion": ISODate("2025-07-25T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2025-0004", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 6, "codUsuario": 80, "fechaSubsanacion": ISODate("2025-08-04T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 6, "nroActa": "ACTA-2025-0006", "fechaInspeccion": ISODate("2025-07-25T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 28, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 25, "razonSocial": "Corporación Rímac S.A.C.", "codOsinergmin": "PE-GLP-0025"}, "inspectores": [{"codInspector": 74, "nombres": "Flor", "apellidos": "Cárdenas Ruiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 132, "serie": "CIL-2024-00132", "resultado": "Conforme", "pesoVerificado": 32.66}, {"codCilindro": 278, "serie": "CIL-2012-00278", "resultado": "Observado", "pesoVerificado": 13.33}], "observaciones": [{"codObservacion": 7, "codCilindro": 278, "serie": "CIL-2012-00278", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2025-07-25T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-24T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 7, "codUsuario": 25, "fechaSubsanacion": ISODate("2025-08-25T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 7, "nroActa": "ACTA-2025-0007", "fechaInspeccion": ISODate("2025-07-30T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 91, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 56, "razonSocial": "Grupo Lima Norte S.R.L.", "codOsinergmin": "PE-GLP-0056"}, "inspectores": [{"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 39, "serie": "CIL-2012-00039", "resultado": "Rechazado", "pesoVerificado": 81.93}, {"codCilindro": 221, "serie": "CIL-2021-00221", "resultado": "Conforme", "pesoVerificado": 82.01}], "observaciones": [{"codObservacion": 8, "codCilindro": 39, "serie": "CIL-2012-00039", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-07-30T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-09T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 5, "fechaInmovilizacion": ISODate("2025-07-30T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2025-0005", "fechaLevantamiento": ISODate("2025-08-03T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 8, "codUsuario": 56, "fechaSubsanacion": ISODate("2025-08-03T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 8, "nroActa": "ACTA-2025-0008", "fechaInspeccion": ISODate("2025-08-01T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 129, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 37, "razonSocial": "Petrogas Valle Verde S.R.L.", "codOsinergmin": "PE-GLP-0037"}, "inspectores": [{"codInspector": 21, "nombres": "Juan", "apellidos": "Paredes Rueda", "rol": "Líder de inspección"}, {"codInspector": 27, "nombres": "Andrés", "apellidos": "Palomino Condori", "rol": "Observador"}], "condiciones": [{"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 171, "serie": "CIL-2024-00171", "resultado": "Conforme", "pesoVerificado": 32.61}, {"codCilindro": 231, "serie": "CIL-2023-00231", "resultado": "Observado", "pesoVerificado": 24.51}, {"codCilindro": 257, "serie": "CIL-2022-00257", "resultado": "Conforme", "pesoVerificado": 24.82}], "observaciones": [{"codObservacion": 9, "codCilindro": 231, "serie": "CIL-2023-00231", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-08-01T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-16T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 6, "fechaInmovilizacion": ISODate("2025-08-01T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2025-0006", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 9, "codUsuario": 37, "fechaSubsanacion": ISODate("2025-08-20T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": []},
  {"_id": 9, "nroActa": "ACTA-2025-0009", "fechaInspeccion": ISODate("2025-08-07T00:00:00Z"), "horaInspeccion": "15:30:00", "cantidadCilindros": 290, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 69, "razonSocial": "Inversiones Andino S.R.L.", "codOsinergmin": "PE-GLP-0069"}, "inspectores": [{"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Inspector de apoyo"}, {"codInspector": 58, "nombres": "Mario", "apellidos": "Rojas Cabrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 59, "serie": "CIL-2017-00059", "resultado": "Conforme", "pesoVerificado": 32.62}, {"codCilindro": 158, "serie": "CIL-2014-00158", "resultado": "Observado", "pesoVerificado": 24.35}], "observaciones": [{"codObservacion": 10, "codCilindro": 158, "serie": "CIL-2014-00158", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2025-08-07T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-22T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 7, "fechaInmovilizacion": ISODate("2025-08-07T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2025-0007", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 10, "codUsuario": 69, "fechaSubsanacion": ISODate("2025-08-09T00:00:00Z"), "resultado": null}]}], "infracciones": [{"codInfraccion": 5, "fechaInfraccion": ISODate("2025-08-07T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 10, "nroActa": "ACTA-2025-0010", "fechaInspeccion": ISODate("2025-08-08T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 495, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L.", "codOsinergmin": "PE-GLP-0099"}, "inspectores": [{"codInspector": 80, "nombres": "Sofía", "apellidos": "Navarro Cruz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "No aplica", "observacion": "No aplica para esta planta"}], "cilindrosVerificados": [{"codCilindro": 32, "serie": "CIL-2012-00032", "resultado": "Observado", "pesoVerificado": 24.8}, {"codCilindro": 93, "serie": "CIL-2018-00093", "resultado": "Conforme", "pesoVerificado": 24.8}, {"codCilindro": 134, "serie": "CIL-2022-00134", "resultado": "Conforme", "pesoVerificado": 24.87}], "observaciones": [{"codObservacion": 11, "codCilindro": 32, "serie": "CIL-2012-00032", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2025-08-08T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-07T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 11, "codUsuario": 99, "fechaSubsanacion": ISODate("2025-08-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 11, "nroActa": "ACTA-2025-0011", "fechaInspeccion": ISODate("2025-08-14T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 321, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L.", "codOsinergmin": "PE-GLP-0060"}, "inspectores": [{"codInspector": 56, "nombres": "Natalia", "apellidos": "Mendoza Herrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 38, "serie": "CIL-2024-00038", "resultado": "Conforme", "pesoVerificado": 81.98}, {"codCilindro": 70, "serie": "CIL-2017-00070", "resultado": "Conforme", "pesoVerificado": 14.45}, {"codCilindro": 269, "serie": "CIL-2021-00269", "resultado": "Conforme", "pesoVerificado": 14.57}], "observaciones": [], "infracciones": []},
  {"_id": 12, "nroActa": "ACTA-2025-0012", "fechaInspeccion": ISODate("2025-08-15T00:00:00Z"), "horaInspeccion": "10:15:00", "cantidadCilindros": 319, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 34, "razonSocial": "Gas Santa Rosa S.R.L.", "codOsinergmin": "PE-GLP-0034"}, "inspectores": [{"codInspector": 36, "nombres": "Jorge", "apellidos": "Reyes Castañeda", "rol": "Líder de inspección"}, {"codInspector": 42, "nombres": "Luz", "apellidos": "Mejía Rojas", "rol": "Inspector técnico"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "No cumple", "observacion": "Operarios sin capacitación vigente en manejo seguro de GLP"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 14, "serie": "CIL-2020-00014", "resultado": "Rechazado", "pesoVerificado": 24.65}, {"codCilindro": 69, "serie": "CIL-2023-00069", "resultado": "Conforme", "pesoVerificado": 25.03}], "observaciones": [{"codObservacion": 12, "codCilindro": 14, "serie": "CIL-2020-00014", "falla": {"codFalla": 16, "nombreFalla": "Ranuras o rayaduras profundas", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Esmerilar y medir espesor; dar de baja si es menor al mínimo"]}, "fechaObservacion": ISODate("2025-08-15T00:00:00Z"), "plazoSubsanacion": ISODate("2025-08-25T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 8, "fechaInmovilizacion": ISODate("2025-08-15T00:00:00Z"), "motivo": "Daño profundo en el casco", "nroPrecinto": "PRE-2025-0008", "fechaLevantamiento": ISODate("2025-08-25T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 12, "codUsuario": 34, "fechaSubsanacion": ISODate("2025-08-23T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 6, "fechaInfraccion": ISODate("2025-08-15T00:00:00Z"), "tipo": {"codTipoInfraccion": 6, "nombre": "Personal sin capacitación", "multaUIT": 5.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": [{"codSancion": 4, "monto": 26750.0, "nroResolucion": "RES-2025-0005", "fechaResolucion": ISODate("2025-10-31T00:00:00Z"), "estado": "En fraccionamiento"}]}]},
  {"_id": 13, "nroActa": "ACTA-2025-0013", "fechaInspeccion": ISODate("2025-08-22T00:00:00Z"), "horaInspeccion": "10:45:00", "cantidadCilindros": 74, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 85, "razonSocial": "Petrogas Primavera S.A.C.", "codOsinergmin": "PE-GLP-0085"}, "inspectores": [{"codInspector": 8, "nombres": "Fernando", "apellidos": "Guerrero Rivas", "rol": "Líder de inspección"}, {"codInspector": 33, "nombres": "Lucía", "apellidos": "Valdivia Ruiz", "rol": "Observador"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 294, "serie": "CIL-2023-00294", "resultado": "Conforme", "pesoVerificado": 13.91}], "observaciones": [], "infracciones": []},
  {"_id": 14, "nroActa": "ACTA-2025-0014", "fechaInspeccion": ISODate("2025-08-26T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 243, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 65, "razonSocial": "Inversiones Costa Azul S.A.C.", "codOsinergmin": "PE-GLP-0065"}, "inspectores": [{"codInspector": 14, "nombres": "Hugo", "apellidos": "Rojas Apaza", "rol": "Observador"}, {"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "No cumple", "observacion": "No se presentó el reporte mensual requerido"}], "cilindrosVerificados": [{"codCilindro": 185, "serie": "CIL-2023-00185", "resultado": "Conforme", "pesoVerificado": 32.73}, {"codCilindro": 274, "serie": "CIL-2017-00274", "resultado": "Rechazado", "pesoVerificado": 14.35}], "observaciones": [{"codObservacion": 13, "codCilindro": 274, "serie": "CIL-2017-00274", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2025-08-26T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-02T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 9, "fechaInmovilizacion": ISODate("2025-08-26T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2025-0009", "fechaLevantamiento": ISODate("2025-09-07T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 13, "codUsuario": 65, "fechaSubsanacion": ISODate("2025-09-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 7, "fechaInfraccion": ISODate("2025-08-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 21, "nombre": "No presentar información requerida", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": []}]},
  {"_id": 15, "nroActa": "ACTA-2025-0015", "fechaInspeccion": ISODate("2025-08-27T00:00:00Z"), "horaInspeccion": "12:00:00", "cantidadCilindros": 108, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 58, "razonSocial": "Inversiones Andino S.A.C.", "codOsinergmin": "PE-GLP-0058"}, "inspectores": [{"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Inspector técnico"}, {"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia sin simulacros registrados"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "No cumple", "observacion": "Operarios sin capacitación vigente en manejo seguro de GLP"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 129, "serie": "CIL-2021-00129", "resultado": "Conforme", "pesoVerificado": 32.58}, {"codCilindro": 283, "serie": "CIL-2025-00283", "resultado": "Observado", "pesoVerificado": 24.62}], "observaciones": [{"codObservacion": 14, "codCilindro": 283, "serie": "CIL-2025-00283", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-08-27T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-26T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 14, "codUsuario": 58, "fechaSubsanacion": ISODate("2025-09-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 8, "fechaInfraccion": ISODate("2025-08-27T00:00:00Z"), "tipo": {"codTipoInfraccion": 6, "nombre": "Personal sin capacitación", "multaUIT": 5.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": []}]},
  {"_id": 16, "nroActa": "ACTA-2025-0016", "fechaInspeccion": ISODate("2025-08-29T00:00:00Z"), "horaInspeccion": "08:15:00", "cantidadCilindros": 296, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 92, "razonSocial": "Petrogas Cordillera S.A.", "codOsinergmin": "PE-GLP-0092"}, "inspectores": [{"codInspector": 2, "nombres": "Jorge", "apellidos": "Ponce Ugarte", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "No cumple", "observacion": "Balanza de llenado sin certificado de calibración vigente"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 86, "serie": "CIL-2018-00086", "resultado": "Rechazado", "pesoVerificado": 14.43}, {"codCilindro": 100, "serie": "CIL-2012-00100", "resultado": "Conforme", "pesoVerificado": 14.14}], "observaciones": [{"codObservacion": 15, "codCilindro": 86, "serie": "CIL-2018-00086", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-08-29T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-08T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 10, "fechaInmovilizacion": ISODate("2025-08-29T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2025-0010", "fechaLevantamiento": ISODate("2025-09-06T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 15, "codUsuario": 92, "fechaSubsanacion": ISODate("2025-09-03T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 9, "fechaInfraccion": ISODate("2025-08-29T00:00:00Z"), "tipo": {"codTipoInfraccion": 5, "nombre": "Balanza descalibrada", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 5, "monto": 21400.0, "nroResolucion": "RES-2025-0010", "fechaResolucion": ISODate("2025-11-23T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 17, "nroActa": "ACTA-2025-0017", "fechaInspeccion": ISODate("2025-08-29T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 127, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 4, "razonSocial": "Inversiones Primavera E.I.R.L.", "codOsinergmin": "PE-GLP-0004"}, "inspectores": [{"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "No cumple", "observacion": "Sin constancias de capacitación del personal nuevo"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 110, "serie": "CIL-2016-00110", "resultado": "Observado", "pesoVerificado": 24.8}, {"codCilindro": 282, "serie": "CIL-2023-00282", "resultado": "Observado", "pesoVerificado": 24.14}], "observaciones": [{"codObservacion": 16, "codCilindro": 282, "serie": "CIL-2023-00282", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2025-08-29T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-28T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 16, "codUsuario": 4, "fechaSubsanacion": ISODate("2025-09-15T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 17, "codCilindro": 110, "serie": "CIL-2016-00110", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-08-29T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-28T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 17, "codUsuario": 4, "fechaSubsanacion": ISODate("2025-09-21T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 10, "fechaInfraccion": ISODate("2025-08-29T00:00:00Z"), "tipo": {"codTipoInfraccion": 6, "nombre": "Personal sin capacitación", "multaUIT": 5.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": []}]},
  {"_id": 18, "nroActa": "ACTA-2025-0018", "fechaInspeccion": ISODate("2025-09-01T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 159, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 1, "razonSocial": "Energía y Gas Andino S.A.C.", "codOsinergmin": "PE-GLP-0001"}, "inspectores": [{"codInspector": 97, "nombres": "Roberto", "apellidos": "Cáceres Pinto", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 84, "serie": "CIL-2024-00084", "resultado": "Observado", "pesoVerificado": 24.54}, {"codCilindro": 292, "serie": "CIL-2016-00292", "resultado": "Observado", "pesoVerificado": 24.42}], "observaciones": [{"codObservacion": 18, "codCilindro": 84, "serie": "CIL-2024-00084", "falla": {"codFalla": 15, "nombreFalla": "Cilindro ajeno a la marca autorizada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro ajeno y devolverlo a su titular"]}, "fechaObservacion": ISODate("2025-09-01T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-16T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 11, "fechaInmovilizacion": ISODate("2025-09-01T00:00:00Z"), "motivo": "Cilindro ajeno sin autorización", "nroPrecinto": "PRE-2025-0011", "fechaLevantamiento": ISODate("2025-09-15T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 18, "codUsuario": 1, "fechaSubsanacion": ISODate("2025-09-14T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 19, "codCilindro": 292, "serie": "CIL-2016-00292", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2025-09-01T00:00:00Z"), "plazoSubsanacion": ISODate("2025-10-01T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 19, "codUsuario": 1, "fechaSubsanacion": ISODate("2025-09-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 11, "fechaInfraccion": ISODate("2025-09-01T00:00:00Z"), "tipo": {"codTipoInfraccion": 7, "nombre": "Llenado de cilindros ajenos", "multaUIT": 10.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 6, "monto": 53500.0, "nroResolucion": "RES-2025-0009", "fechaResolucion": ISODate("2025-11-21T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 12, "fechaInfraccion": ISODate("2025-09-01T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 7, "monto": 18725.0, "nroResolucion": "RES-2025-0004", "fechaResolucion": ISODate("2025-10-25T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 19, "nroActa": "ACTA-2025-0019", "fechaInspeccion": ISODate("2025-09-05T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 55, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 11, "razonSocial": "Grupo Central S.A.C.", "codOsinergmin": "PE-GLP-0011"}, "inspectores": [{"codInspector": 60, "nombres": "Miguel", "apellidos": "Rueda Castillo", "rol": "Observador"}, {"codInspector": 88, "nombres": "Diana", "apellidos": "Zapata Rivas", "rol": "Líder de inspección"}, {"codInspector": 95, "nombres": "Roberto", "apellidos": "Ramírez Salazar", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 151, "serie": "CIL-2021-00151", "resultado": "Observado", "pesoVerificado": 24.78}, {"codCilindro": 163, "serie": "CIL-2017-00163", "resultado": "Conforme", "pesoVerificado": 13.83}], "observaciones": [{"codObservacion": 20, "codCilindro": 151, "serie": "CIL-2021-00151", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2025-09-05T00:00:00Z"), "plazoSubsanacion": ISODate("2025-10-05T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 20, "codUsuario": 11, "fechaSubsanacion": ISODate("2025-09-08T00:00:00Z"), "resultado": null}]}], "infracciones": []},
  {"_id": 20, "nroActa": "ACTA-2025-0020", "fechaInspeccion": ISODate("2025-09-12T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 240, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 95, "razonSocial": "Gas Tahuantinsuyo E.I.R.L.", "codOsinergmin": "PE-GLP-0095"}, "inspectores": [{"codInspector": 23, "nombres": "Carmen", "apellidos": "Ramírez Tito", "rol": "Líder de inspección"}, {"codInspector": 77, "nombres": "Gladys", "apellidos": "Arce Condori", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 46, "serie": "CIL-2015-00046", "resultado": "Conforme", "pesoVerificado": 24.8}, {"codCilindro": 55, "serie": "CIL-2017-00055", "resultado": "Conforme", "pesoVerificado": 81.8}], "observaciones": [], "infracciones": []},
  {"_id": 21, "nroActa": "ACTA-2025-0021", "fechaInspeccion": ISODate("2025-09-12T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 176, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L.", "codOsinergmin": "PE-GLP-0099"}, "inspectores": [{"codInspector": 84, "nombres": "Raúl", "apellidos": "Paz Vega", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Parcial", "observacion": "Falta capacitación a dos operarios"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 32, "serie": "CIL-2012-00032", "resultado": "Conforme", "pesoVerificado": 24.8}, {"codCilindro": 93, "serie": "CIL-2018-00093", "resultado": "Conforme", "pesoVerificado": 24.79}], "observaciones": [], "infracciones": []},
  {"_id": 22, "nroActa": "ACTA-2025-0022", "fechaInspeccion": ISODate("2025-09-12T00:00:00Z"), "horaInspeccion": "16:15:00", "cantidadCilindros": 163, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 63, "razonSocial": "Grupo Amazonas S.A.C.", "codOsinergmin": "PE-GLP-0063"}, "inspectores": [{"codInspector": 74, "nombres": "Flor", "apellidos": "Cárdenas Ruiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Bomba contra incendio fuera de servicio"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Detector de gas fuera de servicio en zona de llenado"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 256, "serie": "CIL-2022-00256", "resultado": "Observado", "pesoVerificado": 24.6}, {"codCilindro": 264, "serie": "CIL-2017-00264", "resultado": "Observado", "pesoVerificado": null}], "observaciones": [{"codObservacion": 21, "codCilindro": 264, "serie": "CIL-2017-00264", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-09-12T00:00:00Z"), "plazoSubsanacion": ISODate("2025-10-12T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": []}, {"codObservacion": 22, "codCilindro": 256, "serie": "CIL-2022-00256", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-09-12T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-27T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 12, "fechaInmovilizacion": ISODate("2025-09-12T00:00:00Z"), "motivo": "Serie ilegible", "nroPrecinto": "PRE-2025-0012", "fechaLevantamiento": ISODate("2025-09-17T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 21, "codUsuario": 63, "fechaSubsanacion": ISODate("2025-09-17T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 13, "fechaInfraccion": ISODate("2025-09-12T00:00:00Z"), "tipo": {"codTipoInfraccion": 11, "nombre": "Sistema contra incendio inoperativo", "multaUIT": 12.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 8, "monto": 64200.0, "nroResolucion": "RES-2025-0008", "fechaResolucion": ISODate("2025-11-13T00:00:00Z"), "estado": "Pendiente"}]}, {"codInfraccion": 14, "fechaInfraccion": ISODate("2025-09-12T00:00:00Z"), "tipo": {"codTipoInfraccion": 19, "nombre": "Detectores de gas inoperantes", "multaUIT": 8.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}]},
  {"_id": 23, "nroActa": "ACTA-2025-0023", "fechaInspeccion": ISODate("2025-09-16T00:00:00Z"), "horaInspeccion": "09:30:00", "cantidadCilindros": 35, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 24, "razonSocial": "Energía y Gas Costa Azul S.A.", "codOsinergmin": "PE-GLP-0024"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Reporte entregado con retraso"}], "cilindrosVerificados": [{"codCilindro": 187, "serie": "CIL-2018-00187", "resultado": "Rechazado", "pesoVerificado": 25.13}, {"codCilindro": 273, "serie": "CIL-2024-00273", "resultado": "Conforme", "pesoVerificado": 82.05}, {"codCilindro": 284, "serie": "CIL-2024-00284", "resultado": "Conforme", "pesoVerificado": 24.79}], "observaciones": [{"codObservacion": 23, "codCilindro": 187, "serie": "CIL-2018-00187", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2025-09-16T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-23T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 13, "fechaInmovilizacion": ISODate("2025-09-16T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2025-0013", "fechaLevantamiento": ISODate("2025-09-27T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 22, "codUsuario": 24, "fechaSubsanacion": ISODate("2025-09-26T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 24, "nroActa": "ACTA-2025-0024", "fechaInspeccion": ISODate("2025-09-18T00:00:00Z"), "horaInspeccion": "13:45:00", "cantidadCilindros": 131, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 74, "razonSocial": "Inversiones Primavera S.A.C.", "codOsinergmin": "PE-GLP-0074"}, "inspectores": [{"codInspector": 1, "nombres": "Valeria", "apellidos": "Fernández Delgado", "rol": "Líder de inspección"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Observador"}, {"codInspector": 88, "nombres": "Diana", "apellidos": "Zapata Rivas", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Ventilación insuficiente en zona de almacenamiento"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 142, "serie": "CIL-2015-00142", "resultado": "Conforme", "pesoVerificado": 24.6}, {"codCilindro": 202, "serie": "CIL-2024-00202", "resultado": "Conforme", "pesoVerificado": 24.99}], "observaciones": [], "infracciones": [{"codInfraccion": 15, "fechaInfraccion": ISODate("2025-09-18T00:00:00Z"), "tipo": {"codTipoInfraccion": 12, "nombre": "Ventilación inadecuada del almacén", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 9, "monto": 16050.0, "nroResolucion": "RES-2025-0007", "fechaResolucion": ISODate("2025-11-10T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 25, "nroActa": "ACTA-2025-0025", "fechaInspeccion": ISODate("2025-09-22T00:00:00Z"), "horaInspeccion": "14:30:00", "cantidadCilindros": 327, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 62, "razonSocial": "GLP Ciudad Blanca S.A.C.", "codOsinergmin": "PE-GLP-0062"}, "inspectores": [{"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Líder de inspección"}, {"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Observador"}, {"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia vencido"}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No cumple", "observacion": "Personal sin calzado dieléctrico ni guantes"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 99, "serie": "CIL-2025-00099", "resultado": "Conforme", "pesoVerificado": 25.09}, {"codCilindro": 139, "serie": "CIL-2023-00139", "resultado": "Conforme", "pesoVerificado": 81.72}, {"codCilindro": 183, "serie": "CIL-2022-00183", "resultado": "Conforme", "pesoVerificado": null}, {"codCilindro": 227, "serie": "CIL-2018-00227", "resultado": "Rechazado", "pesoVerificado": 14.04}, {"codCilindro": 266, "serie": "CIL-2020-00266", "resultado": "Conforme", "pesoVerificado": 32.78}], "observaciones": [{"codObservacion": 24, "codCilindro": 227, "serie": "CIL-2018-00227", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2025-09-22T00:00:00Z"), "plazoSubsanacion": ISODate("2025-09-29T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 14, "fechaInmovilizacion": ISODate("2025-09-22T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2025-0014", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 23, "codUsuario": 62, "fechaSubsanacion": ISODate("2025-10-03T00:00:00Z"), "resultado": null}]}], "infracciones": [{"codInfraccion": 16, "fechaInfraccion": ISODate("2025-09-22T00:00:00Z"), "tipo": {"codTipoInfraccion": 9, "nombre": "Operar sin plan de contingencia", "multaUIT": 20.0, "gravedad": {"codNivelGravedad": 9, "nombre": "Crítica"}}, "sanciones": [{"codSancion": 10, "monto": 107000.0, "nroResolucion": "RES-2025-0006", "fechaResolucion": ISODate("2025-11-03T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 17, "fechaInfraccion": ISODate("2025-09-22T00:00:00Z"), "tipo": {"codTipoInfraccion": 15, "nombre": "Falta de equipo de protección personal", "multaUIT": 1.5, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 11, "monto": 8025.0, "nroResolucion": "RES-2025-0011", "fechaResolucion": ISODate("2025-12-01T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 26, "nroActa": "ACTA-2025-0026", "fechaInspeccion": ISODate("2025-10-03T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 50, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 41, "razonSocial": "Gasocentro Lurín E.I.R.L.", "codOsinergmin": "PE-GLP-0041"}, "inspectores": [{"codInspector": 52, "nombres": "Óscar", "apellidos": "Cabrera Pinedo", "rol": "Líder de inspección"}, {"codInspector": 75, "nombres": "Luis", "apellidos": "Castillo Ponce", "rol": "Inspector técnico"}, {"codInspector": 99, "nombres": "Patricia", "apellidos": "Bravo Castañeda", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Parcial", "observacion": "Certificado de calibración próximo a vencer"}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 41, "serie": "CIL-2022-00041", "resultado": "Observado", "pesoVerificado": 24.41}, {"codCilindro": 297, "serie": "CIL-2012-00297", "resultado": "Conforme", "pesoVerificado": 82.18}], "observaciones": [{"codObservacion": 25, "codCilindro": 41, "serie": "CIL-2022-00041", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-10-03T00:00:00Z"), "plazoSubsanacion": ISODate("2025-10-18T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 15, "fechaInmovilizacion": ISODate("2025-10-03T00:00:00Z"), "motivo": "Serie ilegible", "nroPrecinto": "PRE-2025-0015", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": []}], "infracciones": []},
  {"_id": 27, "nroActa": "ACTA-2025-0027", "fechaInspeccion": ISODate("2025-10-03T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 174, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 18, "razonSocial": "Energía y Gas Valle Verde S.A.C.", "codOsinergmin": "PE-GLP-0018"}, "inspectores": [{"codInspector": 38, "nombres": "Pedro", "apellidos": "Gómez Campos", "rol": "Líder de inspección"}, {"codInspector": 97, "nombres": "Roberto", "apellidos": "Cáceres Pinto", "rol": "Observador"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 176, "serie": "CIL-2024-00176", "resultado": "Conforme", "pesoVerificado": 25.04}, {"codCilindro": 288, "serie": "CIL-2021-00288", "resultado": "Conforme", "pesoVerificado": 24.4}], "observaciones": [], "infracciones": []},
  {"_id": 28, "nroActa": "ACTA-2025-0028", "fechaInspeccion": ISODate("2025-10-07T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 98, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0023"}, "inspectores": [{"codInspector": 23, "nombres": "Carmen", "apellidos": "Ramírez Tito", "rol": "Observador"}, {"codInspector": 66, "nombres": "Claudia", "apellidos": "Dávila Dávila", "rol": "Líder de inspección"}, {"codInspector": 77, "nombres": "Gladys", "apellidos": "Arce Condori", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 63, "serie": "CIL-2017-00063", "resultado": "Conforme", "pesoVerificado": 24.46}, {"codCilindro": 83, "serie": "CIL-2024-00083", "resultado": "Conforme", "pesoVerificado": 14.6}, {"codCilindro": 155, "serie": "CIL-2021-00155", "resultado": "Conforme", "pesoVerificado": 81.75}], "observaciones": [], "infracciones": []},
  {"_id": 29, "nroActa": "ACTA-2025-0029", "fechaInspeccion": ISODate("2025-10-17T00:00:00Z"), "horaInspeccion": "09:15:00", "cantidadCilindros": 133, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 38, "razonSocial": "Distribuidora Progreso S.A.C.", "codOsinergmin": "PE-GLP-0038"}, "inspectores": [{"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Inspector técnico"}, {"codInspector": 34, "nombres": "Óscar", "apellidos": "Huamán Carrasco", "rol": "Observador"}, {"codInspector": 41, "nombres": "Verónica", "apellidos": "Chávez Cabrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 104, "serie": "CIL-2017-00104", "resultado": "Conforme", "pesoVerificado": 14.39}, {"codCilindro": 260, "serie": "CIL-2017-00260", "resultado": "Conforme", "pesoVerificado": 24.81}], "observaciones": [], "infracciones": []},
  {"_id": 30, "nroActa": "ACTA-2025-0030", "fechaInspeccion": ISODate("2025-10-17T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 20, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 40, "razonSocial": "Petrogas Lima Sur S.A.C.", "codOsinergmin": "PE-GLP-0040"}, "inspectores": [{"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 199, "serie": "CIL-2018-00199", "resultado": "Conforme", "pesoVerificado": 25.19}, {"codCilindro": 272, "serie": "CIL-2017-00272", "resultado": "Conforme", "pesoVerificado": null}], "observaciones": [], "infracciones": []},
  {"_id": 31, "nroActa": "ACTA-2025-0031", "fechaInspeccion": ISODate("2025-10-21T00:00:00Z"), "horaInspeccion": "11:30:00", "cantidadCilindros": 45, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0091"}, "inspectores": [{"codInspector": 39, "nombres": "Patricia", "apellidos": "Cabrera Soto", "rol": "Inspector de apoyo"}, {"codInspector": 40, "nombres": "Luz", "apellidos": "Chunga Cáceres", "rol": "Líder de inspección"}, {"codInspector": 99, "nombres": "Patricia", "apellidos": "Bravo Castañeda", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 280, "serie": "CIL-2022-00280", "resultado": "Conforme", "pesoVerificado": 24.76}], "observaciones": [], "infracciones": []},
  {"_id": 32, "nroActa": "ACTA-2025-0032", "fechaInspeccion": ISODate("2025-10-24T00:00:00Z"), "horaInspeccion": "13:30:00", "cantidadCilindros": 95, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 58, "razonSocial": "Inversiones Andino S.A.C.", "codOsinergmin": "PE-GLP-0058"}, "inspectores": [{"codInspector": 5, "nombres": "Carmen", "apellidos": "Ponce Ocampo", "rol": "Observador"}, {"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Líder de inspección"}, {"codInspector": 43, "nombres": "Gladys", "apellidos": "Ramírez Yupanqui", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Cilindros llenos y vacíos mezclados en la misma área"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 129, "serie": "CIL-2021-00129", "resultado": "Conforme", "pesoVerificado": 32.75}, {"codCilindro": 283, "serie": "CIL-2025-00283", "resultado": "Conforme", "pesoVerificado": 24.67}], "observaciones": [], "infracciones": [{"codInfraccion": 18, "fechaInfraccion": ISODate("2025-10-24T00:00:00Z"), "tipo": {"codTipoInfraccion": 14, "nombre": "Almacenamiento inadecuado de cilindros", "multaUIT": 2.0, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": []}]},
  {"_id": 33, "nroActa": "ACTA-2025-0033", "fechaInspeccion": ISODate("2025-10-24T00:00:00Z"), "horaInspeccion": "14:30:00", "cantidadCilindros": 222, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L.", "codOsinergmin": "PE-GLP-0051"}, "inspectores": [{"codInspector": 29, "nombres": "Gabriela", "apellidos": "Medina Castañeda", "rol": "Líder de inspección"}, {"codInspector": 65, "nombres": "Mario", "apellidos": "Bravo Paz", "rol": "Observador"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Demora en el acceso a un área restringida"}], "cilindrosVerificados": [{"codCilindro": 57, "serie": "CIL-2012-00057", "resultado": "Rechazado", "pesoVerificado": 24.56}, {"codCilindro": 146, "serie": "CIL-2022-00146", "resultado": "Conforme", "pesoVerificado": 32.63}], "observaciones": [{"codObservacion": 26, "codCilindro": 57, "serie": "CIL-2012-00057", "falla": {"codFalla": 16, "nombreFalla": "Ranuras o rayaduras profundas", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Esmerilar y medir espesor; dar de baja si es menor al mínimo"]}, "fechaObservacion": ISODate("2025-10-24T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-03T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 16, "fechaInmovilizacion": ISODate("2025-10-24T00:00:00Z"), "motivo": "Daño profundo en el casco", "nroPrecinto": "PRE-2025-0016", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 24, "codUsuario": 51, "fechaSubsanacion": ISODate("2025-11-01T00:00:00Z"), "resultado": null}]}], "infracciones": []},
  {"_id": 34, "nroActa": "ACTA-2025-0034", "fechaInspeccion": ISODate("2025-10-24T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 352, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C.", "codOsinergmin": "PE-GLP-0080"}, "inspectores": [{"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Líder de inspección"}, {"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Parcial", "observacion": "Certificado de calibración próximo a vencer"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 118, "serie": "CIL-2021-00118", "resultado": "Conforme", "pesoVerificado": 24.55}, {"codCilindro": 157, "serie": "CIL-2024-00157", "resultado": "Observado", "pesoVerificado": 23.9}, {"codCilindro": 195, "serie": "CIL-2015-00195", "resultado": "Conforme", "pesoVerificado": 24.74}], "observaciones": [{"codObservacion": 27, "codCilindro": 157, "serie": "CIL-2024-00157", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2025-10-24T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-23T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 25, "codUsuario": 80, "fechaSubsanacion": ISODate("2025-11-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 35, "nroActa": "ACTA-2025-0035", "fechaInspeccion": ISODate("2025-10-29T00:00:00Z"), "horaInspeccion": "08:30:00", "cantidadCilindros": 29, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 55, "razonSocial": "Petrogas Chillón S.A.", "codOsinergmin": "PE-GLP-0055"}, "inspectores": [{"codInspector": 47, "nombres": "Ricardo", "apellidos": "Palomino Ruiz", "rol": "Líder de inspección"}, {"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Observador"}, {"codInspector": 77, "nombres": "Gladys", "apellidos": "Arce Condori", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 229, "serie": "CIL-2018-00229", "resultado": "Conforme", "pesoVerificado": 24.76}], "observaciones": [], "infracciones": []},
  {"_id": 36, "nroActa": "ACTA-2025-0036", "fechaInspeccion": ISODate("2025-10-30T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 318, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 6, "razonSocial": "Corporación Horizonte S.A.C.", "codOsinergmin": "PE-GLP-0006"}, "inspectores": [{"codInspector": 4, "nombres": "Elena", "apellidos": "Quispe Apaza", "rol": "Inspector de apoyo"}, {"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Registros de mantenimiento incompletos"}], "cilindrosVerificados": [{"codCilindro": 220, "serie": "CIL-2020-00220", "resultado": "Observado", "pesoVerificado": 24.79}, {"codCilindro": 244, "serie": "CIL-2024-00244", "resultado": "Conforme", "pesoVerificado": 32.45}], "observaciones": [{"codObservacion": 28, "codCilindro": 220, "serie": "CIL-2020-00220", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2025-10-30T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-14T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 17, "fechaInmovilizacion": ISODate("2025-10-30T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2025-0017", "fechaLevantamiento": ISODate("2025-11-06T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 26, "codUsuario": 118, "fechaSubsanacion": ISODate("2025-11-06T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 19, "fechaInfraccion": ISODate("2025-10-30T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 12, "monto": 16500.0, "nroResolucion": "RES-2026-0003", "fechaResolucion": ISODate("2026-01-27T00:00:00Z"), "estado": "Pendiente"}]}]},
  {"_id": 37, "nroActa": "ACTA-2025-0037", "fechaInspeccion": ISODate("2025-10-31T00:00:00Z"), "horaInspeccion": "08:45:00", "cantidadCilindros": 367, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C.", "codOsinergmin": "PE-GLP-0052"}, "inspectores": [{"codInspector": 35, "nombres": "Claudia", "apellidos": "Díaz Fernández", "rol": "Líder de inspección"}, {"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Observador"}, {"codInspector": 68, "nombres": "Sofía", "apellidos": "Ponce Reyes", "rol": "Observador"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "No cumple", "observacion": "Operarios sin capacitación vigente en manejo seguro de GLP"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 167, "serie": "CIL-2010-00167", "resultado": "Observado", "pesoVerificado": 13.74}, {"codCilindro": 193, "serie": "CIL-2014-00193", "resultado": "Conforme", "pesoVerificado": 32.38}, {"codCilindro": 219, "serie": "CIL-2022-00219", "resultado": "Rechazado", "pesoVerificado": 24.97}], "observaciones": [{"codObservacion": 29, "codCilindro": 167, "serie": "CIL-2010-00167", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2025-10-31T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-30T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 27, "codUsuario": 52, "fechaSubsanacion": ISODate("2025-11-19T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 30, "codCilindro": 219, "serie": "CIL-2022-00219", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-10-31T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-10T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 18, "fechaInmovilizacion": ISODate("2025-10-31T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0018", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 28, "codUsuario": 52, "fechaSubsanacion": ISODate("2025-11-14T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 20, "fechaInfraccion": ISODate("2025-10-31T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 13, "monto": 19250.0, "nroResolucion": "RES-2026-0004", "fechaResolucion": ISODate("2026-01-27T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 38, "nroActa": "ACTA-2025-0038", "fechaInspeccion": ISODate("2025-11-04T00:00:00Z"), "horaInspeccion": "15:00:00", "cantidadCilindros": 80, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 54, "razonSocial": "Distribuidora Lima Sur S.A.", "codOsinergmin": "PE-GLP-0054"}, "inspectores": [{"codInspector": 6, "nombres": "Patricia", "apellidos": "Díaz Villanueva", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No cumple", "observacion": "Personal sin calzado dieléctrico ni guantes"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 121, "serie": "CIL-2018-00121", "resultado": "Observado", "pesoVerificado": 81.79}], "observaciones": [{"codObservacion": 31, "codCilindro": 121, "serie": "CIL-2018-00121", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2025-11-04T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 29, "codUsuario": 117, "fechaSubsanacion": ISODate("2025-11-07T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 21, "fechaInfraccion": ISODate("2025-11-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 15, "nombre": "Falta de equipo de protección personal", "multaUIT": 1.5, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 14, "monto": 8025.0, "nroResolucion": "RES-2025-0013", "fechaResolucion": ISODate("2025-12-08T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 22, "fechaInfraccion": ISODate("2025-11-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 15, "monto": 16050.0, "nroResolucion": "RES-2025-0012", "fechaResolucion": ISODate("2025-12-07T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 39, "nroActa": "ACTA-2025-0039", "fechaInspeccion": ISODate("2025-11-04T00:00:00Z"), "horaInspeccion": "15:15:00", "cantidadCilindros": 90, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0089"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Parcial", "observacion": "EPP incompleto en un operario"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Salida de emergencia bloqueada con cilindros"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 22, "serie": "CIL-2020-00022", "resultado": "Observado", "pesoVerificado": 81.74}, {"codCilindro": 116, "serie": "CIL-2022-00116", "resultado": "Conforme", "pesoVerificado": 24.68}, {"codCilindro": 174, "serie": "CIL-2023-00174", "resultado": "Conforme", "pesoVerificado": 14.28}, {"codCilindro": 209, "serie": "CIL-2018-00209", "resultado": "Conforme", "pesoVerificado": 24.77}, {"codCilindro": 287, "serie": "CIL-2022-00287", "resultado": "Rechazado", "pesoVerificado": 24.87}], "observaciones": [{"codObservacion": 32, "codCilindro": 22, "serie": "CIL-2020-00022", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2025-11-04T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 30, "codUsuario": 89, "fechaSubsanacion": ISODate("2025-11-30T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 33, "codCilindro": 287, "serie": "CIL-2022-00287", "falla": {"codFalla": 17, "nombreFalla": "Fuga en rosca de válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Reemplazar el sello o empaque de la rosca de la válvula"]}, "fechaObservacion": ISODate("2025-11-04T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 19, "fechaInmovilizacion": ISODate("2025-11-04T00:00:00Z"), "motivo": "Fuga en rosca de la válvula", "nroPrecinto": "PRE-2025-0019", "fechaLevantamiento": ISODate("2025-11-16T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 31, "codUsuario": 89, "fechaSubsanacion": ISODate("2025-11-14T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 23, "fechaInfraccion": ISODate("2025-11-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 16, "monto": 22000.0, "nroResolucion": "RES-2026-0001", "fechaResolucion": ISODate("2026-01-09T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 40, "nroActa": "ACTA-2025-0040", "fechaInspeccion": ISODate("2025-11-07T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 28, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 93, "razonSocial": "GLP Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0093"}, "inspectores": [{"codInspector": 10, "nombres": "Diana", "apellidos": "Medina Villanueva", "rol": "Observador"}, {"codInspector": 99, "nombres": "Patricia", "apellidos": "Bravo Castañeda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Cilindros llenos y vacíos mezclados en la misma área"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Parcial", "observacion": "EPP incompleto en un operario"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 26, "serie": "CIL-2016-00026", "resultado": "Conforme", "pesoVerificado": 14.36}], "observaciones": [], "infracciones": []},
  {"_id": 41, "nroActa": "ACTA-2025-0041", "fechaInspeccion": ISODate("2025-11-11T00:00:00Z"), "horaInspeccion": "08:15:00", "cantidadCilindros": 234, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 9, "razonSocial": "Multigas Primavera S.R.L.", "codOsinergmin": "PE-GLP-0009"}, "inspectores": [{"codInspector": 43, "nombres": "Gladys", "apellidos": "Ramírez Yupanqui", "rol": "Líder de inspección"}, {"codInspector": 56, "nombres": "Natalia", "apellidos": "Mendoza Herrera", "rol": "Inspector técnico"}, {"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Observador"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}], "cilindrosVerificados": [{"codCilindro": 34, "serie": "CIL-2020-00034", "resultado": "Conforme", "pesoVerificado": 24.47}, {"codCilindro": 80, "serie": "CIL-2016-00080", "resultado": "Conforme", "pesoVerificado": 32.3}, {"codCilindro": 173, "serie": "CIL-2018-00173", "resultado": "Conforme", "pesoVerificado": 14.25}], "observaciones": [], "infracciones": []},
  {"_id": 42, "nroActa": "ACTA-2025-0042", "fechaInspeccion": ISODate("2025-11-11T00:00:00Z"), "horaInspeccion": "08:45:00", "cantidadCilindros": 266, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 70, "razonSocial": "Gasocentro Oriente S.A.C.", "codOsinergmin": "PE-GLP-0070"}, "inspectores": [{"codInspector": 47, "nombres": "Ricardo", "apellidos": "Palomino Ruiz", "rol": "Líder de inspección"}, {"codInspector": 87, "nombres": "Rocío", "apellidos": "Castañeda Medina", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia vencido"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 28, "serie": "CIL-2025-00028", "resultado": "Rechazado", "pesoVerificado": 82.1}, {"codCilindro": 147, "serie": "CIL-2018-00147", "resultado": "Conforme", "pesoVerificado": 32.22}, {"codCilindro": 247, "serie": "CIL-2022-00247", "resultado": "Conforme", "pesoVerificado": 24.99}, {"codCilindro": 268, "serie": "CIL-2017-00268", "resultado": "Conforme", "pesoVerificado": 24.67}], "observaciones": [{"codObservacion": 34, "codCilindro": 28, "serie": "CIL-2025-00028", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-11-11T00:00:00Z"), "plazoSubsanacion": ISODate("2025-11-21T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 20, "fechaInmovilizacion": ISODate("2025-11-11T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0020", "fechaLevantamiento": ISODate("2025-11-13T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 32, "codUsuario": 70, "fechaSubsanacion": ISODate("2025-11-13T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 24, "fechaInfraccion": ISODate("2025-11-11T00:00:00Z"), "tipo": {"codTipoInfraccion": 9, "nombre": "Operar sin plan de contingencia", "multaUIT": 20.0, "gravedad": {"codNivelGravedad": 9, "nombre": "Crítica"}}, "sanciones": [{"codSancion": 17, "monto": 110000.0, "nroResolucion": "RES-2026-0006", "fechaResolucion": ISODate("2026-01-30T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 43, "nroActa": "ACTA-2025-0043", "fechaInspeccion": ISODate("2025-11-19T00:00:00Z"), "horaInspeccion": "10:45:00", "cantidadCilindros": 163, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 49, "razonSocial": "Petrogas del Sol S.A.", "codOsinergmin": "PE-GLP-0049"}, "inspectores": [{"codInspector": 1, "nombres": "Valeria", "apellidos": "Fernández Delgado", "rol": "Líder de inspección"}, {"codInspector": 87, "nombres": "Rocío", "apellidos": "Castañeda Medina", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 161, "serie": "CIL-2020-00161", "resultado": "Observado", "pesoVerificado": 14.25}, {"codCilindro": 196, "serie": "CIL-2018-00196", "resultado": "Conforme", "pesoVerificado": 14.3}], "observaciones": [{"codObservacion": 35, "codCilindro": 161, "serie": "CIL-2020-00161", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2025-11-19T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 33, "codUsuario": 49, "fechaSubsanacion": ISODate("2025-11-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 25, "fechaInfraccion": ISODate("2025-11-19T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 44, "nroActa": "ACTA-2025-0044", "fechaInspeccion": ISODate("2025-11-19T00:00:00Z"), "horaInspeccion": "14:45:00", "cantidadCilindros": 102, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 20, "razonSocial": "Gas Libertad S.A.C.", "codOsinergmin": "PE-GLP-0020"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Observador"}, {"codInspector": 71, "nombres": "Rosa", "apellidos": "Linares Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Cilindros estibados sin sujeción ni orden"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 208, "serie": "CIL-2023-00208", "resultado": "Conforme", "pesoVerificado": null}, {"codCilindro": 223, "serie": "CIL-2023-00223", "resultado": "Conforme", "pesoVerificado": 82.25}], "observaciones": [], "infracciones": [{"codInfraccion": 26, "fechaInfraccion": ISODate("2025-11-19T00:00:00Z"), "tipo": {"codTipoInfraccion": 14, "nombre": "Almacenamiento inadecuado de cilindros", "multaUIT": 2.0, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 18, "monto": 11000.0, "nroResolucion": "RES-2026-0008", "fechaResolucion": ISODate("2026-02-11T00:00:00Z"), "estado": "En fraccionamiento"}]}]},
  {"_id": 45, "nroActa": "ACTA-2025-0045", "fechaInspeccion": ISODate("2025-11-21T00:00:00Z"), "horaInspeccion": "09:30:00", "cantidadCilindros": 246, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C.", "codOsinergmin": "PE-GLP-0008"}, "inspectores": [{"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Líder de inspección"}, {"codInspector": 39, "nombres": "Patricia", "apellidos": "Cabrera Soto", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Tanques sin la distancia mínima de seguridad respecto al área de llenado"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 101, "serie": "CIL-2021-00101", "resultado": "Conforme", "pesoVerificado": 82.03}, {"codCilindro": 205, "serie": "CIL-2021-00205", "resultado": "Observado", "pesoVerificado": 24.75}], "observaciones": [{"codObservacion": 36, "codCilindro": 205, "serie": "CIL-2021-00205", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2025-11-21T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-06T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 34, "codUsuario": 8, "fechaSubsanacion": ISODate("2025-11-26T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 27, "fechaInfraccion": ISODate("2025-11-21T00:00:00Z"), "tipo": {"codTipoInfraccion": 3, "nombre": "Incumplimiento de distancias", "multaUIT": 2.5, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 19, "monto": 13750.0, "nroResolucion": "RES-2026-0005", "fechaResolucion": ISODate("2026-01-27T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 46, "nroActa": "ACTA-2025-0046", "fechaInspeccion": ISODate("2025-11-21T00:00:00Z"), "horaInspeccion": "16:45:00", "cantidadCilindros": 148, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0015"}, "inspectores": [{"codInspector": 48, "nombres": "Marta", "apellidos": "Cuba Cárdenas", "rol": "Inspector de apoyo"}, {"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Inspector técnico"}, {"codInspector": 99, "nombres": "Patricia", "apellidos": "Bravo Castañeda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 88, "serie": "CIL-2018-00088", "resultado": "Conforme", "pesoVerificado": 24.77}, {"codCilindro": 131, "serie": "CIL-2022-00131", "resultado": "Rechazado", "pesoVerificado": 24.54}], "observaciones": [{"codObservacion": 37, "codCilindro": 131, "serie": "CIL-2022-00131", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-11-21T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-01T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 21, "fechaInmovilizacion": ISODate("2025-11-21T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0021", "fechaLevantamiento": ISODate("2025-12-02T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 35, "codUsuario": 15, "fechaSubsanacion": ISODate("2025-11-30T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 47, "nroActa": "ACTA-2025-0047", "fechaInspeccion": ISODate("2025-11-25T00:00:00Z"), "horaInspeccion": "12:00:00", "cantidadCilindros": 396, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A.", "codOsinergmin": "PE-GLP-0090"}, "inspectores": [{"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 27, "serie": "CIL-2025-00027", "resultado": "Conforme", "pesoVerificado": 24.77}, {"codCilindro": 85, "serie": "CIL-2015-00085", "resultado": "Conforme", "pesoVerificado": null}, {"codCilindro": 113, "serie": "CIL-2023-00113", "resultado": "Observado", "pesoVerificado": 24.96}, {"codCilindro": 217, "serie": "CIL-2022-00217", "resultado": "Rechazado", "pesoVerificado": 14.3}], "observaciones": [{"codObservacion": 38, "codCilindro": 113, "serie": "CIL-2023-00113", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2025-11-25T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 36, "codUsuario": 90, "fechaSubsanacion": ISODate("2025-12-04T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 39, "codCilindro": 217, "serie": "CIL-2022-00217", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-11-25T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-05T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 22, "fechaInmovilizacion": ISODate("2025-11-25T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2025-0022", "fechaLevantamiento": ISODate("2025-12-10T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 37, "codUsuario": 90, "fechaSubsanacion": ISODate("2025-12-08T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 48, "nroActa": "ACTA-2025-0048", "fechaInspeccion": ISODate("2025-12-05T00:00:00Z"), "horaInspeccion": "11:30:00", "cantidadCilindros": 249, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 39, "razonSocial": "Multigas Central S.A.C.", "codOsinergmin": "PE-GLP-0039"}, "inspectores": [{"codInspector": 62, "nombres": "Mario", "apellidos": "Ferreyra Sandoval", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 166, "serie": "CIL-2020-00166", "resultado": "Conforme", "pesoVerificado": 32.58}, {"codCilindro": 246, "serie": "CIL-2023-00246", "resultado": "Conforme", "pesoVerificado": 32.62}], "observaciones": [], "infracciones": []},
  {"_id": 49, "nroActa": "ACTA-2025-0049", "fechaInspeccion": ISODate("2025-12-08T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 191, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C.", "codOsinergmin": "PE-GLP-0008"}, "inspectores": [{"codInspector": 33, "nombres": "Lucía", "apellidos": "Valdivia Ruiz", "rol": "Líder de inspección"}, {"codInspector": 40, "nombres": "Luz", "apellidos": "Chunga Cáceres", "rol": "Inspector de apoyo"}, {"codInspector": 97, "nombres": "Roberto", "apellidos": "Cáceres Pinto", "rol": "Observador"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Sin registros de mantenimiento de equipos de llenado"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 101, "serie": "CIL-2021-00101", "resultado": "Rechazado", "pesoVerificado": 82.05}, {"codCilindro": 106, "serie": "CIL-2019-00106", "resultado": "Conforme", "pesoVerificado": 81.68}, {"codCilindro": 205, "serie": "CIL-2021-00205", "resultado": "Rechazado", "pesoVerificado": 24.72}], "observaciones": [{"codObservacion": 40, "codCilindro": 101, "serie": "CIL-2021-00101", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-12-08T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-18T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 23, "fechaInmovilizacion": ISODate("2025-12-08T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0023", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 38, "codUsuario": 8, "fechaSubsanacion": ISODate("2025-12-15T00:00:00Z"), "resultado": null}]}, {"codObservacion": 41, "codCilindro": 205, "serie": "CIL-2021-00205", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-12-08T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-18T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 24, "fechaInmovilizacion": ISODate("2025-12-08T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0024", "fechaLevantamiento": ISODate("2025-12-19T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 39, "codUsuario": 8, "fechaSubsanacion": ISODate("2025-12-19T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 28, "fechaInfraccion": ISODate("2025-12-08T00:00:00Z"), "tipo": {"codTipoInfraccion": 17, "nombre": "Falta de registro de mantenimiento", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": []}]},
  {"_id": 50, "nroActa": "ACTA-2025-0050", "fechaInspeccion": ISODate("2025-12-12T00:00:00Z"), "horaInspeccion": "08:15:00", "cantidadCilindros": 40, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 66, "razonSocial": "Multigas Lima Este S.A.C.", "codOsinergmin": "PE-GLP-0066"}, "inspectores": [{"codInspector": 46, "nombres": "Héctor", "apellidos": "Salazar Silva", "rol": "Líder de inspección"}, {"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Parcial", "observacion": "Ventilación deficiente en un sector del almacén"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Parcial", "observacion": "Falta capacitación a dos operarios"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Demora en el acceso a un área restringida"}], "cilindrosVerificados": [{"codCilindro": 120, "serie": "CIL-2023-00120", "resultado": "Observado", "pesoVerificado": 82.18}, {"codCilindro": 218, "serie": "CIL-2017-00218", "resultado": "Conforme", "pesoVerificado": 14.06}, {"codCilindro": 286, "serie": "CIL-2024-00286", "resultado": "Conforme", "pesoVerificado": 32.19}], "observaciones": [{"codObservacion": 42, "codCilindro": 120, "serie": "CIL-2023-00120", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2025-12-12T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 40, "codUsuario": 66, "fechaSubsanacion": ISODate("2026-01-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 51, "nroActa": "ACTA-2025-0051", "fechaInspeccion": ISODate("2025-12-12T00:00:00Z"), "horaInspeccion": "09:00:00", "cantidadCilindros": 211, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 82, "razonSocial": "Energía y Gas Primavera E.I.R.L.", "codOsinergmin": "PE-GLP-0082"}, "inspectores": [{"codInspector": 78, "nombres": "Miguel", "apellidos": "Herrera Prado", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Detectores de gas sin calibración"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 42, "serie": "CIL-2017-00042", "resultado": "Conforme", "pesoVerificado": 32.24}, {"codCilindro": 102, "serie": "CIL-2019-00102", "resultado": "Conforme", "pesoVerificado": 14.42}, {"codCilindro": 168, "serie": "CIL-2020-00168", "resultado": "Observado", "pesoVerificado": 24.74}], "observaciones": [{"codObservacion": 43, "codCilindro": 168, "serie": "CIL-2020-00168", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2025-12-12T00:00:00Z"), "plazoSubsanacion": ISODate("2025-12-27T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 41, "codUsuario": 82, "fechaSubsanacion": ISODate("2025-12-15T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 29, "fechaInfraccion": ISODate("2025-12-12T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 20, "monto": 16500.0, "nroResolucion": "RES-2026-0002", "fechaResolucion": ISODate("2026-01-18T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 52, "nroActa": "ACTA-2025-0052", "fechaInspeccion": ISODate("2025-12-19T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 162, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 19, "razonSocial": "Multigas Cumbre S.A.C.", "codOsinergmin": "PE-GLP-0019"}, "inspectores": [{"codInspector": 70, "nombres": "María", "apellidos": "Tapia Gómez", "rol": "Inspector de apoyo"}, {"codInspector": 87, "nombres": "Rocío", "apellidos": "Castañeda Medina", "rol": "Líder de inspección"}, {"codInspector": 91, "nombres": "Karen", "apellidos": "Soto Cáceres", "rol": "Observador"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Vía de evacuación sin señalización ni iluminación"}], "cilindrosVerificados": [{"codCilindro": 53, "serie": "CIL-2019-00053", "resultado": "Conforme", "pesoVerificado": 14.59}, {"codCilindro": 249, "serie": "CIL-2023-00249", "resultado": "Conforme", "pesoVerificado": 32.34}, {"codCilindro": 275, "serie": "CIL-2025-00275", "resultado": "Observado", "pesoVerificado": 24.57}, {"codCilindro": 289, "serie": "CIL-2022-00289", "resultado": "Observado", "pesoVerificado": 32.44}], "observaciones": [{"codObservacion": 44, "codCilindro": 289, "serie": "CIL-2022-00289", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2025-12-19T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-18T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 42, "codUsuario": 19, "fechaSubsanacion": ISODate("2026-01-17T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 45, "codCilindro": 275, "serie": "CIL-2025-00275", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2025-12-19T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-03T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 43, "codUsuario": 19, "fechaSubsanacion": ISODate("2026-01-10T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 30, "fechaInfraccion": ISODate("2025-12-19T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 21, "monto": 22000.0, "nroResolucion": "RES-2026-0010", "fechaResolucion": ISODate("2026-02-20T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 53, "nroActa": "ACTA-2025-0053", "fechaInspeccion": ISODate("2025-12-26T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 170, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0091"}, "inspectores": [{"codInspector": 100, "nombres": "Ana", "apellidos": "Yupanqui Yupanqui", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Bomba contra incendio fuera de servicio"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 280, "serie": "CIL-2022-00280", "resultado": "Observado", "pesoVerificado": 24.62}], "observaciones": [{"codObservacion": 46, "codCilindro": 280, "serie": "CIL-2022-00280", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2025-12-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 44, "codUsuario": 91, "fechaSubsanacion": ISODate("2026-01-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 31, "fechaInfraccion": ISODate("2025-12-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 11, "nombre": "Sistema contra incendio inoperativo", "multaUIT": 12.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}]},
  {"_id": 54, "nroActa": "ACTA-2025-0054", "fechaInspeccion": ISODate("2025-12-26T00:00:00Z"), "horaInspeccion": "14:45:00", "cantidadCilindros": 508, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 60, "razonSocial": "GLP Chillón S.R.L.", "codOsinergmin": "PE-GLP-0060"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Líder de inspección"}, {"codInspector": 73, "nombres": "Silvia", "apellidos": "Salcedo Ortiz", "rol": "Inspector técnico"}, {"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Observador"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores con carga vencida en zona de llenado"}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 240, "serie": "CIL-2021-00240", "resultado": "Conforme", "pesoVerificado": 24.72}, {"codCilindro": 269, "serie": "CIL-2021-00269", "resultado": "Conforme", "pesoVerificado": 14.59}], "observaciones": [], "infracciones": [{"codInfraccion": 32, "fechaInfraccion": ISODate("2025-12-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 2, "nombre": "Extintores vencidos", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": [{"codSancion": 22, "monto": 5500.0, "nroResolucion": "RES-2026-0007", "fechaResolucion": ISODate("2026-02-01T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 55, "nroActa": "ACTA-2025-0055", "fechaInspeccion": ISODate("2025-12-29T00:00:00Z"), "horaInspeccion": "08:00:00", "cantidadCilindros": 56, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 47, "razonSocial": "Corporación San Cristóbal S.A.C.", "codOsinergmin": "PE-GLP-0047"}, "inspectores": [{"codInspector": 31, "nombres": "Javier", "apellidos": "Soto Ferreyra", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 94, "serie": "CIL-2021-00094", "resultado": "Observado", "pesoVerificado": 14.08}, {"codCilindro": 194, "serie": "CIL-2011-00194", "resultado": "Conforme", "pesoVerificado": 24.53}, {"codCilindro": 241, "serie": "CIL-2014-00241", "resultado": "Rechazado", "pesoVerificado": 13.87}], "observaciones": [{"codObservacion": 47, "codCilindro": 241, "serie": "CIL-2014-00241", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2025-12-29T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-08T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 25, "fechaInmovilizacion": ISODate("2025-12-29T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2025-0025", "fechaLevantamiento": ISODate("2026-01-04T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 45, "codUsuario": 47, "fechaSubsanacion": ISODate("2026-01-01T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 48, "codCilindro": 94, "serie": "CIL-2021-00094", "falla": {"codFalla": 15, "nombreFalla": "Cilindro ajeno a la marca autorizada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro ajeno y devolverlo a su titular"]}, "fechaObservacion": ISODate("2025-12-29T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-13T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 46, "codUsuario": 47, "fechaSubsanacion": ISODate("2026-01-09T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 33, "fechaInfraccion": ISODate("2025-12-29T00:00:00Z"), "tipo": {"codTipoInfraccion": 7, "nombre": "Llenado de cilindros ajenos", "multaUIT": 10.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}]},
  {"_id": 56, "nroActa": "ACTA-2026-0001", "fechaInspeccion": ISODate("2026-01-01T00:00:00Z"), "horaInspeccion": "15:00:00", "cantidadCilindros": 240, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 78, "razonSocial": "Petrogas Santa Anita S.A.C.", "codOsinergmin": "PE-GLP-0078"}, "inspectores": [{"codInspector": 36, "nombres": "Jorge", "apellidos": "Reyes Castañeda", "rol": "Inspector técnico"}, {"codInspector": 99, "nombres": "Patricia", "apellidos": "Bravo Castañeda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Reporte entregado con retraso"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 31, "serie": "CIL-2021-00031", "resultado": "Observado", "pesoVerificado": 32.37}, {"codCilindro": 135, "serie": "CIL-2021-00135", "resultado": "Observado", "pesoVerificado": 24.64}, {"codCilindro": 198, "serie": "CIL-2019-00198", "resultado": "Rechazado", "pesoVerificado": 24.95}], "observaciones": [{"codObservacion": 49, "codCilindro": 31, "serie": "CIL-2021-00031", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-01-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-31T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 47, "codUsuario": 78, "fechaSubsanacion": ISODate("2026-01-09T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 50, "codCilindro": 135, "serie": "CIL-2021-00135", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-01-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-16T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 48, "codUsuario": 78, "fechaSubsanacion": ISODate("2026-01-03T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 51, "codCilindro": 198, "serie": "CIL-2019-00198", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-01-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-11T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 26, "fechaInmovilizacion": ISODate("2026-01-01T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0001", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 49, "codUsuario": 78, "fechaSubsanacion": ISODate("2026-01-19T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": []},
  {"_id": 57, "nroActa": "ACTA-2026-0002", "fechaInspeccion": ISODate("2026-01-02T00:00:00Z"), "horaInspeccion": "14:15:00", "cantidadCilindros": 197, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C.", "codOsinergmin": "PE-GLP-0048"}, "inspectores": [{"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Líder de inspección"}, {"codInspector": 34, "nombres": "Óscar", "apellidos": "Huamán Carrasco", "rol": "Inspector técnico"}, {"codInspector": 95, "nombres": "Roberto", "apellidos": "Ramírez Salazar", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Reporte entregado con retraso"}], "cilindrosVerificados": [{"codCilindro": 52, "serie": "CIL-2022-00052", "resultado": "Observado", "pesoVerificado": 82.23}, {"codCilindro": 133, "serie": "CIL-2024-00133", "resultado": "Conforme", "pesoVerificado": 32.61}, {"codCilindro": 186, "serie": "CIL-2018-00186", "resultado": "Conforme", "pesoVerificado": 24.88}], "observaciones": [{"codObservacion": 52, "codCilindro": 52, "serie": "CIL-2022-00052", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-01-02T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-01T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 50, "codUsuario": 48, "fechaSubsanacion": ISODate("2026-01-25T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 58, "nroActa": "ACTA-2026-0003", "fechaInspeccion": ISODate("2026-01-02T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 59, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 95, "razonSocial": "Gas Tahuantinsuyo E.I.R.L.", "codOsinergmin": "PE-GLP-0095"}, "inspectores": [{"codInspector": 42, "nombres": "Luz", "apellidos": "Mejía Rojas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 46, "serie": "CIL-2015-00046", "resultado": "Conforme", "pesoVerificado": 24.94}, {"codCilindro": 55, "serie": "CIL-2017-00055", "resultado": "Observado", "pesoVerificado": 81.93}], "observaciones": [{"codObservacion": 53, "codCilindro": 55, "serie": "CIL-2017-00055", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-01-02T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-17T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 27, "fechaInmovilizacion": ISODate("2026-01-02T00:00:00Z"), "motivo": "Collarín dañado", "nroPrecinto": "PRE-2026-0002", "fechaLevantamiento": ISODate("2026-01-19T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 51, "codUsuario": 95, "fechaSubsanacion": ISODate("2026-01-17T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 59, "nroActa": "ACTA-2026-0004", "fechaInspeccion": ISODate("2026-01-06T00:00:00Z"), "horaInspeccion": "08:30:00", "cantidadCilindros": 62, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 50, "razonSocial": "Corporación Cordillera S.R.L.", "codOsinergmin": "PE-GLP-0050"}, "inspectores": [{"codInspector": 30, "nombres": "Hugo", "apellidos": "Rojas Campos", "rol": "Observador"}, {"codInspector": 32, "nombres": "Álvaro", "apellidos": "Salcedo Ayala", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Ventilación insuficiente en zona de almacenamiento"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 60, "serie": "CIL-2022-00060", "resultado": "Conforme", "pesoVerificado": 81.94}, {"codCilindro": 175, "serie": "CIL-2024-00175", "resultado": "Observado", "pesoVerificado": 32.27}, {"codCilindro": 291, "serie": "CIL-2021-00291", "resultado": "Conforme", "pesoVerificado": 25.0}], "observaciones": [{"codObservacion": 54, "codCilindro": 175, "serie": "CIL-2024-00175", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-01-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-05T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": [{"codInfraccion": 34, "fechaInfraccion": ISODate("2026-01-06T00:00:00Z"), "tipo": {"codTipoInfraccion": 12, "nombre": "Ventilación inadecuada del almacén", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 60, "nroActa": "ACTA-2026-0005", "fechaInspeccion": ISODate("2026-01-06T00:00:00Z"), "horaInspeccion": "15:15:00", "cantidadCilindros": 61, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 7, "nombre": "Post-sanción"}, "planta": {"codPlan": 53, "razonSocial": "Gas Sur S.A.", "codOsinergmin": "PE-GLP-0053"}, "inspectores": [{"codInspector": 32, "nombres": "Álvaro", "apellidos": "Salcedo Ayala", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 4, "serie": "CIL-2015-00004", "resultado": "Observado", "pesoVerificado": 24.44}, {"codCilindro": 276, "serie": "CIL-2021-00276", "resultado": "Rechazado", "pesoVerificado": 25.04}], "observaciones": [{"codObservacion": 55, "codCilindro": 276, "serie": "CIL-2021-00276", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-01-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-13T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 28, "fechaInmovilizacion": ISODate("2026-01-06T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0003", "fechaLevantamiento": ISODate("2026-01-14T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 52, "codUsuario": 53, "fechaSubsanacion": ISODate("2026-01-11T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 56, "codCilindro": 4, "serie": "CIL-2015-00004", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-01-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-21T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 29, "fechaInmovilizacion": ISODate("2026-01-06T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0004", "fechaLevantamiento": ISODate("2026-01-22T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 53, "codUsuario": 53, "fechaSubsanacion": ISODate("2026-01-21T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 35, "fechaInfraccion": ISODate("2026-01-06T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 23, "monto": 16500.0, "nroResolucion": "RES-2026-0011", "fechaResolucion": ISODate("2026-02-26T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 61, "nroActa": "ACTA-2026-0006", "fechaInspeccion": ISODate("2026-01-15T00:00:00Z"), "horaInspeccion": "10:30:00", "cantidadCilindros": 266, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 45, "razonSocial": "Inversiones Los Andes S.A.C.", "codOsinergmin": "PE-GLP-0045"}, "inspectores": [{"codInspector": 49, "nombres": "Mario", "apellidos": "Espinoza Castillo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 90, "serie": "CIL-2023-00090", "resultado": "Observado", "pesoVerificado": 13.72}, {"codCilindro": 222, "serie": "CIL-2022-00222", "resultado": "Rechazado", "pesoVerificado": 32.15}, {"codCilindro": 235, "serie": "CIL-2024-00235", "resultado": "Conforme", "pesoVerificado": 82.09}], "observaciones": [{"codObservacion": 57, "codCilindro": 222, "serie": "CIL-2022-00222", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-01-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-22T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 30, "fechaInmovilizacion": ISODate("2026-01-15T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0005", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 54, "codUsuario": 45, "fechaSubsanacion": ISODate("2026-01-24T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 58, "codCilindro": 90, "serie": "CIL-2023-00090", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-01-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-14T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 55, "codUsuario": 45, "fechaSubsanacion": ISODate("2026-02-17T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 36, "fechaInfraccion": ISODate("2026-01-15T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 24, "monto": 19250.0, "nroResolucion": "RES-2026-0009", "fechaResolucion": ISODate("2026-02-18T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 62, "nroActa": "ACTA-2026-0007", "fechaInspeccion": ISODate("2026-01-16T00:00:00Z"), "horaInspeccion": "09:00:00", "cantidadCilindros": 106, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 17, "razonSocial": "Multigas Progreso S.R.L.", "codOsinergmin": "PE-GLP-0017"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 5, "serie": "CIL-2014-00005", "resultado": "Conforme", "pesoVerificado": 14.22}, {"codCilindro": 54, "serie": "CIL-2023-00054", "resultado": "Conforme", "pesoVerificado": 25.06}], "observaciones": [], "infracciones": []},
  {"_id": 63, "nroActa": "ACTA-2026-0008", "fechaInspeccion": ISODate("2026-01-16T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 202, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A.", "codOsinergmin": "PE-GLP-0029"}, "inspectores": [{"codInspector": 35, "nombres": "Claudia", "apellidos": "Díaz Fernández", "rol": "Líder de inspección"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Observador"}, {"codInspector": 91, "nombres": "Karen", "apellidos": "Soto Cáceres", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 73, "serie": "CIL-2023-00073", "resultado": "Rechazado", "pesoVerificado": 82.32}, {"codCilindro": 261, "serie": "CIL-2015-00261", "resultado": "Conforme", "pesoVerificado": 32.36}, {"codCilindro": 295, "serie": "CIL-2021-00295", "resultado": "Conforme", "pesoVerificado": 14.11}], "observaciones": [{"codObservacion": 59, "codCilindro": 73, "serie": "CIL-2023-00073", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-01-16T00:00:00Z"), "plazoSubsanacion": ISODate("2026-01-23T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 31, "fechaInmovilizacion": ISODate("2026-01-16T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0006", "fechaLevantamiento": ISODate("2026-01-25T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 56, "codUsuario": 29, "fechaSubsanacion": ISODate("2026-01-24T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 64, "nroActa": "ACTA-2026-0009", "fechaInspeccion": ISODate("2026-01-19T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 129, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 74, "razonSocial": "Inversiones Primavera S.A.C.", "codOsinergmin": "PE-GLP-0074"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Observador"}, {"codInspector": 41, "nombres": "Verónica", "apellidos": "Chávez Cabrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Salida de emergencia bloqueada con cilindros"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 142, "serie": "CIL-2015-00142", "resultado": "Conforme", "pesoVerificado": 24.59}, {"codCilindro": 202, "serie": "CIL-2024-00202", "resultado": "Conforme", "pesoVerificado": 25.13}], "observaciones": [], "infracciones": []},
  {"_id": 65, "nroActa": "ACTA-2026-0010", "fechaInspeccion": ISODate("2026-01-20T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 222, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L.", "codOsinergmin": "PE-GLP-0003"}, "inspectores": [{"codInspector": 52, "nombres": "Óscar", "apellidos": "Cabrera Pinedo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 67, "serie": "CIL-2021-00067", "resultado": "Conforme", "pesoVerificado": 24.76}, {"codCilindro": 96, "serie": "CIL-2025-00096", "resultado": "Conforme", "pesoVerificado": 24.59}, {"codCilindro": 225, "serie": "CIL-2023-00225", "resultado": "Observado", "pesoVerificado": 24.91}], "observaciones": [{"codObservacion": 60, "codCilindro": 225, "serie": "CIL-2023-00225", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-01-20T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 32, "fechaInmovilizacion": ISODate("2026-01-20T00:00:00Z"), "motivo": "Collarín dañado", "nroPrecinto": "PRE-2026-0007", "fechaLevantamiento": ISODate("2026-02-02T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 57, "codUsuario": 3, "fechaSubsanacion": ISODate("2026-01-31T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 66, "nroActa": "ACTA-2026-0011", "fechaInspeccion": ISODate("2026-01-28T00:00:00Z"), "horaInspeccion": "13:30:00", "cantidadCilindros": 142, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 93, "razonSocial": "GLP Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0093"}, "inspectores": [{"codInspector": 100, "nombres": "Ana", "apellidos": "Yupanqui Yupanqui", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Plan vigente pero sin actualización de contactos"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Parcial", "observacion": "EPP incompleto en un operario"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 26, "serie": "CIL-2016-00026", "resultado": "Conforme", "pesoVerificado": 14.41}], "observaciones": [], "infracciones": []},
  {"_id": 67, "nroActa": "ACTA-2026-0012", "fechaInspeccion": ISODate("2026-01-29T00:00:00Z"), "horaInspeccion": "14:45:00", "cantidadCilindros": 148, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 4, "razonSocial": "Inversiones Primavera E.I.R.L.", "codOsinergmin": "PE-GLP-0004"}, "inspectores": [{"codInspector": 38, "nombres": "Pedro", "apellidos": "Gómez Campos", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 110, "serie": "CIL-2016-00110", "resultado": "Observado", "pesoVerificado": 24.85}, {"codCilindro": 282, "serie": "CIL-2023-00282", "resultado": "Conforme", "pesoVerificado": 24.61}], "observaciones": [{"codObservacion": 61, "codCilindro": 110, "serie": "CIL-2016-00110", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-01-29T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-28T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": []},
  {"_id": 68, "nroActa": "ACTA-2026-0013", "fechaInspeccion": ISODate("2026-02-03T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 160, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0033"}, "inspectores": [{"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Inspector técnico"}, {"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Equipos eléctricos sin protección a prueba de explosión"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Plan vigente pero sin actualización de contactos"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Vía de evacuación sin señalización ni iluminación"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 178, "serie": "CIL-2014-00178", "resultado": "Rechazado", "pesoVerificado": 14.09}, {"codCilindro": 233, "serie": "CIL-2021-00233", "resultado": "Conforme", "pesoVerificado": 81.78}], "observaciones": [{"codObservacion": 62, "codCilindro": 178, "serie": "CIL-2014-00178", "falla": {"codFalla": 19, "nombreFalla": "Cuello deformado", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Evaluar la deformación del cuello y dar de baja si no es reparable"]}, "fechaObservacion": ISODate("2026-02-03T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-13T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 33, "fechaInmovilizacion": ISODate("2026-02-03T00:00:00Z"), "motivo": "Cuello deformado", "nroPrecinto": "PRE-2026-0008", "fechaLevantamiento": ISODate("2026-02-19T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 58, "codUsuario": 33, "fechaSubsanacion": ISODate("2026-02-16T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 69, "nroActa": "ACTA-2026-0014", "fechaInspeccion": ISODate("2026-02-04T00:00:00Z"), "horaInspeccion": "13:45:00", "cantidadCilindros": 55, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 84, "razonSocial": "Corporación Progreso S.A.", "codOsinergmin": "PE-GLP-0084"}, "inspectores": [{"codInspector": 43, "nombres": "Gladys", "apellidos": "Ramírez Yupanqui", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un extintor sin señalización visible"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 97, "serie": "CIL-2023-00097", "resultado": "Observado", "pesoVerificado": 82.15}, {"codCilindro": 271, "serie": "CIL-2022-00271", "resultado": "Observado", "pesoVerificado": 14.4}], "observaciones": [{"codObservacion": 63, "codCilindro": 271, "serie": "CIL-2022-00271", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-02-04T00:00:00Z"), "plazoSubsanacion": ISODate("2026-03-06T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 59, "codUsuario": 84, "fechaSubsanacion": ISODate("2026-03-07T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 64, "codCilindro": 97, "serie": "CIL-2023-00097", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-02-04T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 60, "codUsuario": 84, "fechaSubsanacion": ISODate("2026-02-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 70, "nroActa": "ACTA-2026-0015", "fechaInspeccion": ISODate("2026-02-06T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 148, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 64, "razonSocial": "Distribuidora Norte S.R.L.", "codOsinergmin": "PE-GLP-0064"}, "inspectores": [{"codInspector": 26, "nombres": "Sandra", "apellidos": "Herrera Vera", "rol": "Inspector de apoyo"}, {"codInspector": 27, "nombres": "Andrés", "apellidos": "Palomino Condori", "rol": "Observador"}, {"codInspector": 38, "nombres": "Pedro", "apellidos": "Gómez Campos", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 125, "serie": "CIL-2015-00125", "resultado": "Conforme", "pesoVerificado": 14.18}, {"codCilindro": 224, "serie": "CIL-2018-00224", "resultado": "Observado", "pesoVerificado": null}, {"codCilindro": 277, "serie": "CIL-2024-00277", "resultado": "Conforme", "pesoVerificado": 32.5}], "observaciones": [{"codObservacion": 65, "codCilindro": 224, "serie": "CIL-2018-00224", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-02-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-21T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 61, "codUsuario": 64, "fechaSubsanacion": ISODate("2026-02-12T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 71, "nroActa": "ACTA-2026-0016", "fechaInspeccion": ISODate("2026-02-06T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 622, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 44, "razonSocial": "Corporación Santa Rosa S.A.C.", "codOsinergmin": "PE-GLP-0044"}, "inspectores": [{"codInspector": 22, "nombres": "Carlos", "apellidos": "Zapata Benavides", "rol": "Inspector de apoyo"}, {"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 30, "serie": "CIL-2025-00030", "resultado": "Conforme", "pesoVerificado": 25.23}, {"codCilindro": 78, "serie": "CIL-2023-00078", "resultado": "Rechazado", "pesoVerificado": 14.4}], "observaciones": [{"codObservacion": 66, "codCilindro": 78, "serie": "CIL-2023-00078", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-02-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-02-13T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 34, "fechaInmovilizacion": ISODate("2026-02-06T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0009", "fechaLevantamiento": ISODate("2026-02-13T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 62, "codUsuario": 44, "fechaSubsanacion": ISODate("2026-02-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 72, "nroActa": "ACTA-2026-0017", "fechaInspeccion": ISODate("2026-02-20T00:00:00Z"), "horaInspeccion": "16:45:00", "cantidadCilindros": 149, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L.", "codOsinergmin": "PE-GLP-0051"}, "inspectores": [{"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Observador"}, {"codInspector": 37, "nombres": "Gladys", "apellidos": "Tapia Cáceres", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 29, "serie": "CIL-2015-00029", "resultado": "Conforme", "pesoVerificado": 24.9}, {"codCilindro": 95, "serie": "CIL-2018-00095", "resultado": "Conforme", "pesoVerificado": 81.67}], "observaciones": [], "infracciones": []},
  {"_id": 73, "nroActa": "ACTA-2026-0018", "fechaInspeccion": ISODate("2026-02-23T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 299, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 48, "razonSocial": "Gasocentro Andino S.A.C.", "codOsinergmin": "PE-GLP-0048"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Zona de almacén con desorden y obstáculos"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Salida de emergencia bloqueada con cilindros"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 52, "serie": "CIL-2022-00052", "resultado": "Conforme", "pesoVerificado": 82.17}, {"codCilindro": 133, "serie": "CIL-2024-00133", "resultado": "Observado", "pesoVerificado": 32.51}, {"codCilindro": 150, "serie": "CIL-2022-00150", "resultado": "Conforme", "pesoVerificado": 24.71}, {"codCilindro": 186, "serie": "CIL-2018-00186", "resultado": "Conforme", "pesoVerificado": 24.88}], "observaciones": [{"codObservacion": 67, "codCilindro": 133, "serie": "CIL-2024-00133", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-02-23T00:00:00Z"), "plazoSubsanacion": ISODate("2026-03-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 63, "codUsuario": 48, "fechaSubsanacion": ISODate("2026-02-27T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 37, "fechaInfraccion": ISODate("2026-02-23T00:00:00Z"), "tipo": {"codTipoInfraccion": 16, "nombre": "Orden y limpieza deficiente", "multaUIT": 0.5, "gravedad": {"codNivelGravedad": 1, "nombre": "Leve"}}, "sanciones": [{"codSancion": 25, "monto": 2750.0, "nroResolucion": "RES-2026-0013", "fechaResolucion": ISODate("2026-04-12T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 38, "fechaInfraccion": ISODate("2026-02-23T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 26, "monto": 22000.0, "nroResolucion": "RES-2026-0012", "fechaResolucion": ISODate("2026-03-31T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 74, "nroActa": "ACTA-2026-0019", "fechaInspeccion": ISODate("2026-03-06T00:00:00Z"), "horaInspeccion": "12:15:00", "cantidadCilindros": 58, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 36, "razonSocial": "Gasocentro Ica S.A.", "codOsinergmin": "PE-GLP-0036"}, "inspectores": [{"codInspector": 22, "nombres": "Carlos", "apellidos": "Zapata Benavides", "rol": "Líder de inspección"}, {"codInspector": 71, "nombres": "Rosa", "apellidos": "Linares Rivas", "rol": "Inspector técnico"}, {"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Parcial", "observacion": "Estiba en altura mayor a la permitida en un sector"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Obstáculo parcial en una vía de evacuación"}], "cilindrosVerificados": [{"codCilindro": 17, "serie": "CIL-2023-00017", "resultado": "Conforme", "pesoVerificado": 82.14}, {"codCilindro": 298, "serie": "CIL-2024-00298", "resultado": "Observado", "pesoVerificado": 81.65}], "observaciones": [{"codObservacion": 68, "codCilindro": 298, "serie": "CIL-2024-00298", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-03-06T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-05T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 64, "codUsuario": 36, "fechaSubsanacion": ISODate("2026-03-22T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 75, "nroActa": "ACTA-2026-0020", "fechaInspeccion": ISODate("2026-03-09T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 662, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 44, "razonSocial": "Corporación Santa Rosa S.A.C.", "codOsinergmin": "PE-GLP-0044"}, "inspectores": [{"codInspector": 45, "nombres": "Claudia", "apellidos": "Ferreyra Villanueva", "rol": "Observador"}, {"codInspector": 60, "nombres": "Miguel", "apellidos": "Rueda Castillo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Parcial", "observacion": "EPP incompleto en un operario"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 30, "serie": "CIL-2025-00030", "resultado": "Observado", "pesoVerificado": 23.65}, {"codCilindro": 78, "serie": "CIL-2023-00078", "resultado": "Rechazado", "pesoVerificado": 14.5}], "observaciones": [{"codObservacion": 69, "codCilindro": 78, "serie": "CIL-2023-00078", "falla": {"codFalla": 20, "nombreFalla": "Base corroída", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Reemplazar el cilindro por corrosión en la base"]}, "fechaObservacion": ISODate("2026-03-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-03-19T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 35, "fechaInmovilizacion": ISODate("2026-03-09T00:00:00Z"), "motivo": "Base corroída", "nroPrecinto": "PRE-2026-0010", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 65, "codUsuario": 44, "fechaSubsanacion": ISODate("2026-03-23T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 70, "codCilindro": 30, "serie": "CIL-2025-00030", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-03-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-08T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 66, "codUsuario": 44, "fechaSubsanacion": ISODate("2026-03-15T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 76, "nroActa": "ACTA-2026-0021", "fechaInspeccion": ISODate("2026-03-11T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 512, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0089"}, "inspectores": [{"codInspector": 67, "nombres": "Rosa", "apellidos": "Montes Espinoza", "rol": "Líder de inspección"}, {"codInspector": 85, "nombres": "Sandra", "apellidos": "Paz Fernández", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Vía de evacuación sin señalización ni iluminación"}], "cilindrosVerificados": [{"codCilindro": 116, "serie": "CIL-2022-00116", "resultado": "Rechazado", "pesoVerificado": 24.56}, {"codCilindro": 174, "serie": "CIL-2023-00174", "resultado": "Conforme", "pesoVerificado": 14.33}, {"codCilindro": 209, "serie": "CIL-2018-00209", "resultado": "Conforme", "pesoVerificado": 24.91}], "observaciones": [{"codObservacion": 71, "codCilindro": 116, "serie": "CIL-2022-00116", "falla": {"codFalla": 19, "nombreFalla": "Cuello deformado", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Evaluar la deformación del cuello y dar de baja si no es reparable"]}, "fechaObservacion": ISODate("2026-03-11T00:00:00Z"), "plazoSubsanacion": ISODate("2026-03-21T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 36, "fechaInmovilizacion": ISODate("2026-03-11T00:00:00Z"), "motivo": "Cuello deformado", "nroPrecinto": "PRE-2026-0011", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 67, "codUsuario": 89, "fechaSubsanacion": ISODate("2026-03-24T00:00:00Z"), "resultado": null}]}], "infracciones": [{"codInfraccion": 39, "fechaInfraccion": ISODate("2026-03-11T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 27, "monto": 22000.0, "nroResolucion": "RES-2026-0018", "fechaResolucion": ISODate("2026-05-20T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 77, "nroActa": "ACTA-2026-0022", "fechaInspeccion": ISODate("2026-03-16T00:00:00Z"), "horaInspeccion": "15:15:00", "cantidadCilindros": 290, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0091"}, "inspectores": [{"codInspector": 58, "nombres": "Mario", "apellidos": "Rojas Cabrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Cilindros llenos y vacíos mezclados en la misma área"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 280, "serie": "CIL-2022-00280", "resultado": "Conforme", "pesoVerificado": 24.6}], "observaciones": [], "infracciones": [{"codInfraccion": 40, "fechaInfraccion": ISODate("2026-03-16T00:00:00Z"), "tipo": {"codTipoInfraccion": 14, "nombre": "Almacenamiento inadecuado de cilindros", "multaUIT": 2.0, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 28, "monto": 11000.0, "nroResolucion": "RES-2026-0016", "fechaResolucion": ISODate("2026-05-08T00:00:00Z"), "estado": "En fraccionamiento"}]}]},
  {"_id": 78, "nroActa": "ACTA-2026-0023", "fechaInspeccion": ISODate("2026-03-20T00:00:00Z"), "horaInspeccion": "13:45:00", "cantidadCilindros": 302, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 45, "razonSocial": "Inversiones Los Andes S.A.C.", "codOsinergmin": "PE-GLP-0045"}, "inspectores": [{"codInspector": 65, "nombres": "Mario", "apellidos": "Bravo Paz", "rol": "Líder de inspección"}, {"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores sin tarjeta de inspección mensual ni precinto"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "No cumple", "observacion": "No se presentó el reporte mensual requerido"}], "cilindrosVerificados": [{"codCilindro": 90, "serie": "CIL-2023-00090", "resultado": "Rechazado", "pesoVerificado": 14.04}, {"codCilindro": 222, "serie": "CIL-2022-00222", "resultado": "Observado", "pesoVerificado": 32.1}, {"codCilindro": 235, "serie": "CIL-2024-00235", "resultado": "Observado", "pesoVerificado": 82.22}], "observaciones": [{"codObservacion": 72, "codCilindro": 90, "serie": "CIL-2023-00090", "falla": {"codFalla": 19, "nombreFalla": "Cuello deformado", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Evaluar la deformación del cuello y dar de baja si no es reparable"]}, "fechaObservacion": ISODate("2026-03-20T00:00:00Z"), "plazoSubsanacion": ISODate("2026-03-30T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 37, "fechaInmovilizacion": ISODate("2026-03-20T00:00:00Z"), "motivo": "Cuello deformado", "nroPrecinto": "PRE-2026-0012", "fechaLevantamiento": ISODate("2026-03-29T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 68, "codUsuario": 45, "fechaSubsanacion": ISODate("2026-03-29T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 73, "codCilindro": 222, "serie": "CIL-2022-00222", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-03-20T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 69, "codUsuario": 45, "fechaSubsanacion": ISODate("2026-04-21T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 74, "codCilindro": 235, "serie": "CIL-2024-00235", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-03-20T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 70, "codUsuario": 45, "fechaSubsanacion": ISODate("2026-04-07T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 41, "fechaInfraccion": ISODate("2026-03-20T00:00:00Z"), "tipo": {"codTipoInfraccion": 2, "nombre": "Extintores vencidos", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": [{"codSancion": 29, "monto": 5500.0, "nroResolucion": "RES-2026-0015", "fechaResolucion": ISODate("2026-05-04T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 42, "fechaInfraccion": ISODate("2026-03-20T00:00:00Z"), "tipo": {"codTipoInfraccion": 21, "nombre": "No presentar información requerida", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": []}, {"codInfraccion": 43, "fechaInfraccion": ISODate("2026-03-20T00:00:00Z"), "tipo": {"codTipoInfraccion": 8, "nombre": "Violación de precintos", "multaUIT": 15.0, "gravedad": {"codNivelGravedad": 8, "nombre": "Severa"}}, "sanciones": [{"codSancion": 30, "monto": 82500.0, "nroResolucion": "RES-2026-0014", "fechaResolucion": ISODate("2026-04-21T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 79, "nroActa": "ACTA-2026-0024", "fechaInspeccion": ISODate("2026-03-25T00:00:00Z"), "horaInspeccion": "10:30:00", "cantidadCilindros": 309, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 46, "razonSocial": "Inversiones Villa Hermosa S.A.C.", "codOsinergmin": "PE-GLP-0046"}, "inspectores": [{"codInspector": 54, "nombres": "Mónica", "apellidos": "Palomino Ponce", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Demora en el acceso a un área restringida"}], "cilindrosVerificados": [{"codCilindro": 49, "serie": "CIL-2021-00049", "resultado": "Conforme", "pesoVerificado": 32.41}, {"codCilindro": 65, "serie": "CIL-2021-00065", "resultado": "Conforme", "pesoVerificado": 24.56}], "observaciones": [], "infracciones": []},
  {"_id": 80, "nroActa": "ACTA-2026-0025", "fechaInspeccion": ISODate("2026-04-01T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 23, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 10, "razonSocial": "Energía y Gas Inca E.I.R.L.", "codOsinergmin": "PE-GLP-0010"}, "inspectores": [{"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Inspector de apoyo"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 37, "serie": "CIL-2022-00037", "resultado": "Conforme", "pesoVerificado": 24.67}, {"codCilindro": 206, "serie": "CIL-2018-00206", "resultado": "Observado", "pesoVerificado": 23.67}], "observaciones": [{"codObservacion": 75, "codCilindro": 206, "serie": "CIL-2018-00206", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-04-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-01T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 71, "codUsuario": 10, "fechaSubsanacion": ISODate("2026-04-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 81, "nroActa": "ACTA-2026-0026", "fechaInspeccion": ISODate("2026-04-03T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 189, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L.", "codOsinergmin": "PE-GLP-0051"}, "inspectores": [{"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia vencido"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 29, "serie": "CIL-2015-00029", "resultado": "Observado", "pesoVerificado": 25.03}, {"codCilindro": 95, "serie": "CIL-2018-00095", "resultado": "Observado", "pesoVerificado": 80.88}, {"codCilindro": 117, "serie": "CIL-2025-00117", "resultado": "Observado", "pesoVerificado": 30.76}, {"codCilindro": 146, "serie": "CIL-2022-00146", "resultado": "Rechazado", "pesoVerificado": 32.74}, {"codCilindro": 149, "serie": "CIL-2022-00149", "resultado": "Conforme", "pesoVerificado": 82.08}], "observaciones": [{"codObservacion": 76, "codCilindro": 29, "serie": "CIL-2015-00029", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-03T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-18T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 72, "codUsuario": 51, "fechaSubsanacion": ISODate("2026-04-19T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 77, "codCilindro": 146, "serie": "CIL-2022-00146", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-03T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 38, "fechaInmovilizacion": ISODate("2026-04-03T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0013", "fechaLevantamiento": ISODate("2026-04-12T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 73, "codUsuario": 51, "fechaSubsanacion": ISODate("2026-04-10T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 78, "codCilindro": 117, "serie": "CIL-2025-00117", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-04-03T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-03T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 74, "codUsuario": 51, "fechaSubsanacion": ISODate("2026-05-08T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 79, "codCilindro": 95, "serie": "CIL-2018-00095", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-04-03T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-03T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 75, "codUsuario": 51, "fechaSubsanacion": ISODate("2026-04-08T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 44, "fechaInfraccion": ISODate("2026-04-03T00:00:00Z"), "tipo": {"codTipoInfraccion": 9, "nombre": "Operar sin plan de contingencia", "multaUIT": 20.0, "gravedad": {"codNivelGravedad": 9, "nombre": "Crítica"}}, "sanciones": []}, {"codInfraccion": 45, "fechaInfraccion": ISODate("2026-04-03T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 31, "monto": 19250.0, "nroResolucion": "RES-2026-0022", "fechaResolucion": ISODate("2026-06-05T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 82, "nroActa": "ACTA-2026-0027", "fechaInspeccion": ISODate("2026-04-08T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 56, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 75, "razonSocial": "GLP Rímac S.A.C.", "codOsinergmin": "PE-GLP-0075"}, "inspectores": [{"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 24, "serie": "CIL-2023-00024", "resultado": "Observado", "pesoVerificado": 82.38}, {"codCilindro": 243, "serie": "CIL-2017-00243", "resultado": "Conforme", "pesoVerificado": 24.73}], "observaciones": [{"codObservacion": 80, "codCilindro": 24, "serie": "CIL-2023-00024", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-08T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-23T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 39, "fechaInmovilizacion": ISODate("2026-04-08T00:00:00Z"), "motivo": "Rosca dañada", "nroPrecinto": "PRE-2026-0014", "fechaLevantamiento": ISODate("2026-04-12T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 76, "codUsuario": 75, "fechaSubsanacion": ISODate("2026-04-09T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 83, "nroActa": "ACTA-2026-0028", "fechaInspeccion": ISODate("2026-04-09T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 310, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 83, "razonSocial": "Energía y Gas Huallaga S.A.C.", "codOsinergmin": "PE-GLP-0083"}, "inspectores": [{"codInspector": 40, "nombres": "Luz", "apellidos": "Chunga Cáceres", "rol": "Líder de inspección"}, {"codInspector": 41, "nombres": "Verónica", "apellidos": "Chávez Cabrera", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Bomba contra incendio fuera de servicio"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Pararrayos sin certificación"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 77, "serie": "CIL-2014-00077", "resultado": "Rechazado", "pesoVerificado": 14.02}, {"codCilindro": 253, "serie": "CIL-2012-00253", "resultado": "Observado", "pesoVerificado": 32.28}], "observaciones": [{"codObservacion": 81, "codCilindro": 253, "serie": "CIL-2012-00253", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-04-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-24T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 77, "codUsuario": 83, "fechaSubsanacion": ISODate("2026-04-23T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 82, "codCilindro": 77, "serie": "CIL-2014-00077", "falla": {"codFalla": 19, "nombreFalla": "Cuello deformado", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Evaluar la deformación del cuello y dar de baja si no es reparable"]}, "fechaObservacion": ISODate("2026-04-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-19T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 40, "fechaInmovilizacion": ISODate("2026-04-09T00:00:00Z"), "motivo": "Cuello deformado", "nroPrecinto": "PRE-2026-0015", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 78, "codUsuario": 83, "fechaSubsanacion": ISODate("2026-05-04T00:00:00Z"), "resultado": null}]}], "infracciones": [{"codInfraccion": 46, "fechaInfraccion": ISODate("2026-04-09T00:00:00Z"), "tipo": {"codTipoInfraccion": 11, "nombre": "Sistema contra incendio inoperativo", "multaUIT": 12.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 32, "monto": 66000.0, "nroResolucion": "RES-2026-0026", "fechaResolucion": ISODate("2026-06-23T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 47, "fechaInfraccion": ISODate("2026-04-09T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 33, "monto": 16500.0, "nroResolucion": "RES-2026-0028", "fechaResolucion": ISODate("2026-07-01T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 84, "nroActa": "ACTA-2026-0029", "fechaInspeccion": ISODate("2026-04-10T00:00:00Z"), "horaInspeccion": "13:00:00", "cantidadCilindros": 148, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 49, "razonSocial": "Petrogas del Sol S.A.", "codOsinergmin": "PE-GLP-0049"}, "inspectores": [{"codInspector": 45, "nombres": "Claudia", "apellidos": "Ferreyra Villanueva", "rol": "Inspector técnico"}, {"codInspector": 78, "nombres": "Miguel", "apellidos": "Herrera Prado", "rol": "Inspector técnico"}, {"codInspector": 91, "nombres": "Karen", "apellidos": "Soto Cáceres", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Parcial", "observacion": "Medición de puesta a tierra próxima a vencer"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 161, "serie": "CIL-2020-00161", "resultado": "Observado", "pesoVerificado": 13.9}, {"codCilindro": 196, "serie": "CIL-2018-00196", "resultado": "Conforme", "pesoVerificado": 14.3}], "observaciones": [{"codObservacion": 83, "codCilindro": 161, "serie": "CIL-2020-00161", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-04-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 79, "codUsuario": 49, "fechaSubsanacion": ISODate("2026-04-11T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 85, "nroActa": "ACTA-2026-0030", "fechaInspeccion": ISODate("2026-04-10T00:00:00Z"), "horaInspeccion": "14:30:00", "cantidadCilindros": 58, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A.", "codOsinergmin": "PE-GLP-0068"}, "inspectores": [{"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Líder de inspección"}, {"codInspector": 97, "nombres": "Roberto", "apellidos": "Cáceres Pinto", "rol": "Observador"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "No aplica", "observacion": "No aplica para esta planta"}], "cilindrosVerificados": [{"codCilindro": 72, "serie": "CIL-2023-00072", "resultado": "Observado", "pesoVerificado": 13.95}, {"codCilindro": 92, "serie": "CIL-2016-00092", "resultado": "Conforme", "pesoVerificado": 24.89}, {"codCilindro": 177, "serie": "CIL-2020-00177", "resultado": "Conforme", "pesoVerificado": 81.6}, {"codCilindro": 254, "serie": "CIL-2024-00254", "resultado": "Conforme", "pesoVerificado": 32.19}, {"codCilindro": 300, "serie": "CIL-2020-00300", "resultado": "Conforme", "pesoVerificado": 14.52}], "observaciones": [{"codObservacion": 84, "codCilindro": 72, "serie": "CIL-2023-00072", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-04-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 80, "codUsuario": 68, "fechaSubsanacion": ISODate("2026-04-30T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 48, "fechaInfraccion": ISODate("2026-04-10T00:00:00Z"), "tipo": {"codTipoInfraccion": 8, "nombre": "Violación de precintos", "multaUIT": 15.0, "gravedad": {"codNivelGravedad": 8, "nombre": "Severa"}}, "sanciones": [{"codSancion": 34, "monto": 82500.0, "nroResolucion": "RES-2026-0017", "fechaResolucion": ISODate("2026-05-17T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 86, "nroActa": "ACTA-2026-0031", "fechaInspeccion": ISODate("2026-04-15T00:00:00Z"), "horaInspeccion": "11:15:00", "cantidadCilindros": 327, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0033"}, "inspectores": [{"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Residuos y grasa acumulados en el área de llenado"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 79, "serie": "CIL-2018-00079", "resultado": "Conforme", "pesoVerificado": 32.62}, {"codCilindro": 233, "serie": "CIL-2021-00233", "resultado": "Observado", "pesoVerificado": 81.81}], "observaciones": [{"codObservacion": 85, "codCilindro": 233, "serie": "CIL-2021-00233", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-04-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-15T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 81, "codUsuario": 33, "fechaSubsanacion": ISODate("2026-04-18T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 49, "fechaInfraccion": ISODate("2026-04-15T00:00:00Z"), "tipo": {"codTipoInfraccion": 16, "nombre": "Orden y limpieza deficiente", "multaUIT": 0.5, "gravedad": {"codNivelGravedad": 1, "nombre": "Leve"}}, "sanciones": [{"codSancion": 35, "monto": 2750.0, "nroResolucion": "RES-2026-0023", "fechaResolucion": ISODate("2026-06-05T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 87, "nroActa": "ACTA-2026-0032", "fechaInspeccion": ISODate("2026-04-17T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 402, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 7, "razonSocial": "Inversiones Libertad S.A.C.", "codOsinergmin": "PE-GLP-0007"}, "inspectores": [{"codInspector": 89, "nombres": "Elena", "apellidos": "Rivas Quispe", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 10, "serie": "CIL-2021-00010", "resultado": "Conforme", "pesoVerificado": 81.87}, {"codCilindro": 56, "serie": "CIL-2024-00056", "resultado": "Rechazado", "pesoVerificado": 82.13}, {"codCilindro": 290, "serie": "CIL-2024-00290", "resultado": "Observado", "pesoVerificado": null}], "observaciones": [{"codObservacion": 86, "codCilindro": 56, "serie": "CIL-2024-00056", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-17T00:00:00Z"), "plazoSubsanacion": ISODate("2026-04-24T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 41, "fechaInmovilizacion": ISODate("2026-04-17T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0016", "fechaLevantamiento": ISODate("2026-04-19T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 82, "codUsuario": 7, "fechaSubsanacion": ISODate("2026-04-18T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 87, "codCilindro": 290, "serie": "CIL-2024-00290", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-17T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-02T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 42, "fechaInmovilizacion": ISODate("2026-04-17T00:00:00Z"), "motivo": "Rosca dañada", "nroPrecinto": "PRE-2026-0017", "fechaLevantamiento": ISODate("2026-05-01T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 83, "codUsuario": 7, "fechaSubsanacion": ISODate("2026-04-30T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 88, "nroActa": "ACTA-2026-0033", "fechaInspeccion": ISODate("2026-04-22T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 181, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 26, "razonSocial": "Petrogas Cordillera E.I.R.L.", "codOsinergmin": "PE-GLP-0026"}, "inspectores": [{"codInspector": 2, "nombres": "Jorge", "apellidos": "Ponce Ugarte", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Pararrayos sin certificación"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Vía de evacuación sin señalización ni iluminación"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 89, "serie": "CIL-2022-00089", "resultado": "Observado", "pesoVerificado": 83.79}, {"codCilindro": 259, "serie": "CIL-2023-00259", "resultado": "Observado", "pesoVerificado": 24.62}, {"codCilindro": 285, "serie": "CIL-2020-00285", "resultado": "Conforme", "pesoVerificado": 24.89}], "observaciones": [{"codObservacion": 88, "codCilindro": 259, "serie": "CIL-2023-00259", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-04-22T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-22T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 84, "codUsuario": 26, "fechaSubsanacion": ISODate("2026-05-03T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 89, "codCilindro": 89, "serie": "CIL-2022-00089", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-04-22T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-22T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 85, "codUsuario": 119, "fechaSubsanacion": ISODate("2026-04-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 50, "fechaInfraccion": ISODate("2026-04-22T00:00:00Z"), "tipo": {"codTipoInfraccion": 18, "nombre": "Falta de puesta a tierra", "multaUIT": 6.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": [{"codSancion": 36, "monto": 33000.0, "nroResolucion": "RES-2026-0025", "fechaResolucion": ISODate("2026-06-22T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 51, "fechaInfraccion": ISODate("2026-04-22T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 37, "monto": 22000.0, "nroResolucion": "RES-2026-0021", "fechaResolucion": ISODate("2026-06-04T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 89, "nroActa": "ACTA-2026-0034", "fechaInspeccion": ISODate("2026-04-24T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 521, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 52, "razonSocial": "Inversiones Progreso S.A.C.", "codOsinergmin": "PE-GLP-0052"}, "inspectores": [{"codInspector": 46, "nombres": "Héctor", "apellidos": "Salazar Silva", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Equipos eléctricos sin protección a prueba de explosión"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 28, "serie": "CIL-2025-00028", "resultado": "Conforme", "pesoVerificado": 81.95}, {"codCilindro": 167, "serie": "CIL-2010-00167", "resultado": "Conforme", "pesoVerificado": 14.08}], "observaciones": [], "infracciones": [{"codInfraccion": 52, "fechaInfraccion": ISODate("2026-04-24T00:00:00Z"), "tipo": {"codTipoInfraccion": 13, "nombre": "Instalaciones eléctricas inadecuadas", "multaUIT": 9.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 38, "monto": 49500.0, "nroResolucion": "RES-2026-0033", "fechaResolucion": ISODate("2026-07-16T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 90, "nroActa": "ACTA-2026-0035", "fechaInspeccion": ISODate("2026-04-24T00:00:00Z"), "horaInspeccion": "13:30:00", "cantidadCilindros": 35, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 81, "razonSocial": "GLP Costa Azul S.A.C.", "codOsinergmin": "PE-GLP-0081"}, "inspectores": [{"codInspector": 30, "nombres": "Hugo", "apellidos": "Rojas Campos", "rol": "Inspector técnico"}, {"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Líder de inspección"}, {"codInspector": 46, "nombres": "Héctor", "apellidos": "Salazar Silva", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 15, "serie": "CIL-2024-00015", "resultado": "Conforme", "pesoVerificado": 24.72}, {"codCilindro": 234, "serie": "CIL-2021-00234", "resultado": "Conforme", "pesoVerificado": 82.06}], "observaciones": [], "infracciones": []},
  {"_id": 91, "nroActa": "ACTA-2026-0036", "fechaInspeccion": ISODate("2026-04-27T00:00:00Z"), "horaInspeccion": "12:00:00", "cantidadCilindros": 41, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 68, "razonSocial": "GLP del Pacífico S.A.", "codOsinergmin": "PE-GLP-0068"}, "inspectores": [{"codInspector": 41, "nombres": "Verónica", "apellidos": "Chávez Cabrera", "rol": "Líder de inspección"}, {"codInspector": 42, "nombres": "Luz", "apellidos": "Mejía Rojas", "rol": "Observador"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 72, "serie": "CIL-2023-00072", "resultado": "Conforme", "pesoVerificado": 14.03}, {"codCilindro": 92, "serie": "CIL-2016-00092", "resultado": "Conforme", "pesoVerificado": 24.85}, {"codCilindro": 177, "serie": "CIL-2020-00177", "resultado": "Conforme", "pesoVerificado": 81.76}, {"codCilindro": 254, "serie": "CIL-2024-00254", "resultado": "Observado", "pesoVerificado": null}], "observaciones": [{"codObservacion": 90, "codCilindro": 254, "serie": "CIL-2024-00254", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-04-27T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-12T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 43, "fechaInmovilizacion": ISODate("2026-04-27T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0018", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 86, "codUsuario": 68, "fechaSubsanacion": ISODate("2026-05-01T00:00:00Z"), "resultado": null}]}], "infracciones": []},
  {"_id": 92, "nroActa": "ACTA-2026-0037", "fechaInspeccion": ISODate("2026-04-27T00:00:00Z"), "horaInspeccion": "15:00:00", "cantidadCilindros": 83, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 86, "razonSocial": "Inversiones Primavera S.A.", "codOsinergmin": "PE-GLP-0086"}, "inspectores": [{"codInspector": 22, "nombres": "Carlos", "apellidos": "Zapata Benavides", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Plan vigente pero sin actualización de contactos"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 33, "serie": "CIL-2018-00033", "resultado": "Observado", "pesoVerificado": 24.86}, {"codCilindro": 299, "serie": "CIL-2024-00299", "resultado": "Conforme", "pesoVerificado": 81.69}], "observaciones": [{"codObservacion": 91, "codCilindro": 33, "serie": "CIL-2018-00033", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-04-27T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 44, "fechaInmovilizacion": ISODate("2026-04-27T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0019", "fechaLevantamiento": ISODate("2026-04-29T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 87, "codUsuario": 86, "fechaSubsanacion": ISODate("2026-04-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 53, "fechaInfraccion": ISODate("2026-04-27T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 39, "monto": 16500.0, "nroResolucion": "RES-2026-0020", "fechaResolucion": ISODate("2026-05-27T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 93, "nroActa": "ACTA-2026-0038", "fechaInspeccion": ISODate("2026-04-30T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 196, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 31, "razonSocial": "Gasocentro Wanchaq S.A.C.", "codOsinergmin": "PE-GLP-0031"}, "inspectores": [{"codInspector": 31, "nombres": "Javier", "apellidos": "Soto Ferreyra", "rol": "Observador"}, {"codInspector": 43, "nombres": "Gladys", "apellidos": "Ramírez Yupanqui", "rol": "Líder de inspección"}, {"codInspector": 85, "nombres": "Sandra", "apellidos": "Paz Fernández", "rol": "Observador"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Registros de mantenimiento incompletos"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 112, "serie": "CIL-2021-00112", "resultado": "Conforme", "pesoVerificado": 14.24}, {"codCilindro": 251, "serie": "CIL-2022-00251", "resultado": "Rechazado", "pesoVerificado": 81.79}], "observaciones": [{"codObservacion": 92, "codCilindro": 251, "serie": "CIL-2022-00251", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2026-04-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 45, "fechaInmovilizacion": ISODate("2026-04-30T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2026-0020", "fechaLevantamiento": ISODate("2026-05-05T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 88, "codUsuario": 31, "fechaSubsanacion": ISODate("2026-05-04T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 94, "nroActa": "ACTA-2026-0039", "fechaInspeccion": ISODate("2026-04-30T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 66, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 22, "razonSocial": "Gas Inca S.A.C.", "codOsinergmin": "PE-GLP-0022"}, "inspectores": [{"codInspector": 2, "nombres": "Jorge", "apellidos": "Ponce Ugarte", "rol": "Observador"}, {"codInspector": 53, "nombres": "Luz", "apellidos": "Chávez Núñez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Falta señalización de prohibido fumar en el ingreso"}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Rociadores sin presión de agua"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 122, "serie": "CIL-2015-00122", "resultado": "Observado", "pesoVerificado": 82.08}, {"codCilindro": 144, "serie": "CIL-2022-00144", "resultado": "Observado", "pesoVerificado": 82.25}, {"codCilindro": 212, "serie": "CIL-2016-00212", "resultado": "Observado", "pesoVerificado": 24.6}], "observaciones": [{"codObservacion": 93, "codCilindro": 144, "serie": "CIL-2022-00144", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2026-04-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-30T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 89, "codUsuario": 22, "fechaSubsanacion": ISODate("2026-05-07T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 94, "codCilindro": 212, "serie": "CIL-2016-00212", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-04-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-15T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 46, "fechaInmovilizacion": ISODate("2026-04-30T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0021", "fechaLevantamiento": ISODate("2026-05-05T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 90, "codUsuario": 22, "fechaSubsanacion": ISODate("2026-05-04T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 95, "codCilindro": 122, "serie": "CIL-2015-00122", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-04-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-15T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 47, "fechaInmovilizacion": ISODate("2026-04-30T00:00:00Z"), "motivo": "Rosca dañada", "nroPrecinto": "PRE-2026-0022", "fechaLevantamiento": ISODate("2026-05-18T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 91, "codUsuario": 22, "fechaSubsanacion": ISODate("2026-05-18T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 54, "fechaInfraccion": ISODate("2026-04-30T00:00:00Z"), "tipo": {"codTipoInfraccion": 11, "nombre": "Sistema contra incendio inoperativo", "multaUIT": 12.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 40, "monto": 66000.0, "nroResolucion": "RES-2026-0030", "fechaResolucion": ISODate("2026-07-11T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 55, "fechaInfraccion": ISODate("2026-04-30T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 41, "monto": 16500.0, "nroResolucion": "RES-2026-0019", "fechaResolucion": ISODate("2026-05-25T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 95, "nroActa": "ACTA-2026-0040", "fechaInspeccion": ISODate("2026-05-01T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 279, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0089"}, "inspectores": [{"codInspector": 70, "nombres": "María", "apellidos": "Tapia Gómez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 116, "serie": "CIL-2022-00116", "resultado": "Observado", "pesoVerificado": 24.64}, {"codCilindro": 174, "serie": "CIL-2023-00174", "resultado": "Conforme", "pesoVerificado": 14.24}, {"codCilindro": 287, "serie": "CIL-2022-00287", "resultado": "Conforme", "pesoVerificado": 24.83}], "observaciones": [{"codObservacion": 96, "codCilindro": 116, "serie": "CIL-2022-00116", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-05-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-31T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 92, "codUsuario": 89, "fechaSubsanacion": ISODate("2026-05-17T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 96, "nroActa": "ACTA-2026-0041", "fechaInspeccion": ISODate("2026-05-01T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 121, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 55, "razonSocial": "Petrogas Chillón S.A.", "codOsinergmin": "PE-GLP-0055"}, "inspectores": [{"codInspector": 33, "nombres": "Lucía", "apellidos": "Valdivia Ruiz", "rol": "Observador"}, {"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 2, "serie": "CIL-2024-00002", "resultado": "Rechazado", "pesoVerificado": 81.86}, {"codCilindro": 229, "serie": "CIL-2018-00229", "resultado": "Conforme", "pesoVerificado": 24.75}], "observaciones": [{"codObservacion": 97, "codCilindro": 2, "serie": "CIL-2024-00002", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-05-01T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 48, "fechaInmovilizacion": ISODate("2026-05-01T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0023", "fechaLevantamiento": ISODate("2026-05-09T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 93, "codUsuario": 55, "fechaSubsanacion": ISODate("2026-05-06T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 97, "nroActa": "ACTA-2026-0042", "fechaInspeccion": ISODate("2026-05-04T00:00:00Z"), "horaInspeccion": "12:00:00", "cantidadCilindros": 459, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L.", "codOsinergmin": "PE-GLP-0003"}, "inspectores": [{"codInspector": 14, "nombres": "Hugo", "apellidos": "Rojas Apaza", "rol": "Líder de inspección"}, {"codInspector": 54, "nombres": "Mónica", "apellidos": "Palomino Ponce", "rol": "Inspector de apoyo"}, {"codInspector": 93, "nombres": "Víctor", "apellidos": "Reyes Zapata", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 67, "serie": "CIL-2021-00067", "resultado": "Observado", "pesoVerificado": 24.88}, {"codCilindro": 96, "serie": "CIL-2025-00096", "resultado": "Conforme", "pesoVerificado": 24.73}], "observaciones": [{"codObservacion": 98, "codCilindro": 67, "serie": "CIL-2021-00067", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-05-04T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 94, "codUsuario": 3, "fechaSubsanacion": ISODate("2026-05-11T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 56, "fechaInfraccion": ISODate("2026-05-04T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 42, "monto": 16500.0, "nroResolucion": "RES-2026-0029", "fechaResolucion": ISODate("2026-07-01T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 98, "nroActa": "ACTA-2026-0043", "fechaInspeccion": ISODate("2026-05-04T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 264, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 70, "razonSocial": "Gasocentro Oriente S.A.C.", "codOsinergmin": "PE-GLP-0070"}, "inspectores": [{"codInspector": 49, "nombres": "Mario", "apellidos": "Espinoza Castillo", "rol": "Inspector técnico"}, {"codInspector": 55, "nombres": "Lucía", "apellidos": "Villanueva Delgado", "rol": "Líder de inspección"}, {"codInspector": 90, "nombres": "Flor", "apellidos": "Silva Yupanqui", "rol": "Observador"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 147, "serie": "CIL-2018-00147", "resultado": "Conforme", "pesoVerificado": 32.25}, {"codCilindro": 247, "serie": "CIL-2022-00247", "resultado": "Conforme", "pesoVerificado": 25.15}, {"codCilindro": 268, "serie": "CIL-2017-00268", "resultado": "Conforme", "pesoVerificado": 24.52}], "observaciones": [], "infracciones": []},
  {"_id": 99, "nroActa": "ACTA-2026-0044", "fechaInspeccion": ISODate("2026-05-05T00:00:00Z"), "horaInspeccion": "09:00:00", "cantidadCilindros": 655, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 3, "razonSocial": "Gas Inca E.I.R.L.", "codOsinergmin": "PE-GLP-0003"}, "inspectores": [{"codInspector": 16, "nombres": "Edwin", "apellidos": "Arévalo Mendoza", "rol": "Inspector de apoyo"}, {"codInspector": 37, "nombres": "Gladys", "apellidos": "Tapia Cáceres", "rol": "Inspector de apoyo"}, {"codInspector": 71, "nombres": "Rosa", "apellidos": "Linares Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 58, "serie": "CIL-2021-00058", "resultado": "Conforme", "pesoVerificado": 32.75}, {"codCilindro": 67, "serie": "CIL-2021-00067", "resultado": "Observado", "pesoVerificado": 24.84}, {"codCilindro": 225, "serie": "CIL-2023-00225", "resultado": "Conforme", "pesoVerificado": 24.87}], "observaciones": [{"codObservacion": 99, "codCilindro": 67, "serie": "CIL-2021-00067", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-05-05T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-20T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 49, "fechaInmovilizacion": ISODate("2026-05-05T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0024", "fechaLevantamiento": ISODate("2026-05-19T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 95, "codUsuario": 3, "fechaSubsanacion": ISODate("2026-05-18T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 57, "fechaInfraccion": ISODate("2026-05-05T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 43, "monto": 16500.0, "nroResolucion": "RES-2026-0036", "fechaResolucion": ISODate("2026-07-27T00:00:00Z"), "estado": "Pendiente"}]}]},
  {"_id": 100, "nroActa": "ACTA-2026-0045", "fechaInspeccion": ISODate("2026-05-08T00:00:00Z"), "horaInspeccion": "10:15:00", "cantidadCilindros": 88, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 77, "razonSocial": "Energía y Gas Muchik S.A.C.", "codOsinergmin": "PE-GLP-0077"}, "inspectores": [{"codInspector": 4, "nombres": "Elena", "apellidos": "Quispe Apaza", "rol": "Inspector técnico"}, {"codInspector": 45, "nombres": "Claudia", "apellidos": "Ferreyra Villanueva", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 6, "serie": "CIL-2021-00006", "resultado": "Observado", "pesoVerificado": 24.94}, {"codCilindro": 114, "serie": "CIL-2024-00114", "resultado": "Observado", "pesoVerificado": 78.82}, {"codCilindro": 169, "serie": "CIL-2019-00169", "resultado": "Conforme", "pesoVerificado": 32.48}], "observaciones": [{"codObservacion": 100, "codCilindro": 114, "serie": "CIL-2024-00114", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-05-08T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-07T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 96, "codUsuario": 77, "fechaSubsanacion": ISODate("2026-06-08T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 101, "codCilindro": 6, "serie": "CIL-2021-00006", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-05-08T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-07T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": []},
  {"_id": 101, "nroActa": "ACTA-2026-0046", "fechaInspeccion": ISODate("2026-05-13T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 103, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 29, "razonSocial": "Gas Chalaca S.A.", "codOsinergmin": "PE-GLP-0029"}, "inspectores": [{"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Sin registros de mantenimiento de equipos de llenado"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 73, "serie": "CIL-2023-00073", "resultado": "Observado", "pesoVerificado": 82.17}, {"codCilindro": 140, "serie": "CIL-2021-00140", "resultado": "Conforme", "pesoVerificado": 24.42}], "observaciones": [{"codObservacion": 102, "codCilindro": 73, "serie": "CIL-2023-00073", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2026-05-13T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-12T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 97, "codUsuario": 29, "fechaSubsanacion": ISODate("2026-06-17T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 58, "fechaInfraccion": ISODate("2026-05-13T00:00:00Z"), "tipo": {"codTipoInfraccion": 17, "nombre": "Falta de registro de mantenimiento", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": [{"codSancion": 44, "monto": 5500.0, "nroResolucion": "RES-2026-0024", "fechaResolucion": ISODate("2026-06-18T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 102, "nroActa": "ACTA-2026-0047", "fechaInspeccion": ISODate("2026-05-14T00:00:00Z"), "horaInspeccion": "14:45:00", "cantidadCilindros": 60, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 39, "razonSocial": "Multigas Central S.A.C.", "codOsinergmin": "PE-GLP-0039"}, "inspectores": [{"codInspector": 80, "nombres": "Sofía", "apellidos": "Navarro Cruz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 166, "serie": "CIL-2020-00166", "resultado": "Conforme", "pesoVerificado": 32.48}, {"codCilindro": 181, "serie": "CIL-2017-00181", "resultado": "Conforme", "pesoVerificado": 24.68}, {"codCilindro": 246, "serie": "CIL-2023-00246", "resultado": "Observado", "pesoVerificado": 32.63}], "observaciones": [{"codObservacion": 103, "codCilindro": 246, "serie": "CIL-2023-00246", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-05-14T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-13T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": [{"codInfraccion": 59, "fechaInfraccion": ISODate("2026-05-14T00:00:00Z"), "tipo": {"codTipoInfraccion": 8, "nombre": "Violación de precintos", "multaUIT": 15.0, "gravedad": {"codNivelGravedad": 8, "nombre": "Severa"}}, "sanciones": [{"codSancion": 45, "monto": 82500.0, "nroResolucion": "RES-2026-0034", "fechaResolucion": ISODate("2026-07-22T00:00:00Z"), "estado": "Pendiente"}]}]},
  {"_id": 103, "nroActa": "ACTA-2026-0048", "fechaInspeccion": ISODate("2026-05-15T00:00:00Z"), "horaInspeccion": "09:00:00", "cantidadCilindros": 268, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 8, "nombre": "De levantamiento"}, "planta": {"codPlan": 94, "razonSocial": "Corporación Inca S.A.C.", "codOsinergmin": "PE-GLP-0094"}, "inspectores": [{"codInspector": 21, "nombres": "Juan", "apellidos": "Paredes Rueda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "No aplica", "observacion": "No aplica para esta planta"}], "cilindrosVerificados": [{"codCilindro": 152, "serie": "CIL-2017-00152", "resultado": "Rechazado", "pesoVerificado": 32.46}, {"codCilindro": 213, "serie": "CIL-2018-00213", "resultado": "Observado", "pesoVerificado": 82.05}, {"codCilindro": 265, "serie": "CIL-2023-00265", "resultado": "Conforme", "pesoVerificado": 14.2}], "observaciones": [{"codObservacion": 104, "codCilindro": 152, "serie": "CIL-2017-00152", "falla": {"codFalla": 20, "nombreFalla": "Base corroída", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Reemplazar el cilindro por corrosión en la base"]}, "fechaObservacion": ISODate("2026-05-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-25T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 50, "fechaInmovilizacion": ISODate("2026-05-15T00:00:00Z"), "motivo": "Base corroída", "nroPrecinto": "PRE-2026-0025", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 98, "codUsuario": 94, "fechaSubsanacion": ISODate("2026-05-20T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 105, "codCilindro": 213, "serie": "CIL-2018-00213", "falla": {"codFalla": 8, "nombreFalla": "Etiquetado ilegible", "riesgo": {"codNivelRiesgo": 1, "nombreRiesgo": "Insignificante"}, "accionesRecomendadas": ["Reemplazar etiquetas ilegibles o dañadas", "Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-05-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-14T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 99, "codUsuario": 94, "fechaSubsanacion": ISODate("2026-06-09T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 104, "nroActa": "ACTA-2026-0049", "fechaInspeccion": ISODate("2026-05-15T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 90, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 30, "razonSocial": "Envasadora del Sol S.A.C.", "codOsinergmin": "PE-GLP-0030"}, "inspectores": [{"codInspector": 38, "nombres": "Pedro", "apellidos": "Gómez Campos", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 170, "serie": "CIL-2015-00170", "resultado": "Observado", "pesoVerificado": 24.56}, {"codCilindro": 279, "serie": "CIL-2022-00279", "resultado": "Conforme", "pesoVerificado": 32.47}], "observaciones": [{"codObservacion": 106, "codCilindro": 170, "serie": "CIL-2015-00170", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-05-15T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-14T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 100, "codUsuario": 30, "fechaSubsanacion": ISODate("2026-05-25T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 60, "fechaInfraccion": ISODate("2026-05-15T00:00:00Z"), "tipo": {"codTipoInfraccion": 8, "nombre": "Violación de precintos", "multaUIT": 15.0, "gravedad": {"codNivelGravedad": 8, "nombre": "Severa"}}, "sanciones": [{"codSancion": 46, "monto": 82500.0, "nroResolucion": "RES-2026-0031", "fechaResolucion": ISODate("2026-07-13T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 105, "nroActa": "ACTA-2026-0050", "fechaInspeccion": ISODate("2026-05-19T00:00:00Z"), "horaInspeccion": "11:15:00", "cantidadCilindros": 33, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 49, "razonSocial": "Petrogas del Sol S.A.", "codOsinergmin": "PE-GLP-0049"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Líder de inspección"}, {"codInspector": 86, "nombres": "Elena", "apellidos": "Salazar Condori", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores sin tarjeta de inspección mensual ni precinto"}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 161, "serie": "CIL-2020-00161", "resultado": "Conforme", "pesoVerificado": 14.39}, {"codCilindro": 196, "serie": "CIL-2018-00196", "resultado": "Rechazado", "pesoVerificado": 14.33}], "observaciones": [{"codObservacion": 107, "codCilindro": 196, "serie": "CIL-2018-00196", "falla": {"codFalla": 20, "nombreFalla": "Base corroída", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Reemplazar el cilindro por corrosión en la base"]}, "fechaObservacion": ISODate("2026-05-19T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-29T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 51, "fechaInmovilizacion": ISODate("2026-05-19T00:00:00Z"), "motivo": "Base corroída", "nroPrecinto": "PRE-2026-0026", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 101, "codUsuario": 49, "fechaSubsanacion": ISODate("2026-05-29T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 106, "nroActa": "ACTA-2026-0051", "fechaInspeccion": ISODate("2026-05-21T00:00:00Z"), "horaInspeccion": "10:30:00", "cantidadCilindros": 68, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 91, "razonSocial": "Petrogas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0091"}, "inspectores": [{"codInspector": 7, "nombres": "Marco", "apellidos": "Prado Ramírez", "rol": "Observador"}, {"codInspector": 36, "nombres": "Jorge", "apellidos": "Reyes Castañeda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 280, "serie": "CIL-2022-00280", "resultado": "Rechazado", "pesoVerificado": 24.67}], "observaciones": [{"codObservacion": 108, "codCilindro": 280, "serie": "CIL-2022-00280", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-05-21T00:00:00Z"), "plazoSubsanacion": ISODate("2026-05-31T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 52, "fechaInmovilizacion": ISODate("2026-05-21T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0027", "fechaLevantamiento": ISODate("2026-06-02T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 102, "codUsuario": 91, "fechaSubsanacion": ISODate("2026-06-02T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 107, "nroActa": "ACTA-2026-0052", "fechaInspeccion": ISODate("2026-05-22T00:00:00Z"), "horaInspeccion": "13:30:00", "cantidadCilindros": 99, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 2, "razonSocial": "Energía y Gas San Cristóbal S.A.C.", "codOsinergmin": "PE-GLP-0002"}, "inspectores": [{"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Observador"}, {"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Líder de inspección"}, {"codInspector": 100, "nombres": "Ana", "apellidos": "Yupanqui Yupanqui", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 9, "serie": "CIL-2022-00009", "resultado": "Conforme", "pesoVerificado": 24.77}, {"codCilindro": 263, "serie": "CIL-2023-00263", "resultado": "Conforme", "pesoVerificado": 24.97}], "observaciones": [], "infracciones": []},
  {"_id": 108, "nroActa": "ACTA-2026-0053", "fechaInspeccion": ISODate("2026-05-22T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 171, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 51, "razonSocial": "Grupo Cordillera E.I.R.L.", "codOsinergmin": "PE-GLP-0051"}, "inspectores": [{"codInspector": 60, "nombres": "Miguel", "apellidos": "Rueda Castillo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia sin simulacros registrados"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Demora en el acceso a un área restringida"}], "cilindrosVerificados": [{"codCilindro": 117, "serie": "CIL-2025-00117", "resultado": "Conforme", "pesoVerificado": 32.48}, {"codCilindro": 146, "serie": "CIL-2022-00146", "resultado": "Conforme", "pesoVerificado": 32.62}, {"codCilindro": 149, "serie": "CIL-2022-00149", "resultado": "Conforme", "pesoVerificado": 82.08}], "observaciones": [], "infracciones": []},
  {"_id": 109, "nroActa": "ACTA-2026-0054", "fechaInspeccion": ISODate("2026-05-26T00:00:00Z"), "horaInspeccion": "13:00:00", "cantidadCilindros": 80, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 98, "razonSocial": "GLP Norte S.R.L.", "codOsinergmin": "PE-GLP-0098"}, "inspectores": [{"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Tomacorrientes no certificados en zona clasificada"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 154, "serie": "CIL-2021-00154", "resultado": "Observado", "pesoVerificado": 24.65}, {"codCilindro": 250, "serie": "CIL-2023-00250", "resultado": "Observado", "pesoVerificado": 32.66}], "observaciones": [{"codObservacion": 109, "codCilindro": 154, "serie": "CIL-2021-00154", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-05-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 53, "fechaInmovilizacion": ISODate("2026-05-26T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0028", "fechaLevantamiento": ISODate("2026-06-05T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 103, "codUsuario": 98, "fechaSubsanacion": ISODate("2026-06-04T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 110, "codCilindro": 250, "serie": "CIL-2023-00250", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-05-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-25T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 104, "codUsuario": 98, "fechaSubsanacion": ISODate("2026-06-20T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 61, "fechaInfraccion": ISODate("2026-05-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 13, "nombre": "Instalaciones eléctricas inadecuadas", "multaUIT": 9.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 47, "monto": 49500.0, "nroResolucion": "RES-2026-0032", "fechaResolucion": ISODate("2026-07-15T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 110, "nroActa": "ACTA-2026-0055", "fechaInspeccion": ISODate("2026-05-29T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 49, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 23, "razonSocial": "Gas Chan Chan S.A.C.", "codOsinergmin": "PE-GLP-0023"}, "inspectores": [{"codInspector": 2, "nombres": "Jorge", "apellidos": "Ponce Ugarte", "rol": "Inspector de apoyo"}, {"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Inspector de apoyo"}, {"codInspector": 54, "nombres": "Mónica", "apellidos": "Palomino Ponce", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Cilindros estibados sin sujeción ni orden"}], "cilindrosVerificados": [{"codCilindro": 63, "serie": "CIL-2017-00063", "resultado": "Conforme", "pesoVerificado": 24.59}, {"codCilindro": 83, "serie": "CIL-2024-00083", "resultado": "Conforme", "pesoVerificado": 14.48}, {"codCilindro": 155, "serie": "CIL-2021-00155", "resultado": "Conforme", "pesoVerificado": 81.79}, {"codCilindro": 210, "serie": "CIL-2020-00210", "resultado": "Rechazado", "pesoVerificado": 24.43}], "observaciones": [{"codObservacion": 111, "codCilindro": 210, "serie": "CIL-2020-00210", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-05-29T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-05T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 54, "fechaInmovilizacion": ISODate("2026-05-29T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0029", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 105, "codUsuario": 23, "fechaSubsanacion": ISODate("2026-06-07T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 62, "fechaInfraccion": ISODate("2026-05-29T00:00:00Z"), "tipo": {"codTipoInfraccion": 14, "nombre": "Almacenamiento inadecuado de cilindros", "multaUIT": 2.0, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 48, "monto": 11000.0, "nroResolucion": "RES-2026-0035", "fechaResolucion": ISODate("2026-07-25T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 111, "nroActa": "ACTA-2026-0056", "fechaInspeccion": ISODate("2026-06-01T00:00:00Z"), "horaInspeccion": "08:45:00", "cantidadCilindros": 165, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0015"}, "inspectores": [{"codInspector": 3, "nombres": "Sandra", "apellidos": "Espinoza Salcedo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Tomacorrientes no certificados en zona clasificada"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 88, "serie": "CIL-2018-00088", "resultado": "Conforme", "pesoVerificado": 24.72}, {"codCilindro": 131, "serie": "CIL-2022-00131", "resultado": "Conforme", "pesoVerificado": 24.61}], "observaciones": [], "infracciones": [{"codInfraccion": 63, "fechaInfraccion": ISODate("2026-06-01T00:00:00Z"), "tipo": {"codTipoInfraccion": 13, "nombre": "Instalaciones eléctricas inadecuadas", "multaUIT": 9.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": [{"codSancion": 49, "monto": 49500.0, "nroResolucion": "RES-2026-0027", "fechaResolucion": ISODate("2026-06-27T00:00:00Z"), "estado": "En fraccionamiento"}]}]},
  {"_id": 112, "nroActa": "ACTA-2026-0057", "fechaInspeccion": ISODate("2026-06-12T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 44, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C.", "codOsinergmin": "PE-GLP-0035"}, "inspectores": [{"codInspector": 10, "nombres": "Diana", "apellidos": "Medina Villanueva", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 1, "serie": "CIL-2022-00001", "resultado": "Rechazado", "pesoVerificado": 82.29}, {"codCilindro": 7, "serie": "CIL-2023-00007", "resultado": "Conforme", "pesoVerificado": 32.12}, {"codCilindro": 71, "serie": "CIL-2020-00071", "resultado": "Conforme", "pesoVerificado": 82.13}, {"codCilindro": 111, "serie": "CIL-2014-00111", "resultado": "Observado", "pesoVerificado": 31.13}], "observaciones": [{"codObservacion": 112, "codCilindro": 111, "serie": "CIL-2014-00111", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-06-12T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 106, "codUsuario": 35, "fechaSubsanacion": ISODate("2026-06-15T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 113, "codCilindro": 1, "serie": "CIL-2022-00001", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-06-12T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 55, "fechaInmovilizacion": ISODate("2026-06-12T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0030", "fechaLevantamiento": ISODate("2026-06-13T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 107, "codUsuario": 35, "fechaSubsanacion": ISODate("2026-06-13T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 113, "nroActa": "ACTA-2026-0058", "fechaInspeccion": ISODate("2026-06-18T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 202, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 73, "razonSocial": "Grupo Santa Rosa S.R.L.", "codOsinergmin": "PE-GLP-0073"}, "inspectores": [{"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Inspector técnico"}, {"codInspector": 86, "nombres": "Elena", "apellidos": "Salazar Condori", "rol": "Inspector de apoyo"}, {"codInspector": 97, "nombres": "Roberto", "apellidos": "Cáceres Pinto", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Sistema de puesta a tierra sin medición vigente"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 123, "serie": "CIL-2022-00123", "resultado": "Rechazado", "pesoVerificado": 32.28}, {"codCilindro": 258, "serie": "CIL-2021-00258", "resultado": "Observado", "pesoVerificado": 82.3}, {"codCilindro": 262, "serie": "CIL-2023-00262", "resultado": "Conforme", "pesoVerificado": 25.07}], "observaciones": [{"codObservacion": 114, "codCilindro": 258, "serie": "CIL-2021-00258", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-06-18T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-18T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 108, "codUsuario": 73, "fechaSubsanacion": ISODate("2026-06-28T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 115, "codCilindro": 123, "serie": "CIL-2022-00123", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2026-06-18T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-28T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 56, "fechaInmovilizacion": ISODate("2026-06-18T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2026-0031", "fechaLevantamiento": ISODate("2026-06-27T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 109, "codUsuario": 73, "fechaSubsanacion": ISODate("2026-06-26T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 64, "fechaInfraccion": ISODate("2026-06-18T00:00:00Z"), "tipo": {"codTipoInfraccion": 18, "nombre": "Falta de puesta a tierra", "multaUIT": 6.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": [{"codSancion": 50, "monto": 33000.0, "nroResolucion": "RES-2026-0037", "fechaResolucion": ISODate("2026-08-05T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 114, "nroActa": "ACTA-2026-0059", "fechaInspeccion": ISODate("2026-06-19T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 161, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 17, "razonSocial": "Multigas Progreso S.R.L.", "codOsinergmin": "PE-GLP-0017"}, "inspectores": [{"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Observador"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Líder de inspección"}, {"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Plan vigente pero sin actualización de contactos"}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 5, "serie": "CIL-2014-00005", "resultado": "Rechazado", "pesoVerificado": 14.23}, {"codCilindro": 54, "serie": "CIL-2023-00054", "resultado": "Observado", "pesoVerificado": 24.98}], "observaciones": [{"codObservacion": 116, "codCilindro": 5, "serie": "CIL-2014-00005", "falla": {"codFalla": 16, "nombreFalla": "Ranuras o rayaduras profundas", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Esmerilar y medir espesor; dar de baja si es menor al mínimo"]}, "fechaObservacion": ISODate("2026-06-19T00:00:00Z"), "plazoSubsanacion": ISODate("2026-06-29T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 57, "fechaInmovilizacion": ISODate("2026-06-19T00:00:00Z"), "motivo": "Daño profundo en el casco", "nroPrecinto": "PRE-2026-0032", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 110, "codUsuario": 17, "fechaSubsanacion": ISODate("2026-07-01T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 117, "codCilindro": 54, "serie": "CIL-2023-00054", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-06-19T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-04T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 58, "fechaInmovilizacion": ISODate("2026-06-19T00:00:00Z"), "motivo": "Rosca dañada", "nroPrecinto": "PRE-2026-0033", "fechaLevantamiento": ISODate("2026-07-04T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 111, "codUsuario": 17, "fechaSubsanacion": ISODate("2026-07-04T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 115, "nroActa": "ACTA-2026-0060", "fechaInspeccion": ISODate("2026-06-19T00:00:00Z"), "horaInspeccion": "13:45:00", "cantidadCilindros": 35, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 16, "razonSocial": "Energía y Gas Sierra Verde S.A.", "codOsinergmin": "PE-GLP-0016"}, "inspectores": [{"codInspector": 32, "nombres": "Álvaro", "apellidos": "Salcedo Ayala", "rol": "Líder de inspección"}, {"codInspector": 47, "nombres": "Ricardo", "apellidos": "Palomino Ruiz", "rol": "Inspector técnico"}, {"codInspector": 65, "nombres": "Mario", "apellidos": "Bravo Paz", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 21, "serie": "CIL-2020-00021", "resultado": "Conforme", "pesoVerificado": 32.43}, {"codCilindro": 245, "serie": "CIL-2025-00245", "resultado": "Conforme", "pesoVerificado": 82.18}], "observaciones": [], "infracciones": []},
  {"_id": 116, "nroActa": "ACTA-2026-0061", "fechaInspeccion": ISODate("2026-06-19T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 43, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 28, "razonSocial": "Inversiones Volcán S.A.C.", "codOsinergmin": "PE-GLP-0028"}, "inspectores": [{"codInspector": 30, "nombres": "Hugo", "apellidos": "Rojas Campos", "rol": "Observador"}, {"codInspector": 74, "nombres": "Flor", "apellidos": "Cárdenas Ruiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 43, "serie": "CIL-2013-00043", "resultado": "Conforme", "pesoVerificado": null}, {"codCilindro": 44, "serie": "CIL-2020-00044", "resultado": "Conforme", "pesoVerificado": 14.31}], "observaciones": [], "infracciones": []},
  {"_id": 117, "nroActa": "ACTA-2026-0062", "fechaInspeccion": ISODate("2026-06-25T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 65, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 32, "razonSocial": "Gasocentro Costa Azul E.I.R.L.", "codOsinergmin": "PE-GLP-0032"}, "inspectores": [{"codInspector": 7, "nombres": "Marco", "apellidos": "Prado Ramírez", "rol": "Líder de inspección"}, {"codInspector": 51, "nombres": "Gladys", "apellidos": "Quispe Palomino", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 62, "serie": "CIL-2025-00062", "resultado": "Observado", "pesoVerificado": 32.14}, {"codCilindro": 108, "serie": "CIL-2020-00108", "resultado": "Observado", "pesoVerificado": 25.13}], "observaciones": [{"codObservacion": 118, "codCilindro": 108, "serie": "CIL-2020-00108", "falla": {"codFalla": 18, "nombreFalla": "Válvula sin tapa de seguridad", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Colocar tapa de seguridad en la válvula"]}, "fechaObservacion": ISODate("2026-06-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-25T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 112, "codUsuario": 32, "fechaSubsanacion": ISODate("2026-07-20T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 119, "codCilindro": 62, "serie": "CIL-2025-00062", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-06-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-25T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 113, "codUsuario": 32, "fechaSubsanacion": ISODate("2026-07-09T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 118, "nroActa": "ACTA-2026-0063", "fechaInspeccion": ISODate("2026-06-26T00:00:00Z"), "horaInspeccion": "08:15:00", "cantidadCilindros": 292, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 14, "razonSocial": "GLP Progreso S.A.", "codOsinergmin": "PE-GLP-0014"}, "inspectores": [{"codInspector": 47, "nombres": "Ricardo", "apellidos": "Palomino Ruiz", "rol": "Inspector de apoyo"}, {"codInspector": 48, "nombres": "Marta", "apellidos": "Cuba Cárdenas", "rol": "Inspector de apoyo"}, {"codInspector": 67, "nombres": "Rosa", "apellidos": "Montes Espinoza", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No cumple", "observacion": "Operarios sin casco y lentes de seguridad"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 107, "serie": "CIL-2019-00107", "resultado": "Observado", "pesoVerificado": 81.92}, {"codCilindro": 242, "serie": "CIL-2013-00242", "resultado": "Observado", "pesoVerificado": 32.71}, {"codCilindro": 248, "serie": "CIL-2023-00248", "resultado": "Conforme", "pesoVerificado": 14.29}], "observaciones": [{"codObservacion": 120, "codCilindro": 242, "serie": "CIL-2013-00242", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-06-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 59, "fechaInmovilizacion": ISODate("2026-06-26T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0034", "fechaLevantamiento": ISODate("2026-07-01T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 114, "codUsuario": 14, "fechaSubsanacion": ISODate("2026-06-28T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 121, "codCilindro": 107, "serie": "CIL-2019-00107", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-06-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 115, "codUsuario": 14, "fechaSubsanacion": ISODate("2026-07-01T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 65, "fechaInfraccion": ISODate("2026-06-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 119, "nroActa": "ACTA-2026-0064", "fechaInspeccion": ISODate("2026-06-26T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 481, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 33, "razonSocial": "Multigas del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0033"}, "inspectores": [{"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 79, "serie": "CIL-2018-00079", "resultado": "Rechazado", "pesoVerificado": 32.49}, {"codCilindro": 178, "serie": "CIL-2014-00178", "resultado": "Conforme", "pesoVerificado": 14.06}, {"codCilindro": 216, "serie": "CIL-2016-00216", "resultado": "Observado", "pesoVerificado": 25.25}], "observaciones": [{"codObservacion": 122, "codCilindro": 216, "serie": "CIL-2016-00216", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-06-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-11T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 60, "fechaInmovilizacion": ISODate("2026-06-26T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0035", "fechaLevantamiento": ISODate("2026-06-28T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 116, "codUsuario": 33, "fechaSubsanacion": ISODate("2026-06-27T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 123, "codCilindro": 79, "serie": "CIL-2018-00079", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-06-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-06T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 61, "fechaInmovilizacion": ISODate("2026-06-26T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0036", "fechaLevantamiento": ISODate("2026-07-02T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 117, "codUsuario": 33, "fechaSubsanacion": ISODate("2026-06-29T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 66, "fechaInfraccion": ISODate("2026-06-26T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 51, "monto": 16500.0, "nroResolucion": "RES-2026-0038", "fechaResolucion": ISODate("2026-08-07T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 120, "nroActa": "ACTA-2026-0065", "fechaInspeccion": ISODate("2026-06-29T00:00:00Z"), "horaInspeccion": "12:30:00", "cantidadCilindros": 225, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 61, "razonSocial": "Distribuidora Norte S.A.C.", "codOsinergmin": "PE-GLP-0061"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Inspector técnico"}, {"codInspector": 46, "nombres": "Héctor", "apellidos": "Salazar Silva", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Orden y limpieza mejorable en patio de maniobras"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 214, "serie": "CIL-2024-00214", "resultado": "Conforme", "pesoVerificado": 24.6}, {"codCilindro": 267, "serie": "CIL-2021-00267", "resultado": "Observado", "pesoVerificado": 32.56}, {"codCilindro": 296, "serie": "CIL-2014-00296", "resultado": "Conforme", "pesoVerificado": 82.02}], "observaciones": [{"codObservacion": 124, "codCilindro": 267, "serie": "CIL-2021-00267", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-06-29T00:00:00Z"), "plazoSubsanacion": ISODate("2026-07-14T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 62, "fechaInmovilizacion": ISODate("2026-06-29T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0037", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 118, "codUsuario": 61, "fechaSubsanacion": ISODate("2026-07-08T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 121, "nroActa": "ACTA-2026-0066", "fechaInspeccion": ISODate("2026-07-01T00:00:00Z"), "horaInspeccion": "11:30:00", "cantidadCilindros": 125, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 12, "razonSocial": "Grupo Horizonte S.A.C.", "codOsinergmin": "PE-GLP-0012"}, "inspectores": [{"codInspector": 39, "nombres": "Patricia", "apellidos": "Cabrera Soto", "rol": "Inspector técnico"}, {"codInspector": 69, "nombres": "Víctor", "apellidos": "Delgado Condori", "rol": "Inspector técnico"}, {"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 64, "serie": "CIL-2023-00064", "resultado": "Conforme", "pesoVerificado": 25.18}, {"codCilindro": 188, "serie": "CIL-2016-00188", "resultado": "Conforme", "pesoVerificado": 14.42}], "observaciones": [], "infracciones": []},
  {"_id": 122, "nroActa": "ACTA-2026-0067", "fechaInspeccion": ISODate("2026-07-02T00:00:00Z"), "horaInspeccion": "15:00:00", "cantidadCilindros": 77, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 59, "razonSocial": "GLP Villa Hermosa S.A.C.", "codOsinergmin": "PE-GLP-0059"}, "inspectores": [{"codInspector": 21, "nombres": "Juan", "apellidos": "Paredes Rueda", "rol": "Inspector de apoyo"}, {"codInspector": 53, "nombres": "Luz", "apellidos": "Chávez Núñez", "rol": "Observador"}, {"codInspector": 92, "nombres": "Valeria", "apellidos": "Salazar Vega", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "No cumple", "observacion": "Balanza con desviación fuera de tolerancia"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 237, "serie": "CIL-2022-00237", "resultado": "Conforme", "pesoVerificado": 81.79}, {"codCilindro": 252, "serie": "CIL-2022-00252", "resultado": "Conforme", "pesoVerificado": 82.03}], "observaciones": [], "infracciones": [{"codInfraccion": 67, "fechaInfraccion": ISODate("2026-07-02T00:00:00Z"), "tipo": {"codTipoInfraccion": 5, "nombre": "Balanza descalibrada", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 52, "monto": 22000.0, "nroResolucion": "RES-2026-0040", "fechaResolucion": ISODate("2026-08-30T00:00:00Z"), "estado": "Pendiente"}]}]},
  {"_id": 123, "nroActa": "ACTA-2026-0068", "fechaInspeccion": ISODate("2026-07-13T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 662, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 79, "razonSocial": "Envasadora Chillón S.A.C.", "codOsinergmin": "PE-GLP-0079"}, "inspectores": [{"codInspector": 44, "nombres": "Miguel", "apellidos": "Paz Sánchez", "rol": "Inspector técnico"}, {"codInspector": 57, "nombres": "Manuel", "apellidos": "Mamani Torres", "rol": "Líder de inspección"}, {"codInspector": 58, "nombres": "Mario", "apellidos": "Rojas Cabrera", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 98, "serie": "CIL-2017-00098", "resultado": "Conforme", "pesoVerificado": 13.9}, {"codCilindro": 103, "serie": "CIL-2018-00103", "resultado": "Conforme", "pesoVerificado": 14.25}, {"codCilindro": 228, "serie": "CIL-2024-00228", "resultado": "Observado", "pesoVerificado": 13.9}], "observaciones": [{"codObservacion": 125, "codCilindro": 228, "serie": "CIL-2024-00228", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-07-13T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 119, "codUsuario": 79, "fechaSubsanacion": ISODate("2026-07-29T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 124, "nroActa": "ACTA-2026-0069", "fechaInspeccion": ISODate("2026-07-14T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 84, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 67, "razonSocial": "Grupo Libertad S.A.C.", "codOsinergmin": "PE-GLP-0067"}, "inspectores": [{"codInspector": 14, "nombres": "Hugo", "apellidos": "Rojas Apaza", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia sin simulacros registrados"}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 20, "serie": "CIL-2023-00020", "resultado": "Conforme", "pesoVerificado": 14.2}, {"codCilindro": 82, "serie": "CIL-2014-00082", "resultado": "Conforme", "pesoVerificado": 24.79}], "observaciones": [], "infracciones": [{"codInfraccion": 68, "fechaInfraccion": ISODate("2026-07-14T00:00:00Z"), "tipo": {"codTipoInfraccion": 9, "nombre": "Operar sin plan de contingencia", "multaUIT": 20.0, "gravedad": {"codNivelGravedad": 9, "nombre": "Crítica"}}, "sanciones": [{"codSancion": 53, "monto": 110000.0, "nroResolucion": "RES-2026-0041", "fechaResolucion": ISODate("2026-09-03T00:00:00Z"), "estado": "Apelada"}]}]},
  {"_id": 125, "nroActa": "ACTA-2026-0070", "fechaInspeccion": ISODate("2026-07-17T00:00:00Z"), "horaInspeccion": "08:00:00", "cantidadCilindros": 539, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L.", "codOsinergmin": "PE-GLP-0042"}, "inspectores": [{"codInspector": 25, "nombres": "Elena", "apellidos": "Montes Cruz", "rol": "Observador"}, {"codInspector": 28, "nombres": "Sandra", "apellidos": "Tito Herrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Parcial", "observacion": "Estiba en altura mayor a la permitida en un sector"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 3, "serie": "CIL-2018-00003", "resultado": "Conforme", "pesoVerificado": 14.5}, {"codCilindro": 23, "serie": "CIL-2022-00023", "resultado": "Observado", "pesoVerificado": 77.85}, {"codCilindro": 109, "serie": "CIL-2019-00109", "resultado": "Observado", "pesoVerificado": null}, {"codCilindro": 182, "serie": "CIL-2016-00182", "resultado": "Conforme", "pesoVerificado": 24.51}, {"codCilindro": 203, "serie": "CIL-2021-00203", "resultado": "Conforme", "pesoVerificado": 24.53}], "observaciones": [{"codObservacion": 126, "codCilindro": 23, "serie": "CIL-2022-00023", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-07-17T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-16T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 120, "codUsuario": 42, "fechaSubsanacion": ISODate("2026-08-17T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 127, "codCilindro": 109, "serie": "CIL-2019-00109", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-07-17T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-16T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 121, "codUsuario": 42, "fechaSubsanacion": ISODate("2026-08-25T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 69, "fechaInfraccion": ISODate("2026-07-17T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 54, "monto": 19250.0, "nroResolucion": "RES-2026-0042", "fechaResolucion": ISODate("2026-09-27T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 126, "nroActa": "ACTA-2026-0071", "fechaInspeccion": ISODate("2026-07-23T00:00:00Z"), "horaInspeccion": "11:00:00", "cantidadCilindros": 64, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 8, "razonSocial": "Envasadora Central S.A.C.", "codOsinergmin": "PE-GLP-0008"}, "inspectores": [{"codInspector": 16, "nombres": "Edwin", "apellidos": "Arévalo Mendoza", "rol": "Inspector técnico"}, {"codInspector": 39, "nombres": "Patricia", "apellidos": "Cabrera Soto", "rol": "Líder de inspección"}, {"codInspector": 56, "nombres": "Natalia", "apellidos": "Mendoza Herrera", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "No cumple", "observacion": "Balanza con desviación fuera de tolerancia"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 101, "serie": "CIL-2021-00101", "resultado": "Conforme", "pesoVerificado": 82.19}, {"codCilindro": 106, "serie": "CIL-2019-00106", "resultado": "Conforme", "pesoVerificado": 81.61}], "observaciones": [], "infracciones": [{"codInfraccion": 70, "fechaInfraccion": ISODate("2026-07-23T00:00:00Z"), "tipo": {"codTipoInfraccion": 5, "nombre": "Balanza descalibrada", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 55, "monto": 22000.0, "nroResolucion": "RES-2026-0039", "fechaResolucion": ISODate("2026-08-25T00:00:00Z"), "estado": "Pagada"}]}]},
  {"_id": 127, "nroActa": "ACTA-2026-0072", "fechaInspeccion": ISODate("2026-07-28T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 256, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 30, "razonSocial": "Envasadora del Sol S.A.C.", "codOsinergmin": "PE-GLP-0030"}, "inspectores": [{"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 170, "serie": "CIL-2015-00170", "resultado": "Conforme", "pesoVerificado": 24.72}, {"codCilindro": 279, "serie": "CIL-2022-00279", "resultado": "Observado", "pesoVerificado": 32.53}], "observaciones": [{"codObservacion": 128, "codCilindro": 279, "serie": "CIL-2022-00279", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-07-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 63, "fechaInmovilizacion": ISODate("2026-07-28T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0038", "fechaLevantamiento": ISODate("2026-08-08T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 122, "codUsuario": 30, "fechaSubsanacion": ISODate("2026-08-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 128, "nroActa": "ACTA-2026-0073", "fechaInspeccion": ISODate("2026-07-28T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 283, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 99, "razonSocial": "GLP San Cristóbal S.R.L.", "codOsinergmin": "PE-GLP-0099"}, "inspectores": [{"codInspector": 12, "nombres": "Jorge", "apellidos": "Castañeda Vera", "rol": "Inspector técnico"}, {"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 32, "serie": "CIL-2012-00032", "resultado": "Conforme", "pesoVerificado": 24.76}, {"codCilindro": 93, "serie": "CIL-2018-00093", "resultado": "Conforme", "pesoVerificado": 24.78}, {"codCilindro": 134, "serie": "CIL-2022-00134", "resultado": "Observado", "pesoVerificado": 24.89}], "observaciones": [{"codObservacion": 129, "codCilindro": 134, "serie": "CIL-2022-00134", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-07-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 123, "codUsuario": 99, "fechaSubsanacion": ISODate("2026-08-07T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 129, "nroActa": "ACTA-2026-0074", "fechaInspeccion": ISODate("2026-08-07T00:00:00Z"), "horaInspeccion": "16:15:00", "cantidadCilindros": 314, "resultado": "Conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 42, "razonSocial": "GLP Progreso E.I.R.L.", "codOsinergmin": "PE-GLP-0042"}, "inspectores": [{"codInspector": 25, "nombres": "Elena", "apellidos": "Montes Cruz", "rol": "Inspector de apoyo"}, {"codInspector": 62, "nombres": "Mario", "apellidos": "Ferreyra Sandoval", "rol": "Líder de inspección"}, {"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 3, "serie": "CIL-2018-00003", "resultado": "Conforme", "pesoVerificado": 14.51}, {"codCilindro": 109, "serie": "CIL-2019-00109", "resultado": "Conforme", "pesoVerificado": 25.13}, {"codCilindro": 153, "serie": "CIL-2019-00153", "resultado": "Conforme", "pesoVerificado": 25.08}, {"codCilindro": 182, "serie": "CIL-2016-00182", "resultado": "Conforme", "pesoVerificado": 24.53}], "observaciones": [], "infracciones": []},
  {"_id": 130, "nroActa": "ACTA-2026-0075", "fechaInspeccion": ISODate("2026-08-14T00:00:00Z"), "horaInspeccion": "08:15:00", "cantidadCilindros": 59, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 7, "nombre": "Post-sanción"}, "planta": {"codPlan": 43, "razonSocial": "GLP Central E.I.R.L.", "codOsinergmin": "PE-GLP-0043"}, "inspectores": [{"codInspector": 12, "nombres": "Jorge", "apellidos": "Castañeda Vera", "rol": "Observador"}, {"codInspector": 32, "nombres": "Álvaro", "apellidos": "Salcedo Ayala", "rol": "Líder de inspección"}, {"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Ventanas de ventilación obstruidas por cilindros"}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Residuos y grasa acumulados en el área de llenado"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 164, "serie": "CIL-2024-00164", "resultado": "Conforme", "pesoVerificado": 32.43}, {"codCilindro": 165, "serie": "CIL-2022-00165", "resultado": "Conforme", "pesoVerificado": 82.2}], "observaciones": [], "infracciones": [{"codInfraccion": 71, "fechaInfraccion": ISODate("2026-08-14T00:00:00Z"), "tipo": {"codTipoInfraccion": 12, "nombre": "Ventilación inadecuada del almacén", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 131, "nroActa": "ACTA-2026-0076", "fechaInspeccion": ISODate("2026-08-14T00:00:00Z"), "horaInspeccion": "14:00:00", "cantidadCilindros": 69, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 96, "razonSocial": "Inversiones Santa Rosa S.A.C.", "codOsinergmin": "PE-GLP-0096"}, "inspectores": [{"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Líder de inspección"}, {"codInspector": 84, "nombres": "Raúl", "apellidos": "Paz Vega", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Detectores de gas sin calibración"}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 66, "serie": "CIL-2020-00066", "resultado": "Conforme", "pesoVerificado": 32.79}, {"codCilindro": 143, "serie": "CIL-2023-00143", "resultado": "Rechazado", "pesoVerificado": 32.32}, {"codCilindro": 293, "serie": "CIL-2020-00293", "resultado": "Conforme", "pesoVerificado": 14.19}], "observaciones": [{"codObservacion": 130, "codCilindro": 143, "serie": "CIL-2023-00143", "falla": {"codFalla": 20, "nombreFalla": "Base corroída", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Dar de baja el cilindro de forma definitiva", "Reemplazar el cilindro por corrosión en la base"]}, "fechaObservacion": ISODate("2026-08-14T00:00:00Z"), "plazoSubsanacion": ISODate("2026-08-24T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 64, "fechaInmovilizacion": ISODate("2026-08-14T00:00:00Z"), "motivo": "Base corroída", "nroPrecinto": "PRE-2026-0039", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 124, "codUsuario": 96, "fechaSubsanacion": ISODate("2026-08-19T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 72, "fechaInfraccion": ISODate("2026-08-14T00:00:00Z"), "tipo": {"codTipoInfraccion": 19, "nombre": "Detectores de gas inoperantes", "multaUIT": 8.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}]},
  {"_id": 132, "nroActa": "ACTA-2026-0077", "fechaInspeccion": ISODate("2026-08-14T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 61, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 88, "razonSocial": "Gas Central S.A.C.", "codOsinergmin": "PE-GLP-0088"}, "inspectores": [{"codInspector": 56, "nombres": "Natalia", "apellidos": "Mendoza Herrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 74, "serie": "CIL-2013-00074", "resultado": "Observado", "pesoVerificado": 13.93}, {"codCilindro": 138, "serie": "CIL-2025-00138", "resultado": "Conforme", "pesoVerificado": 24.73}, {"codCilindro": 239, "serie": "CIL-2025-00239", "resultado": "Conforme", "pesoVerificado": 81.91}], "observaciones": [{"codObservacion": 131, "codCilindro": 74, "serie": "CIL-2013-00074", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-08-14T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-13T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 125, "codUsuario": 88, "fechaSubsanacion": ISODate("2026-09-21T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": []},
  {"_id": 133, "nroActa": "ACTA-2026-0078", "fechaInspeccion": ISODate("2026-08-18T00:00:00Z"), "horaInspeccion": "09:15:00", "cantidadCilindros": 22, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 21, "razonSocial": "Multigas del Sol S.A.C.", "codOsinergmin": "PE-GLP-0021"}, "inspectores": [{"codInspector": 35, "nombres": "Claudia", "apellidos": "Díaz Fernández", "rol": "Líder de inspección"}, {"codInspector": 87, "nombres": "Rocío", "apellidos": "Castañeda Medina", "rol": "Observador"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 61, "serie": "CIL-2014-00061", "resultado": "Observado", "pesoVerificado": 81.74}, {"codCilindro": 136, "serie": "CIL-2015-00136", "resultado": "Conforme", "pesoVerificado": 24.78}], "observaciones": [{"codObservacion": 132, "codCilindro": 61, "serie": "CIL-2014-00061", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-08-18T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-02T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 65, "fechaInmovilizacion": ISODate("2026-08-18T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0040", "fechaLevantamiento": ISODate("2026-08-30T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 126, "codUsuario": 21, "fechaSubsanacion": ISODate("2026-08-28T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 73, "fechaInfraccion": ISODate("2026-08-18T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 134, "nroActa": "ACTA-2026-0079", "fechaInspeccion": ISODate("2026-08-21T00:00:00Z"), "horaInspeccion": "11:45:00", "cantidadCilindros": 53, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 57, "razonSocial": "GLP Valle Verde S.A.C.", "codOsinergmin": "PE-GLP-0057"}, "inspectores": [{"codInspector": 52, "nombres": "Óscar", "apellidos": "Cabrera Pinedo", "rol": "Inspector de apoyo"}, {"codInspector": 76, "nombres": "Luz", "apellidos": "Rivas Reyes", "rol": "Inspector técnico"}, {"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Vía de evacuación sin señalización ni iluminación"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 148, "serie": "CIL-2024-00148", "resultado": "Conforme", "pesoVerificado": 24.82}, {"codCilindro": 230, "serie": "CIL-2018-00230", "resultado": "Observado", "pesoVerificado": 32.73}], "observaciones": [{"codObservacion": 133, "codCilindro": 230, "serie": "CIL-2018-00230", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-08-21T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-05T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 66, "fechaInmovilizacion": ISODate("2026-08-21T00:00:00Z"), "motivo": "Collarín dañado", "nroPrecinto": "PRE-2026-0041", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 127, "codUsuario": 57, "fechaSubsanacion": ISODate("2026-09-04T00:00:00Z"), "resultado": null}]}], "infracciones": [{"codInfraccion": 74, "fechaInfraccion": ISODate("2026-08-21T00:00:00Z"), "tipo": {"codTipoInfraccion": 20, "nombre": "Vías de evacuación obstruidas", "multaUIT": 4.0, "gravedad": {"codNivelGravedad": 5, "nombre": "Significativa"}}, "sanciones": [{"codSancion": 56, "monto": 22000.0, "nroResolucion": "RES-2026-0045", "fechaResolucion": ISODate("2026-11-03T00:00:00Z"), "estado": "Pendiente"}]}]},
  {"_id": 135, "nroActa": "ACTA-2026-0080", "fechaInspeccion": ISODate("2026-08-25T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 92, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 27, "razonSocial": "GLP Villa Hermosa S.A.", "codOsinergmin": "PE-GLP-0027"}, "inspectores": [{"codInspector": 48, "nombres": "Marta", "apellidos": "Cuba Cárdenas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Plan de contingencia sin simulacros registrados"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "No cumple", "observacion": "Pararrayos sin certificación"}], "cilindrosVerificados": [{"codCilindro": 127, "serie": "CIL-2016-00127", "resultado": "Observado", "pesoVerificado": 81.98}, {"codCilindro": 204, "serie": "CIL-2022-00204", "resultado": "Observado", "pesoVerificado": 25.86}], "observaciones": [{"codObservacion": 134, "codCilindro": 127, "serie": "CIL-2016-00127", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-08-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-09T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 67, "fechaInmovilizacion": ISODate("2026-08-25T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0042", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 128, "codUsuario": 27, "fechaSubsanacion": ISODate("2026-09-11T00:00:00Z"), "resultado": null}]}, {"codObservacion": 135, "codCilindro": 204, "serie": "CIL-2022-00204", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-08-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-24T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 129, "codUsuario": 27, "fechaSubsanacion": ISODate("2026-09-08T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 75, "fechaInfraccion": ISODate("2026-08-25T00:00:00Z"), "tipo": {"codTipoInfraccion": 9, "nombre": "Operar sin plan de contingencia", "multaUIT": 20.0, "gravedad": {"codNivelGravedad": 9, "nombre": "Crítica"}}, "sanciones": [{"codSancion": 57, "monto": 110000.0, "nroResolucion": "RES-2026-0046", "fechaResolucion": ISODate("2026-11-03T00:00:00Z"), "estado": "Pendiente"}]}, {"codInfraccion": 76, "fechaInfraccion": ISODate("2026-08-25T00:00:00Z"), "tipo": {"codTipoInfraccion": 18, "nombre": "Falta de puesta a tierra", "multaUIT": 6.0, "gravedad": {"codNivelGravedad": 6, "nombre": "Grave"}}, "sanciones": []}, {"codInfraccion": 77, "fechaInfraccion": ISODate("2026-08-25T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 136, "nroActa": "ACTA-2026-0081", "fechaInspeccion": ISODate("2026-08-25T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 138, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 87, "razonSocial": "Grupo Libertad E.I.R.L.", "codOsinergmin": "PE-GLP-0087"}, "inspectores": [{"codInspector": 5, "nombres": "Carmen", "apellidos": "Ponce Ocampo", "rol": "Observador"}, {"codInspector": 15, "nombres": "Sandra", "apellidos": "Cáceres Gómez", "rol": "Líder de inspección"}, {"codInspector": 98, "nombres": "Gladys", "apellidos": "Castañeda Chunga", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Orden y limpieza mejorable en patio de maniobras"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 75, "serie": "CIL-2023-00075", "resultado": "Observado", "pesoVerificado": 81.98}, {"codCilindro": 191, "serie": "CIL-2021-00191", "resultado": "Observado", "pesoVerificado": 24.89}, {"codCilindro": 197, "serie": "CIL-2015-00197", "resultado": "Conforme", "pesoVerificado": 14.26}], "observaciones": [{"codObservacion": 136, "codCilindro": 191, "serie": "CIL-2021-00191", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-08-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-09T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 130, "codUsuario": 87, "fechaSubsanacion": ISODate("2026-09-19T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 137, "codCilindro": 75, "serie": "CIL-2023-00075", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-08-25T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-09T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 131, "codUsuario": 87, "fechaSubsanacion": ISODate("2026-09-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 78, "fechaInfraccion": ISODate("2026-08-25T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 137, "nroActa": "ACTA-2026-0082", "fechaInspeccion": ISODate("2026-08-26T00:00:00Z"), "horaInspeccion": "09:45:00", "cantidadCilindros": 172, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 6, "nombre": "Inopinada"}, "planta": {"codPlan": 97, "razonSocial": "Gas Los Andes S.A.C.", "codOsinergmin": "PE-GLP-0097"}, "inspectores": [{"codInspector": 42, "nombres": "Luz", "apellidos": "Mejía Rojas", "rol": "Inspector de apoyo"}, {"codInspector": 52, "nombres": "Óscar", "apellidos": "Cabrera Pinedo", "rol": "Líder de inspección"}, {"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Observador"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 12, "serie": "CIL-2019-00012", "resultado": "Observado", "pesoVerificado": 14.57}, {"codCilindro": 159, "serie": "CIL-2023-00159", "resultado": "Observado", "pesoVerificado": 13.93}], "observaciones": [{"codObservacion": 138, "codCilindro": 159, "serie": "CIL-2023-00159", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-08-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 68, "fechaInmovilizacion": ISODate("2026-08-26T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0043", "fechaLevantamiento": ISODate("2026-08-30T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 132, "codUsuario": 97, "fechaSubsanacion": ISODate("2026-08-28T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 139, "codCilindro": 12, "serie": "CIL-2019-00012", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-08-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-10T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 69, "fechaInmovilizacion": ISODate("2026-08-26T00:00:00Z"), "motivo": "Abolladura fuera de tolerancia", "nroPrecinto": "PRE-2026-0044", "fechaLevantamiento": ISODate("2026-09-11T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 133, "codUsuario": 97, "fechaSubsanacion": ISODate("2026-09-10T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 138, "nroActa": "ACTA-2026-0083", "fechaInspeccion": ISODate("2026-08-28T00:00:00Z"), "horaInspeccion": "10:00:00", "cantidadCilindros": 220, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 44, "razonSocial": "Corporación Santa Rosa S.A.C.", "codOsinergmin": "PE-GLP-0044"}, "inspectores": [{"codInspector": 21, "nombres": "Juan", "apellidos": "Paredes Rueda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 30, "serie": "CIL-2025-00030", "resultado": "Observado", "pesoVerificado": 25.17}, {"codCilindro": 78, "serie": "CIL-2023-00078", "resultado": "Conforme", "pesoVerificado": 14.5}], "observaciones": [{"codObservacion": 140, "codCilindro": 30, "serie": "CIL-2025-00030", "falla": {"codFalla": 12, "nombreFalla": "Pintura deteriorada", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Repintar el cilindro con los colores y marcas reglamentarios"]}, "fechaObservacion": ISODate("2026-08-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-27T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 134, "codUsuario": 44, "fechaSubsanacion": ISODate("2026-09-05T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 139, "nroActa": "ACTA-2026-0084", "fechaInspeccion": ISODate("2026-08-28T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 356, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0089"}, "inspectores": [{"codInspector": 3, "nombres": "Sandra", "apellidos": "Espinoza Salcedo", "rol": "Líder de inspección"}, {"codInspector": 83, "nombres": "Luz", "apellidos": "Rodríguez Arévalo", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 209, "serie": "CIL-2018-00209", "resultado": "Observado", "pesoVerificado": 24.89}, {"codCilindro": 287, "serie": "CIL-2022-00287", "resultado": "Conforme", "pesoVerificado": 24.85}], "observaciones": [{"codObservacion": 141, "codCilindro": 209, "serie": "CIL-2018-00209", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-08-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-12T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 70, "fechaInmovilizacion": ISODate("2026-08-28T00:00:00Z"), "motivo": "Collarín dañado", "nroPrecinto": "PRE-2026-0045", "fechaLevantamiento": ISODate("2026-09-03T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 135, "codUsuario": 89, "fechaSubsanacion": ISODate("2026-08-31T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 140, "nroActa": "ACTA-2026-0085", "fechaInspeccion": ISODate("2026-08-31T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 132, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 10, "nombre": "Auditoría de seguridad"}, "planta": {"codPlan": 40, "razonSocial": "Petrogas Lima Sur S.A.C.", "codOsinergmin": "PE-GLP-0040"}, "inspectores": [{"codInspector": 2, "nombres": "Jorge", "apellidos": "Ponce Ugarte", "rol": "Observador"}, {"codInspector": 21, "nombres": "Juan", "apellidos": "Paredes Rueda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No cumple", "observacion": "Ventilación insuficiente en zona de almacenamiento"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 199, "serie": "CIL-2018-00199", "resultado": "Conforme", "pesoVerificado": 25.08}, {"codCilindro": 272, "serie": "CIL-2017-00272", "resultado": "Observado", "pesoVerificado": 25.15}], "observaciones": [{"codObservacion": 142, "codCilindro": 272, "serie": "CIL-2017-00272", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-08-31T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-15T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 136, "codUsuario": 40, "fechaSubsanacion": ISODate("2026-09-18T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 79, "fechaInfraccion": ISODate("2026-08-31T00:00:00Z"), "tipo": {"codTipoInfraccion": 12, "nombre": "Ventilación inadecuada del almacén", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": [{"codSancion": 58, "monto": 16500.0, "nroResolucion": "RES-2026-0043", "fechaResolucion": ISODate("2026-10-12T00:00:00Z"), "estado": "Pagada"}]}, {"codInfraccion": 80, "fechaInfraccion": ISODate("2026-08-31T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 141, "nroActa": "ACTA-2026-0086", "fechaInspeccion": ISODate("2026-09-04T00:00:00Z"), "horaInspeccion": "12:45:00", "cantidadCilindros": 141, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 11, "razonSocial": "Grupo Central S.A.C.", "codOsinergmin": "PE-GLP-0011"}, "inspectores": [{"codInspector": 31, "nombres": "Javier", "apellidos": "Soto Ferreyra", "rol": "Inspector de apoyo"}, {"codInspector": 75, "nombres": "Luis", "apellidos": "Castillo Ponce", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Señalización incompleta en almacén"}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Parcial", "observacion": "Luminaria sin protección en un ambiente"}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 151, "serie": "CIL-2021-00151", "resultado": "Conforme", "pesoVerificado": 24.79}, {"codCilindro": 163, "serie": "CIL-2017-00163", "resultado": "Conforme", "pesoVerificado": 13.83}, {"codCilindro": 200, "serie": "CIL-2017-00200", "resultado": "Conforme", "pesoVerificado": 24.65}], "observaciones": [], "infracciones": []},
  {"_id": 142, "nroActa": "ACTA-2026-0087", "fechaInspeccion": ISODate("2026-09-07T00:00:00Z"), "horaInspeccion": "11:30:00", "cantidadCilindros": 130, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 76, "razonSocial": "Inversiones Horizonte S.A.", "codOsinergmin": "PE-GLP-0076"}, "inspectores": [{"codInspector": 93, "nombres": "Víctor", "apellidos": "Reyes Zapata", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Mantenimiento de bomba sin registro del último año"}], "cilindrosVerificados": [{"codCilindro": 40, "serie": "CIL-2010-00040", "resultado": "Rechazado", "pesoVerificado": 24.75}, {"codCilindro": 47, "serie": "CIL-2016-00047", "resultado": "Conforme", "pesoVerificado": 32.61}, {"codCilindro": 115, "serie": "CIL-2025-00115", "resultado": "Rechazado", "pesoVerificado": 24.83}], "observaciones": [{"codObservacion": 143, "codCilindro": 115, "serie": "CIL-2025-00115", "falla": {"codFalla": 1, "nombreFalla": "Fuga en válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-09-07T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-14T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 71, "fechaInmovilizacion": ISODate("2026-09-07T00:00:00Z"), "motivo": "Fuga de gas en válvula", "nroPrecinto": "PRE-2026-0046", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 137, "codUsuario": 76, "fechaSubsanacion": ISODate("2026-09-16T00:00:00Z"), "resultado": "Rechazada"}]}, {"codObservacion": 144, "codCilindro": 40, "serie": "CIL-2010-00040", "falla": {"codFalla": 16, "nombreFalla": "Ranuras o rayaduras profundas", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Esmerilar y medir espesor; dar de baja si es menor al mínimo"]}, "fechaObservacion": ISODate("2026-09-07T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-17T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 72, "fechaInmovilizacion": ISODate("2026-09-07T00:00:00Z"), "motivo": "Daño profundo en el casco", "nroPrecinto": "PRE-2026-0047", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 138, "codUsuario": 76, "fechaSubsanacion": ISODate("2026-09-21T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 81, "fechaInfraccion": ISODate("2026-09-07T00:00:00Z"), "tipo": {"codTipoInfraccion": 17, "nombre": "Falta de registro de mantenimiento", "multaUIT": 1.0, "gravedad": {"codNivelGravedad": 2, "nombre": "Menor"}}, "sanciones": []}]},
  {"_id": 143, "nroActa": "ACTA-2026-0088", "fechaInspeccion": ISODate("2026-09-07T00:00:00Z"), "horaInspeccion": "12:00:00", "cantidadCilindros": 316, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 89, "razonSocial": "Petrogas Sierra Verde S.R.L.", "codOsinergmin": "PE-GLP-0089"}, "inspectores": [{"codInspector": 43, "nombres": "Gladys", "apellidos": "Ramírez Yupanqui", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Parcial", "observacion": "EPP incompleto en un operario"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}], "cilindrosVerificados": [{"codCilindro": 22, "serie": "CIL-2020-00022", "resultado": "Conforme", "pesoVerificado": 81.9}, {"codCilindro": 116, "serie": "CIL-2022-00116", "resultado": "Conforme", "pesoVerificado": 24.66}, {"codCilindro": 174, "serie": "CIL-2023-00174", "resultado": "Conforme", "pesoVerificado": 14.43}, {"codCilindro": 209, "serie": "CIL-2018-00209", "resultado": "Observado", "pesoVerificado": 24.96}, {"codCilindro": 287, "serie": "CIL-2022-00287", "resultado": "Conforme", "pesoVerificado": 25.04}], "observaciones": [{"codObservacion": 145, "codCilindro": 209, "serie": "CIL-2018-00209", "falla": {"codFalla": 3, "nombreFalla": "Abolladura", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-09-07T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-22T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 139, "codUsuario": 89, "fechaSubsanacion": ISODate("2026-09-21T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 144, "nroActa": "ACTA-2026-0089", "fechaInspeccion": ISODate("2026-09-09T00:00:00Z"), "horaInspeccion": "09:00:00", "cantidadCilindros": 163, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 72, "razonSocial": "Distribuidora Oriente S.A.C.", "codOsinergmin": "PE-GLP-0072"}, "inspectores": [{"codInspector": 5, "nombres": "Carmen", "apellidos": "Ponce Ocampo", "rol": "Líder de inspección"}, {"codInspector": 6, "nombres": "Patricia", "apellidos": "Díaz Villanueva", "rol": "Inspector de apoyo"}, {"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Plan vigente pero sin actualización de contactos"}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 25, "serie": "CIL-2015-00025", "resultado": "Conforme", "pesoVerificado": 32.81}, {"codCilindro": 50, "serie": "CIL-2017-00050", "resultado": "Rechazado", "pesoVerificado": 84.59}, {"codCilindro": 81, "serie": "CIL-2020-00081", "resultado": "Conforme", "pesoVerificado": 82.08}, {"codCilindro": 192, "serie": "CIL-2019-00192", "resultado": "Rechazado", "pesoVerificado": 82.11}], "observaciones": [{"codObservacion": 146, "codCilindro": 192, "serie": "CIL-2019-00192", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-09-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-19T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 73, "fechaInmovilizacion": ISODate("2026-09-09T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0048", "fechaLevantamiento": ISODate("2026-09-15T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 140, "codUsuario": 72, "fechaSubsanacion": ISODate("2026-09-15T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 147, "codCilindro": 50, "serie": "CIL-2017-00050", "falla": {"codFalla": 10, "nombreFalla": "Sobrellenado", "riesgo": {"codNivelRiesgo": 9, "nombreRiesgo": "Inminente"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Capacitar al personal en procedimientos de llenado seguro"]}, "fechaObservacion": ISODate("2026-09-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-16T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 74, "fechaInmovilizacion": ISODate("2026-09-09T00:00:00Z"), "motivo": "Sobrellenado del cilindro", "nroPrecinto": "PRE-2026-0049", "fechaLevantamiento": ISODate("2026-09-12T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 141, "codUsuario": 72, "fechaSubsanacion": ISODate("2026-09-11T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 145, "nroActa": "ACTA-2026-0090", "fechaInspeccion": ISODate("2026-09-11T00:00:00Z"), "horaInspeccion": "12:15:00", "cantidadCilindros": 44, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 13, "razonSocial": "Distribuidora Volcán E.I.R.L.", "codOsinergmin": "PE-GLP-0013"}, "inspectores": [{"codInspector": 77, "nombres": "Gladys", "apellidos": "Arce Condori", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 16, "serie": "CIL-2019-00016", "resultado": "Observado", "pesoVerificado": 24.72}, {"codCilindro": 215, "serie": "CIL-2016-00215", "resultado": "Conforme", "pesoVerificado": 24.58}], "observaciones": [{"codObservacion": 148, "codCilindro": 16, "serie": "CIL-2019-00016", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-09-11T00:00:00Z"), "plazoSubsanacion": ISODate("2026-09-26T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 75, "fechaInmovilizacion": ISODate("2026-09-11T00:00:00Z"), "motivo": "Prueba hidrostática vencida", "nroPrecinto": "PRE-2026-0050", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 142, "codUsuario": 13, "fechaSubsanacion": ISODate("2026-10-02T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 82, "fechaInfraccion": ISODate("2026-09-11T00:00:00Z"), "tipo": {"codTipoInfraccion": 4, "nombre": "Cilindros sin prueba hidrostática", "multaUIT": 3.0, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 146, "nroActa": "ACTA-2026-0091", "fechaInspeccion": ISODate("2026-09-22T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 246, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 75, "razonSocial": "GLP Rímac S.A.C.", "codOsinergmin": "PE-GLP-0075"}, "inspectores": [{"codInspector": 58, "nombres": "Mario", "apellidos": "Rojas Cabrera", "rol": "Líder de inspección"}, {"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 24, "serie": "CIL-2023-00024", "resultado": "Conforme", "pesoVerificado": 82.38}, {"codCilindro": 212, "serie": "CIL-2016-00212", "resultado": "Conforme", "pesoVerificado": 24.59}, {"codCilindro": 243, "serie": "CIL-2017-00243", "resultado": "Observado", "pesoVerificado": 25.72}], "observaciones": [{"codObservacion": 149, "codCilindro": 243, "serie": "CIL-2017-00243", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-09-22T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-22T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 143, "codUsuario": 75, "fechaSubsanacion": ISODate("2026-10-06T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 147, "nroActa": "ACTA-2026-0092", "fechaInspeccion": ISODate("2026-09-28T00:00:00Z"), "horaInspeccion": "08:45:00", "cantidadCilindros": 288, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 57, "razonSocial": "GLP Valle Verde S.A.C.", "codOsinergmin": "PE-GLP-0057"}, "inspectores": [{"codInspector": 7, "nombres": "Marco", "apellidos": "Prado Ramírez", "rol": "Líder de inspección"}, {"codInspector": 40, "nombres": "Luz", "apellidos": "Chunga Cáceres", "rol": "Inspector de apoyo"}, {"codInspector": 81, "nombres": "Luz", "apellidos": "Zapata Quispe", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "No cumple", "observacion": "Operarios sin casco y lentes de seguridad"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 148, "serie": "CIL-2024-00148", "resultado": "Rechazado", "pesoVerificado": 24.75}, {"codCilindro": 230, "serie": "CIL-2018-00230", "resultado": "Observado", "pesoVerificado": 31.01}], "observaciones": [{"codObservacion": 150, "codCilindro": 148, "serie": "CIL-2024-00148", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-09-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-08T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 76, "fechaInmovilizacion": ISODate("2026-09-28T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0051", "fechaLevantamiento": ISODate("2026-09-29T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 144, "codUsuario": 57, "fechaSubsanacion": ISODate("2026-09-29T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 151, "codCilindro": 230, "serie": "CIL-2018-00230", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-09-28T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-28T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 145, "codUsuario": 57, "fechaSubsanacion": ISODate("2026-11-03T00:00:00Z"), "resultado": "Rechazada"}]}], "infracciones": [{"codInfraccion": 83, "fechaInfraccion": ISODate("2026-09-28T00:00:00Z"), "tipo": {"codTipoInfraccion": 15, "nombre": "Falta de equipo de protección personal", "multaUIT": 1.5, "gravedad": {"codNivelGravedad": 3, "nombre": "Moderada"}}, "sanciones": [{"codSancion": 59, "monto": 8250.0, "nroResolucion": "RES-2026-0044", "fechaResolucion": ISODate("2026-11-01T00:00:00Z"), "estado": "Pendiente"}]}, {"codInfraccion": 84, "fechaInfraccion": ISODate("2026-09-28T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 148, "nroActa": "ACTA-2026-0093", "fechaInspeccion": ISODate("2026-09-30T00:00:00Z"), "horaInspeccion": "15:45:00", "cantidadCilindros": 140, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 9, "nombre": "Previa a licencia"}, "planta": {"codPlan": 35, "razonSocial": "Distribuidora Callao S.A.C.", "codOsinergmin": "PE-GLP-0035"}, "inspectores": [{"codInspector": 13, "nombres": "Jorge", "apellidos": "León Montes", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Un detector con calibración vencida"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 1, "serie": "CIL-2022-00001", "resultado": "Conforme", "pesoVerificado": 82.17}, {"codCilindro": 7, "serie": "CIL-2023-00007", "resultado": "Rechazado", "pesoVerificado": 32.16}, {"codCilindro": 71, "serie": "CIL-2020-00071", "resultado": "Observado", "pesoVerificado": 82.3}, {"codCilindro": 111, "serie": "CIL-2014-00111", "resultado": "Observado", "pesoVerificado": 32.94}], "observaciones": [{"codObservacion": 152, "codCilindro": 7, "serie": "CIL-2023-00007", "falla": {"codFalla": 17, "nombreFalla": "Fuga en rosca de válvula", "riesgo": {"codNivelRiesgo": 8, "nombreRiesgo": "Crítico"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Reemplazar el sello o empaque de la rosca de la válvula"]}, "fechaObservacion": ISODate("2026-09-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-07T00:00:00Z"), "estado": "Vencida", "inmovilizaciones": [{"codInmovilizacion": 77, "fechaInmovilizacion": ISODate("2026-09-30T00:00:00Z"), "motivo": "Fuga en rosca de la válvula", "nroPrecinto": "PRE-2026-0052", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": []}, {"codObservacion": 153, "codCilindro": 111, "serie": "CIL-2014-00111", "falla": {"codFalla": 11, "nombreFalla": "Collarín dañado o ausente", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Reemplazar el collarín protector de la válvula"]}, "fechaObservacion": ISODate("2026-09-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-15T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 78, "fechaInmovilizacion": ISODate("2026-09-30T00:00:00Z"), "motivo": "Collarín dañado", "nroPrecinto": "PRE-2026-0053", "fechaLevantamiento": ISODate("2026-10-05T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 146, "codUsuario": 35, "fechaSubsanacion": ISODate("2026-10-03T00:00:00Z"), "resultado": "Aprobada"}]}, {"codObservacion": 154, "codCilindro": 71, "serie": "CIL-2020-00071", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-09-30T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-30T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 147, "codUsuario": 35, "fechaSubsanacion": ISODate("2026-10-21T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 149, "nroActa": "ACTA-2026-0094", "fechaInspeccion": ISODate("2026-10-07T00:00:00Z"), "horaInspeccion": "12:15:00", "cantidadCilindros": 121, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 4, "nombre": "Por denuncia"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C.", "codOsinergmin": "PE-GLP-0080"}, "inspectores": [{"codInspector": 38, "nombres": "Pedro", "apellidos": "Gómez Campos", "rol": "Inspector técnico"}, {"codInspector": 58, "nombres": "Mario", "apellidos": "Rojas Cabrera", "rol": "Líder de inspección"}, {"codInspector": 94, "nombres": "José", "apellidos": "Rivas Ortiz", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Parcial", "observacion": "Señalización incompleta en almacén"}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 118, "serie": "CIL-2021-00118", "resultado": "Conforme", "pesoVerificado": 24.63}, {"codCilindro": 157, "serie": "CIL-2024-00157", "resultado": "Rechazado", "pesoVerificado": 24.85}, {"codCilindro": 195, "serie": "CIL-2015-00195", "resultado": "Conforme", "pesoVerificado": 24.77}], "observaciones": [{"codObservacion": 155, "codCilindro": 157, "serie": "CIL-2024-00157", "falla": {"codFalla": 4, "nombreFalla": "Válvula defectuosa", "riesgo": {"codNivelRiesgo": 7, "nombreRiesgo": "Muy Alto"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro"]}, "fechaObservacion": ISODate("2026-10-07T00:00:00Z"), "plazoSubsanacion": ISODate("2026-10-17T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 79, "fechaInmovilizacion": ISODate("2026-10-07T00:00:00Z"), "motivo": "Válvula que no sella", "nroPrecinto": "PRE-2026-0054", "fechaLevantamiento": ISODate("2026-10-14T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 148, "codUsuario": 80, "fechaSubsanacion": ISODate("2026-10-14T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 150, "nroActa": "ACTA-2026-0095", "fechaInspeccion": ISODate("2026-10-22T00:00:00Z"), "horaInspeccion": "14:30:00", "cantidadCilindros": 484, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 90, "razonSocial": "GLP Los Andes S.A.", "codOsinergmin": "PE-GLP-0090"}, "inspectores": [{"codInspector": 96, "nombres": "Raúl", "apellidos": "Carrasco Rueda", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Extintores sin tarjeta de inspección mensual ni precinto"}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 27, "serie": "CIL-2025-00027", "resultado": "Conforme", "pesoVerificado": 24.73}, {"codCilindro": 85, "serie": "CIL-2015-00085", "resultado": "Observado", "pesoVerificado": 14.4}, {"codCilindro": 217, "serie": "CIL-2022-00217", "resultado": "Conforme", "pesoVerificado": 14.31}], "observaciones": [{"codObservacion": 156, "codCilindro": 85, "serie": "CIL-2015-00085", "falla": {"codFalla": 9, "nombreFalla": "Rosca dañada", "riesgo": {"codNivelRiesgo": 5, "nombreRiesgo": "Medio"}, "accionesRecomendadas": ["Reemplazar la válvula del cilindro", "Retirar el cilindro de circulación y enviarlo a mantenimiento"]}, "fechaObservacion": ISODate("2026-10-22T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-06T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [{"codInmovilizacion": 80, "fechaInmovilizacion": ISODate("2026-10-22T00:00:00Z"), "motivo": "Rosca dañada", "nroPrecinto": "PRE-2026-0055", "fechaLevantamiento": ISODate("2026-11-11T00:00:00Z"), "estado": "Levantada"}], "subsanaciones": [{"codSubsanacion": 149, "codUsuario": 90, "fechaSubsanacion": ISODate("2026-11-09T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": []},
  {"_id": 151, "nroActa": "ACTA-2026-0096", "fechaInspeccion": ISODate("2026-10-23T00:00:00Z"), "horaInspeccion": "10:30:00", "cantidadCilindros": 29, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 5, "razonSocial": "Multigas San Cristóbal S.A.C.", "codOsinergmin": "PE-GLP-0005"}, "inspectores": [{"codInspector": 61, "nombres": "Flor", "apellidos": "Ferreyra Zapata", "rol": "Observador"}, {"codInspector": 75, "nombres": "Luis", "apellidos": "Castillo Ponce", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Registros de mantenimiento incompletos"}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 76, "serie": "CIL-2021-00076", "resultado": "Conforme", "pesoVerificado": 82.07}, {"codCilindro": 207, "serie": "CIL-2014-00207", "resultado": "Conforme", "pesoVerificado": 81.68}], "observaciones": [], "infracciones": []},
  {"_id": 152, "nroActa": "ACTA-2026-0097", "fechaInspeccion": ISODate("2026-10-23T00:00:00Z"), "horaInspeccion": "10:45:00", "cantidadCilindros": 266, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 71, "razonSocial": "Corporación Oriente S.A.", "codOsinergmin": "PE-GLP-0071"}, "inspectores": [{"codInspector": 66, "nombres": "Claudia", "apellidos": "Dávila Dávila", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 9, "nombreCondicion": "Balanzas calibradas", "baseLegal": "NTP 350.021", "resultado": "Parcial", "observacion": "Certificado de calibración próximo a vencer"}, {"codCondicion": 10, "nombreCondicion": "Almacenamiento de cilindros", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 18, "serie": "CIL-2012-00018", "resultado": "Conforme", "pesoVerificado": 32.52}, {"codCilindro": 137, "serie": "CIL-2020-00137", "resultado": "Conforme", "pesoVerificado": 24.68}, {"codCilindro": 184, "serie": "CIL-2019-00184", "resultado": "Observado", "pesoVerificado": 24.92}, {"codCilindro": 201, "serie": "CIL-2013-00201", "resultado": "Conforme", "pesoVerificado": 32.71}, {"codCilindro": 270, "serie": "CIL-2024-00270", "resultado": "Conforme", "pesoVerificado": 24.72}], "observaciones": [{"codObservacion": 157, "codCilindro": 184, "serie": "CIL-2019-00184", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-10-23T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-07T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [{"codInmovilizacion": 81, "fechaInmovilizacion": ISODate("2026-10-23T00:00:00Z"), "motivo": "Serie ilegible", "nroPrecinto": "PRE-2026-0056", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": [{"codSubsanacion": 150, "codUsuario": 71, "fechaSubsanacion": ISODate("2026-11-09T00:00:00Z"), "resultado": null}]}], "infracciones": []},
  {"_id": 153, "nroActa": "ACTA-2026-0098", "fechaInspeccion": ISODate("2026-10-26T00:00:00Z"), "horaInspeccion": "10:45:00", "cantidadCilindros": 81, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 13, "razonSocial": "Distribuidora Volcán E.I.R.L.", "codOsinergmin": "PE-GLP-0013"}, "inspectores": [{"codInspector": 41, "nombres": "Verónica", "apellidos": "Chávez Cabrera", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Parcial", "observacion": "Orden y limpieza mejorable en patio de maniobras"}, {"codCondicion": 13, "nombreCondicion": "Registro de mantenimiento", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 16, "serie": "CIL-2019-00016", "resultado": "Observado", "pesoVerificado": null}, {"codCilindro": 215, "serie": "CIL-2016-00215", "resultado": "Observado", "pesoVerificado": null}], "observaciones": [{"codObservacion": 158, "codCilindro": 215, "serie": "CIL-2016-00215", "falla": {"codFalla": 6, "nombreFalla": "Tara incorrecta", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Corregir la tara y actualizar el marcado"]}, "fechaObservacion": ISODate("2026-10-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-25T00:00:00Z"), "estado": "En proceso", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 151, "codUsuario": 13, "fechaSubsanacion": ISODate("2026-11-07T00:00:00Z"), "resultado": null}]}, {"codObservacion": 159, "codCilindro": 16, "serie": "CIL-2019-00016", "falla": {"codFalla": 5, "nombreFalla": "Prueba hidrostática vencida", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Realizar prueba hidrostática antes de volver a llenar"]}, "fechaObservacion": ISODate("2026-10-26T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-10T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": []},
  {"_id": 154, "nroActa": "ACTA-2026-0099", "fechaInspeccion": ISODate("2026-10-26T00:00:00Z"), "horaInspeccion": "16:30:00", "cantidadCilindros": 110, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 80, "razonSocial": "Envasadora Sipán S.A.C.", "codOsinergmin": "PE-GLP-0080"}, "inspectores": [{"codInspector": 22, "nombres": "Carlos", "apellidos": "Zapata Benavides", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Parcial", "observacion": "Medición de puesta a tierra próxima a vencer"}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 118, "serie": "CIL-2021-00118", "resultado": "Conforme", "pesoVerificado": 24.54}, {"codCilindro": 157, "serie": "CIL-2024-00157", "resultado": "Conforme", "pesoVerificado": 25.06}], "observaciones": [], "infracciones": []},
  {"_id": 155, "nroActa": "ACTA-2026-0100", "fechaInspeccion": ISODate("2026-10-27T00:00:00Z"), "horaInspeccion": "10:30:00", "cantidadCilindros": 182, "resultado": "No conforme", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 1, "nombre": "Ordinaria"}, "planta": {"codPlan": 97, "razonSocial": "Gas Los Andes S.A.C.", "codOsinergmin": "PE-GLP-0097"}, "inspectores": [{"codInspector": 20, "nombres": "Walter", "apellidos": "Bustamante Bravo", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Letreros deteriorados en zona de llenado"}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "No aplica", "observacion": "No aplica para esta planta"}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 12, "serie": "CIL-2019-00012", "resultado": "Conforme", "pesoVerificado": 14.49}, {"codCilindro": 159, "serie": "CIL-2023-00159", "resultado": "Observado", "pesoVerificado": 14.0}], "observaciones": [{"codObservacion": 160, "codCilindro": 159, "serie": "CIL-2023-00159", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-10-27T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-26T00:00:00Z"), "estado": "Subsanada", "inmovilizaciones": [], "subsanaciones": [{"codSubsanacion": 152, "codUsuario": 97, "fechaSubsanacion": ISODate("2026-10-31T00:00:00Z"), "resultado": "Aprobada"}]}], "infracciones": [{"codInfraccion": 85, "fechaInfraccion": ISODate("2026-10-27T00:00:00Z"), "tipo": {"codTipoInfraccion": 1, "nombre": "Falta de señalización", "multaUIT": 0.5, "gravedad": {"codNivelGravedad": 1, "nombre": "Leve"}}, "sanciones": []}]},
  {"_id": 156, "nroActa": "ACTA-2026-0101", "fechaInspeccion": ISODate("2026-10-30T00:00:00Z"), "horaInspeccion": "13:00:00", "cantidadCilindros": 314, "resultado": "Observado", "estado": "Finalizada", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0015"}, "inspectores": [{"codInspector": 84, "nombres": "Raúl", "apellidos": "Paz Vega", "rol": "Líder de inspección"}, {"codInspector": 86, "nombres": "Elena", "apellidos": "Salazar Condori", "rol": "Inspector de apoyo"}, {"codInspector": 95, "nombres": "Roberto", "apellidos": "Ramírez Salazar", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 17, "nombreCondicion": "Entrega de información", "baseLegal": "Ley 27699", "resultado": "Parcial", "observacion": "Reporte entregado con retraso"}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 88, "serie": "CIL-2018-00088", "resultado": "Conforme", "pesoVerificado": 24.74}, {"codCilindro": 131, "serie": "CIL-2022-00131", "resultado": "Conforme", "pesoVerificado": 24.68}], "observaciones": [], "infracciones": []},
  {"_id": 157, "nroActa": "ACTA-2026-0102", "fechaInspeccion": ISODate("2026-11-09T00:00:00Z"), "horaInspeccion": "13:15:00", "cantidadCilindros": 222, "resultado": null, "estado": "En proceso", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 31, "razonSocial": "Gasocentro Wanchaq S.A.C.", "codOsinergmin": "PE-GLP-0031"}, "inspectores": [{"codInspector": 37, "nombres": "Gladys", "apellidos": "Tapia Cáceres", "rol": "Observador"}, {"codInspector": 82, "nombres": "Milagros", "apellidos": "Delgado Tapia", "rol": "Líder de inspección"}, {"codInspector": 87, "nombres": "Rocío", "apellidos": "Castañeda Medina", "rol": "Observador"}], "condiciones": [{"codCondicion": 1, "nombreCondicion": "Extintores operativos", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "No cumple", "observacion": "Residuos y grasa acumulados en el área de llenado"}, {"codCondicion": 15, "nombreCondicion": "Detectores de gas", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Detector de gas fuera de servicio en zona de llenado"}], "cilindrosVerificados": [{"codCilindro": 112, "serie": "CIL-2021-00112", "resultado": "Observado", "pesoVerificado": 14.2}, {"codCilindro": 251, "serie": "CIL-2022-00251", "resultado": "Conforme", "pesoVerificado": 81.78}], "observaciones": [{"codObservacion": 161, "codCilindro": 112, "serie": "CIL-2021-00112", "falla": {"codFalla": 14, "nombreFalla": "Marcado de serie ilegible", "riesgo": {"codNivelRiesgo": 4, "nombreRiesgo": "Moderado"}, "accionesRecomendadas": ["Regrabar el número de serie en el cilindro"]}, "fechaObservacion": ISODate("2026-11-09T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-24T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [{"codInmovilizacion": 82, "fechaInmovilizacion": ISODate("2026-11-09T00:00:00Z"), "motivo": "Serie ilegible", "nroPrecinto": "PRE-2026-0057", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": []}], "infracciones": [{"codInfraccion": 86, "fechaInfraccion": ISODate("2026-11-09T00:00:00Z"), "tipo": {"codTipoInfraccion": 19, "nombre": "Detectores de gas inoperantes", "multaUIT": 8.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}]},
  {"_id": 158, "nroActa": "ACTA-2026-0103", "fechaInspeccion": ISODate("2026-11-10T00:00:00Z"), "horaInspeccion": "08:00:00", "cantidadCilindros": 53, "resultado": null, "estado": "En proceso", "tipoInspeccion": {"codTipoInspeccion": 2, "nombre": "Extraordinaria"}, "planta": {"codPlan": 1, "razonSocial": "Energía y Gas Andino S.A.C.", "codOsinergmin": "PE-GLP-0001"}, "inspectores": [{"codInspector": 11, "nombres": "Karen", "apellidos": "Castillo Rodríguez", "rol": "Líder de inspección"}, {"codInspector": 69, "nombres": "Víctor", "apellidos": "Delgado Condori", "rol": "Inspector técnico"}], "condiciones": [{"codCondicion": 4, "nombreCondicion": "Sistema contra incendio", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Bomba contra incendio fuera de servicio"}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 8, "nombreCondicion": "Capacitación del personal", "baseLegal": "D.S. 024-2016-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 12, "nombreCondicion": "Orden y limpieza", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 84, "serie": "CIL-2024-00084", "resultado": "Observado", "pesoVerificado": 24.59}, {"codCilindro": 292, "serie": "CIL-2016-00292", "resultado": "Rechazado", "pesoVerificado": 25.01}], "observaciones": [{"codObservacion": 162, "codCilindro": 84, "serie": "CIL-2024-00084", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-11-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-12-10T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [], "subsanaciones": []}, {"codObservacion": 163, "codCilindro": 292, "serie": "CIL-2016-00292", "falla": {"codFalla": 2, "nombreFalla": "Corrosión del casco", "riesgo": {"codNivelRiesgo": 6, "nombreRiesgo": "Alto"}, "accionesRecomendadas": ["Retirar el cilindro de circulación y enviarlo a mantenimiento", "Reparar y repintar el casco del cilindro"]}, "fechaObservacion": ISODate("2026-11-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-11-20T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [{"codInmovilizacion": 83, "fechaInmovilizacion": ISODate("2026-11-10T00:00:00Z"), "motivo": "Corrosión que compromete el casco", "nroPrecinto": "PRE-2026-0058", "fechaLevantamiento": null, "estado": "Vigente"}], "subsanaciones": []}], "infracciones": [{"codInfraccion": 87, "fechaInfraccion": ISODate("2026-11-10T00:00:00Z"), "tipo": {"codTipoInfraccion": 11, "nombre": "Sistema contra incendio inoperativo", "multaUIT": 12.0, "gravedad": {"codNivelGravedad": 7, "nombre": "Muy Grave"}}, "sanciones": []}, {"codInfraccion": 88, "fechaInfraccion": ISODate("2026-11-10T00:00:00Z"), "tipo": {"codTipoInfraccion": 8, "nombre": "Violación de precintos", "multaUIT": 15.0, "gravedad": {"codNivelGravedad": 8, "nombre": "Severa"}}, "sanciones": []}]},
  {"_id": 159, "nroActa": "ACTA-2026-0104", "fechaInspeccion": ISODate("2026-11-10T00:00:00Z"), "horaInspeccion": "16:15:00", "cantidadCilindros": 116, "resultado": null, "estado": "En proceso", "tipoInspeccion": {"codTipoInspeccion": 5, "nombre": "Programada"}, "planta": {"codPlan": 15, "razonSocial": "Envasadora del Pacífico S.A.C.", "codOsinergmin": "PE-GLP-0015"}, "inspectores": [{"codInspector": 72, "nombres": "Marco", "apellidos": "Silva Rivas", "rol": "Líder de inspección"}], "condiciones": [{"codCondicion": 2, "nombreCondicion": "Señalización de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "No cumple", "observacion": "Falta señalización de prohibido fumar en el ingreso"}, {"codCondicion": 3, "nombreCondicion": "Distancias de seguridad", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 6, "nombreCondicion": "Instalaciones eléctricas", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 11, "nombreCondicion": "Equipo de protección personal", "baseLegal": "D.S. 005-2012-TR", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 88, "serie": "CIL-2018-00088", "resultado": "Observado", "pesoVerificado": 24.84}, {"codCilindro": 131, "serie": "CIL-2022-00131", "resultado": "Observado", "pesoVerificado": 23.61}], "observaciones": [{"codObservacion": 164, "codCilindro": 131, "serie": "CIL-2022-00131", "falla": {"codFalla": 13, "nombreFalla": "Subllenado", "riesgo": {"codNivelRiesgo": 3, "nombreRiesgo": "Tolerable"}, "accionesRecomendadas": ["Recalibrar la balanza de llenado", "Completar el llenado al peso nominal"]}, "fechaObservacion": ISODate("2026-11-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-12-10T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [], "subsanaciones": []}, {"codObservacion": 165, "codCilindro": 88, "serie": "CIL-2018-00088", "falla": {"codFalla": 7, "nombreFalla": "Precinto roto", "riesgo": {"codNivelRiesgo": 2, "nombreRiesgo": "Bajo"}, "accionesRecomendadas": ["Reponer precinto y registrar el cambio"]}, "fechaObservacion": ISODate("2026-11-10T00:00:00Z"), "plazoSubsanacion": ISODate("2026-12-10T00:00:00Z"), "estado": "Pendiente", "inmovilizaciones": [], "subsanaciones": []}], "infracciones": [{"codInfraccion": 89, "fechaInfraccion": ISODate("2026-11-10T00:00:00Z"), "tipo": {"codTipoInfraccion": 1, "nombre": "Falta de señalización", "multaUIT": 0.5, "gravedad": {"codNivelGravedad": 1, "nombre": "Leve"}}, "sanciones": []}, {"codInfraccion": 90, "fechaInfraccion": ISODate("2026-11-10T00:00:00Z"), "tipo": {"codTipoInfraccion": 22, "nombre": "Entrega de cilindros con peso incompleto", "multaUIT": 3.5, "gravedad": {"codNivelGravedad": 4, "nombre": "Considerable"}}, "sanciones": []}]},
  {"_id": 160, "nroActa": "ACTA-2026-0105", "fechaInspeccion": ISODate("2026-11-11T00:00:00Z"), "horaInspeccion": "16:00:00", "cantidadCilindros": 61, "resultado": null, "estado": "En proceso", "tipoInspeccion": {"codTipoInspeccion": 3, "nombre": "De seguimiento"}, "planta": {"codPlan": 46, "razonSocial": "Inversiones Villa Hermosa S.A.C.", "codOsinergmin": "PE-GLP-0046"}, "inspectores": [{"codInspector": 6, "nombres": "Patricia", "apellidos": "Díaz Villanueva", "rol": "Líder de inspección"}, {"codInspector": 34, "nombres": "Óscar", "apellidos": "Huamán Carrasco", "rol": "Inspector de apoyo"}, {"codInspector": 47, "nombres": "Ricardo", "apellidos": "Palomino Ruiz", "rol": "Inspector de apoyo"}], "condiciones": [{"codCondicion": 5, "nombreCondicion": "Ventilación del área", "baseLegal": "NTP 350.011", "resultado": "Cumple", "observacion": null}, {"codCondicion": 7, "nombreCondicion": "Plan de contingencia", "baseLegal": "D.S. 027-94-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 14, "nombreCondicion": "Puesta a tierra", "baseLegal": "Código Nacional de Electricidad", "resultado": "Cumple", "observacion": null}, {"codCondicion": 16, "nombreCondicion": "Vías de evacuación", "baseLegal": "D.S. 043-2007-EM", "resultado": "Cumple", "observacion": null}, {"codCondicion": 18, "nombreCondicion": "Acceso del inspector", "baseLegal": "Ley 27699", "resultado": "Cumple", "observacion": null}], "cilindrosVerificados": [{"codCilindro": 49, "serie": "CIL-2021-00049", "resultado": "Conforme", "pesoVerificado": 32.54}, {"codCilindro": 65, "serie": "CIL-2021-00065", "resultado": "Conforme", "pesoVerificado": 24.54}], "observaciones": [], "infracciones": []}
]);

// ● Verificación
["plantas","usuarios","inspectores","cilindros","inspecciones"].forEach(c => print(c + ": " + db[c].countDocuments()));
