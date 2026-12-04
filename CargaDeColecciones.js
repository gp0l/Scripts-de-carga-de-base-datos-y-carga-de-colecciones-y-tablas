

use('GLPTRACE');

// ● Colección plantas:
db.createCollection("plantas", {
  "capped": false,
  "validator": {
    "$jsonSchema": {
      "bsonType": "object",
      "title": "plantas",
      "properties": {
        "_id": {
          "bsonType": "number"
        },
        "codOsinergmin": {
          "bsonType": "string"
        },
        "razonSocial": {
          "bsonType": "string"
        },
        "estado": {
          "bsonType": "string"
        },
        "ubicacion": {
          "bsonType": "object",
          "properties": {
            "codUbigeo": {
              "bsonType": "number"
            },
            "departamento": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codUbigeo",
            "departamento"
          ]
        }
      },
      "additionalProperties": false,
      "required": [
        "_id",
        "codOsinergmin",
        "razonSocial",
        "estado",
        "ubicacion"
      ]
    }
  },
  "validationLevel": "strict",
  "validationAction": "error"
});

// ● Colección usuarios:
db.createCollection("usuarios", {
  "capped": false,
  "validator": {
    "$jsonSchema": {
      "bsonType": "object",
      "title": "usuarios",
      "properties": {
        "_id": {
          "bsonType": "number"
        },
        "nombres": {
          "bsonType": "string"
        },
        "apellidos": {
          "bsonType": "string"
        },
        "rol": {
          "bsonType": "object",
          "properties": {
            "codRol": {
              "bsonType": "number"
            },
            "nombreRol": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codRol",
            "nombreRol"
          ]
        },
        "planta": {
          "bsonType": "object",
          "properties": {
            "codPlan": {
              "bsonType": "number"
            },
            "razonSocial": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codPlan",
            "razonSocial"
          ]
        }
      },
      "additionalProperties": false,
      "required": [
        "_id",
        "nombres",
        "apellidos",
        "rol",
        "planta"
      ]
    }
  },
  "validationLevel": "strict",
  "validationAction": "error"
});

// ● Colección inspectores:
db.createCollection("inspectores", {
  "capped": false,
  "validator": {
    "$jsonSchema": {
      "bsonType": "object",
      "title": "inspectores",
      "properties": {
        "_id": {
          "bsonType": "number"
        },
        "nombres": {
          "bsonType": "string"
        },
        "apellidos": {
          "bsonType": "string"
        },
        "estado": {
          "bsonType": "string"
        }
      },
      "additionalProperties": false,
      "required": [
        "_id",
        "nombres",
        "apellidos",
        "estado"
      ]
    }
  },
  "validationLevel": "strict",
  "validationAction": "error"
});

// ● Colección cilindros:
db.createCollection("cilindros", {
  "capped": false,
  "validator": {
    "$jsonSchema": {
      "bsonType": "object",
      "title": "cilindros",
      "properties": {
        "_id": {
          "bsonType": "number"
        },
        "serie": {
          "bsonType": "string"
        },
        "codBarras": {
          "bsonType": "string"
        },
        "marca": {
          "bsonType": "string"
        },
        "fechaPruebaHidrostatica": {
          "bsonType": [
            "date",
            "null"
          ]
        },
        "estadoActual": {
          "bsonType": "object",
          "properties": {
            "codEstado": {
              "bsonType": "number"
            },
            "nombreEstado": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codEstado",
            "nombreEstado"
          ]
        },
        "planta": {
          "bsonType": "object",
          "properties": {
            "codPlan": {
              "bsonType": "number"
            },
            "razonSocial": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codPlan",
            "razonSocial"
          ]
        },
        "historialEstados": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "fechaCambio": {
                "bsonType": "date"
              },
              "codEstado": {
                "bsonType": "number"
              },
              "nombreEstado": {
                "bsonType": "string"
              },
              "motivo": {
                "bsonType": "string"
              }
            },
            "additionalProperties": false,
            "required": [
              "fechaCambio",
              "codEstado",
              "nombreEstado",
              "motivo"
            ]
          }
        }
      },
      "additionalProperties": false,
      "required": [
        "_id",
        "serie",
        "codBarras",
        "marca",
        "fechaPruebaHidrostatica",
        "estadoActual",
        "planta",
        "historialEstados"
      ]
    }
  },
  "validationLevel": "strict",
  "validationAction": "error"
});

// ● Colección inspecciones:
db.createCollection("inspecciones", {
  "capped": false,
  "validator": {
    "$jsonSchema": {
      "bsonType": "object",
      "title": "inspecciones",
      "properties": {
        "_id": {
          "bsonType": "number"
        },
        "nroActa": {
          "bsonType": "string"
        },
        "fechaInspeccion": {
          "bsonType": "date"
        },
        "horaInspeccion": {
          "bsonType": "string"
        },
        "cantidadCilindros": {
          "bsonType": "number"
        },
        "resultado": {
          "bsonType": [
            "string",
            "null"
          ]
        },
        "estado": {
          "bsonType": "string"
        },
        "tipoInspeccion": {
          "bsonType": "object",
          "properties": {
            "codTipoInspeccion": {
              "bsonType": "number"
            },
            "nombre": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codTipoInspeccion",
            "nombre"
          ]
        },
        "planta": {
          "bsonType": "object",
          "properties": {
            "codPlan": {
              "bsonType": "number"
            },
            "razonSocial": {
              "bsonType": "string"
            },
            "codOsinergmin": {
              "bsonType": "string"
            }
          },
          "additionalProperties": false,
          "required": [
            "codPlan",
            "razonSocial",
            "codOsinergmin"
          ]
        },
        "inspectores": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "codInspector": {
                "bsonType": "number"
              },
              "nombres": {
                "bsonType": "string"
              },
              "apellidos": {
                "bsonType": "string"
              },
              "rol": {
                "bsonType": "string"
              }
            },
            "additionalProperties": false,
            "required": [
              "codInspector",
              "nombres",
              "apellidos",
              "rol"
            ]
          }
        },
        "condiciones": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "codCondicion": {
                "bsonType": "number"
              },
              "nombreCondicion": {
                "bsonType": "string"
              },
              "baseLegal": {
                "bsonType": "string"
              },
              "resultado": {
                "bsonType": "string"
              },
              "observacion": {
                "bsonType": [
                  "string",
                  "null"
                ]
              }
            },
            "additionalProperties": false,
            "required": [
              "codCondicion",
              "nombreCondicion",
              "baseLegal",
              "resultado",
              "observacion"
            ]
          }
        },
        "cilindrosVerificados": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "codCilindro": {
                "bsonType": "number"
              },
              "serie": {
                "bsonType": "string"
              },
              "resultado": {
                "bsonType": "string"
              },
              "pesoVerificado": {
                "bsonType": [
                  "number",
                  "null"
                ]
              }
            },
            "additionalProperties": false,
            "required": [
              "codCilindro",
              "serie",
              "resultado",
              "pesoVerificado"
            ]
          }
        },
        "observaciones": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "codObservacion": {
                "bsonType": "number"
              },
              "codCilindro": {
                "bsonType": "number"
              },
              "serie": {
                "bsonType": "string"
              },
              "falla": {
                "bsonType": "object",
                "properties": {
                  "codFalla": {
                    "bsonType": "number"
                  },
                  "nombreFalla": {
                    "bsonType": "string"
                  },
                  "riesgo": {
                    "bsonType": "object",
                    "properties": {
                      "codNivelRiesgo": {
                        "bsonType": "number"
                      },
                      "nombreRiesgo": {
                        "bsonType": "string"
                      }
                    },
                    "additionalProperties": false,
                    "required": [
                      "codNivelRiesgo",
                      "nombreRiesgo"
                    ]
                  },
                  "accionesRecomendadas": {
                    "bsonType": "array",
                    "items": {
                      "bsonType": "string"
                    }
                  }
                },
                "additionalProperties": false,
                "required": [
                  "codFalla",
                  "nombreFalla",
                  "riesgo",
                  "accionesRecomendadas"
                ]
              },
              "fechaObservacion": {
                "bsonType": "date"
              },
              "plazoSubsanacion": {
                "bsonType": "date"
              },
              "estado": {
                "bsonType": "string"
              },
              "inmovilizaciones": {
                "bsonType": "array",
                "items": {
                  "bsonType": "object",
                  "properties": {
                    "codInmovilizacion": {
                      "bsonType": "number"
                    },
                    "fechaInmovilizacion": {
                      "bsonType": "date"
                    },
                    "motivo": {
                      "bsonType": "string"
                    },
                    "nroPrecinto": {
                      "bsonType": "string"
                    },
                    "fechaLevantamiento": {
                      "bsonType": [
                        "date",
                        "null"
                      ]
                    },
                    "estado": {
                      "bsonType": "string"
                    }
                  },
                  "additionalProperties": false,
                  "required": [
                    "codInmovilizacion",
                    "fechaInmovilizacion",
                    "motivo",
                    "nroPrecinto",
                    "fechaLevantamiento",
                    "estado"
                  ]
                }
              },
              "subsanaciones": {
                "bsonType": "array",
                "items": {
                  "bsonType": "object",
                  "properties": {
                    "codSubsanacion": {
                      "bsonType": "number"
                    },
                    "codUsuario": {
                      "bsonType": "number"
                    },
                    "fechaSubsanacion": {
                      "bsonType": "date"
                    },
                    "resultado": {
                      "bsonType": [
                        "string",
                        "null"
                      ]
                    }
                  },
                  "additionalProperties": false,
                  "required": [
                    "codSubsanacion",
                    "codUsuario",
                    "fechaSubsanacion",
                    "resultado"
                  ]
                }
              }
            },
            "additionalProperties": false,
            "required": [
              "codObservacion",
              "codCilindro",
              "serie",
              "falla",
              "fechaObservacion",
              "plazoSubsanacion",
              "estado",
              "inmovilizaciones",
              "subsanaciones"
            ]
          }
        },
        "infracciones": {
          "bsonType": "array",
          "items": {
            "bsonType": "object",
            "properties": {
              "codInfraccion": {
                "bsonType": "number"
              },
              "fechaInfraccion": {
                "bsonType": "date"
              },
              "tipo": {
                "bsonType": "object",
                "properties": {
                  "codTipoInfraccion": {
                    "bsonType": "number"
                  },
                  "nombre": {
                    "bsonType": "string"
                  },
                  "multaUIT": {
                    "bsonType": "number"
                  },
                  "gravedad": {
                    "bsonType": "object",
                    "properties": {
                      "codNivelGravedad": {
                        "bsonType": "number"
                      },
                      "nombre": {
                        "bsonType": "string"
                      }
                    },
                    "additionalProperties": false,
                    "required": [
                      "codNivelGravedad",
                      "nombre"
                    ]
                  }
                },
                "additionalProperties": false,
                "required": [
                  "codTipoInfraccion",
                  "nombre",
                  "multaUIT",
                  "gravedad"
                ]
              },
              "sanciones": {
                "bsonType": "array",
                "items": {
                  "bsonType": "object",
                  "properties": {
                    "codSancion": {
                      "bsonType": "number"
                    },
                    "monto": {
                      "bsonType": "number"
                    },
                    "nroResolucion": {
                      "bsonType": "string"
                    },
                    "fechaResolucion": {
                      "bsonType": "date"
                    },
                    "estado": {
                      "bsonType": "string"
                    }
                  },
                  "additionalProperties": false,
                  "required": [
                    "codSancion",
                    "monto",
                    "nroResolucion",
                    "fechaResolucion",
                    "estado"
                  ]
                }
              }
            },
            "additionalProperties": false,
            "required": [
              "codInfraccion",
              "fechaInfraccion",
              "tipo",
              "sanciones"
            ]
          }
        }
      },
      "additionalProperties": false,
      "required": [
        "_id",
        "nroActa",
        "fechaInspeccion",
        "horaInspeccion",
        "cantidadCilindros",
        "resultado",
        "estado",
        "tipoInspeccion",
        "planta",
        "inspectores",
        "condiciones",
        "cilindrosVerificados",
        "observaciones",
        "infracciones"
      ]
    }
  },
  "validationLevel": "strict",
  "validationAction": "error"
});

// ● Índices (aceleran las consultas y evitan duplicados)
db.plantas.createIndex({ codOsinergmin: 1 }, { unique: true });
db.cilindros.createIndex({ serie: 1 }, { unique: true });
db.cilindros.createIndex({ "planta.codPlan": 1 });
db.inspecciones.createIndex({ nroActa: 1 }, { unique: true });
db.inspecciones.createIndex({ "planta.codPlan": 1, fechaInspeccion: -1 });
db.inspecciones.createIndex({ "observaciones.estado": 1 });
db.inspecciones.createIndex({ "observaciones.codCilindro": 1 });
