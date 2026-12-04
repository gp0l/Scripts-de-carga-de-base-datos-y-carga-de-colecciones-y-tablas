IF DB_ID(N'GLPTRACE') IS NULL CREATE DATABASE GLPTRACE
GO

USE GLPTRACE
GO

CREATE TABLE AcciónRecomendada
(
  CodAcción   INT          NOT NULL IDENTITY(1,1),
  Descripción VARCHAR(250) NOT NULL,
  CONSTRAINT PK_AcciónRecomendada PRIMARY KEY (CodAcción)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Acción recomendada por falla', 'schema', 'dbo', 'table', 'AcciónRecomendada'
GO

CREATE TABLE Cilindro
(
  CodCilindro             INT          NOT NULL IDENTITY(1,1),
  CodEstado               INT          NOT NULL,
  CodPlan                 INT          NOT NULL,
  Serie                   VARCHAR(30)  NOT NULL,
  CodBarras               VARCHAR(40)  NOT NULL,
  Marca                   VARCHAR(60)  NOT NULL,
  Capacidad               DECIMAL(5,2) NOT NULL,
  Tara                    DECIMAL(5,2) NOT NULL,
  FechaFabricación        DATE         NOT NULL,
  FechaPruebaHidrostática DATE        ,
  EstadoFísico            VARCHAR(30)  NOT NULL,
  CONSTRAINT PK_Cilindro PRIMARY KEY (CodCilindro)
)
GO

ALTER TABLE Cilindro
  ADD CONSTRAINT UQ_Cilindro_CodBarras UNIQUE (CodBarras)
GO

ALTER TABLE Cilindro
  ADD CONSTRAINT UQ_Cilindro_Serie UNIQUE (Serie)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Identifica cada cilindro supervisado.', 'schema', 'dbo', 'table', 'Cilindro'
GO

CREATE TABLE Cilindro_Estado
(
  CodCilindro INT          NOT NULL,
  FechaCambio DATETIME     NOT NULL,
  CodEstado   INT          NOT NULL,
  Motivo      VARCHAR(200),
  CONSTRAINT PK_Cilindro_Estado PRIMARY KEY (CodCilindro, FechaCambio)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Historial de estados del cilindro', 'schema', 'dbo', 'table', 'Cilindro_Estado'
GO

CREATE TABLE Cilindro_Planta
(
  FechaIngreso DATE         NOT NULL,
  CodCilindro  INT          NOT NULL,
  CodPlan      INT          NOT NULL,
  FechaSalida  DATE        ,
  Motivo       VARCHAR(200),
  CONSTRAINT PK_Cilindro_Planta PRIMARY KEY (FechaIngreso, CodCilindro)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Historial de permanencia del cilindro en plantas', 'schema', 'dbo', 'table', 'Cilindro_Planta'
GO

CREATE TABLE CondiciónDeSeguridad
(
  CodCondición    INT          NOT NULL IDENTITY(1,1),
  NombreCondición VARCHAR(100) NOT NULL,
  Descripción     VARCHAR(250) NOT NULL,
  BaseLegal       VARCHAR(150) NOT NULL,
  CONSTRAINT PK_CondiciónDeSeguridad PRIMARY KEY (CodCondición)
)
GO

ALTER TABLE CondiciónDeSeguridad
  ADD CONSTRAINT UQ_CondiciónDeSeguridad_NombreCondición UNIQUE (NombreCondición)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra las condiciones de seguridad evaluadas durante una inspección.', 'schema', 'dbo', 'table', 'CondiciónDeSeguridad'
GO

CREATE TABLE EstadoCilindro
(
  CodEstado    INT          NOT NULL IDENTITY(1,1),
  NombreEstado VARCHAR(30)  NOT NULL,
  Descripción  VARCHAR(200),
  CONSTRAINT PK_EstadoCilindro PRIMARY KEY (CodEstado)
)
GO

ALTER TABLE EstadoCilindro
  ADD CONSTRAINT UQ_EstadoCilindro_NombreEstado UNIQUE (NombreEstado)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Permite controlar el estado actual del cilindro.', 'schema', 'dbo', 'table', 'EstadoCilindro'
GO

CREATE TABLE Evidencia
(
  CodEvidencia   INT          NOT NULL IDENTITY(1,1),
  CodObservación INT          NOT NULL,
  CodTipoArchivo INT          NOT NULL,
  NombreArchivo  VARCHAR(120) NOT NULL,
  RutaArchivo    VARCHAR(255) NOT NULL,
  FechaCarga     DATETIME     NOT NULL,
  CONSTRAINT PK_Evidencia PRIMARY KEY (CodEvidencia)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Archivos que respaldan una observación', 'schema', 'dbo', 'table', 'Evidencia'
GO

CREATE TABLE Infracción
(
  CodInfracción     INT          NOT NULL IDENTITY(1,1),
  CodTipoInfracción INT          NOT NULL,
  CodInspección     INT          NOT NULL,
  Descripción       VARCHAR(300) NOT NULL,
  FechaInfracción   DATE         NOT NULL,
  Estado            VARCHAR(20)  NOT NULL,
  CONSTRAINT PK_Infracción PRIMARY KEY (CodInfracción)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra las infracciones detectadas durante una inspección.', 'schema', 'dbo', 'table', 'Infracción'
GO

CREATE TABLE Inmovilización
(
  CodInmovilización   INT          NOT NULL IDENTITY(1,1),
  CodObservación      INT          NOT NULL,
  FechaInmovilización DATE         NOT NULL,
  Motivo              VARCHAR(250) NOT NULL,
  NroPrecinto         VARCHAR(30)  NOT NULL,
  FechaLevantamiento  DATE        ,
  Estado              VARCHAR(20)  NOT NULL,
  CONSTRAINT PK_Inmovilización PRIMARY KEY (CodInmovilización)
)
GO

ALTER TABLE Inmovilización
  ADD CONSTRAINT UQ_Inmovilización_NroPrecinto UNIQUE (NroPrecinto)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Inmovilización de cilindros por una observación', 'schema', 'dbo', 'table', 'Inmovilización'
GO

CREATE TABLE Inspección
(
  CodInspección     INT         NOT NULL IDENTITY(1,1),
  CodPlan           INT         NOT NULL,
  CodTipoInspección INT         NOT NULL,
  NroActa           VARCHAR(30) NOT NULL,
  FechaInspección   DATE        NOT NULL,
  HoraInspección    TIME(7)     NOT NULL,
  CantidadCilindros INT         NOT NULL,
  Resultado         VARCHAR(30),
  Estado            VARCHAR(20) NOT NULL,
  CONSTRAINT PK_Inspección PRIMARY KEY (CodInspección)
)
GO

ALTER TABLE Inspección
  ADD CONSTRAINT UQ_Inspección_NroActa UNIQUE (NroActa)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Representa cada inspección realizada a una planta.', 'schema', 'dbo', 'table', 'Inspección'
GO

CREATE TABLE Inspección_Cilindro
(
  CodInspección  INT          NOT NULL,
  CodCilindro    INT          NOT NULL,
  Resultado      VARCHAR(30)  NOT NULL,
  PesoVerificado DECIMAL(5,2),
  CONSTRAINT PK_Inspección_Cilindro PRIMARY KEY (CodInspección, CodCilindro)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Cilindros verificados en una inspeccion', 'schema', 'dbo', 'table', 'Inspección_Cilindro'
GO

CREATE TABLE Inspección_Condición
(
  CodInspección INT          NOT NULL,
  CodCondición  INT          NOT NULL,
  Resultado     VARCHAR(20)  NOT NULL,
  Observación   VARCHAR(200),
  CONSTRAINT PK_Inspección_Condición PRIMARY KEY (CodInspección, CodCondición)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Condiciones evaluadas en una inspección', 'schema', 'dbo', 'table', 'Inspección_Condición'
GO

CREATE TABLE Inspección_Inspector
(
  CodInspector  INT         NOT NULL,
  CodInspección INT         NOT NULL,
  RolInspector  VARCHAR(40) NOT NULL,
  CONSTRAINT PK_Inspección_Inspector PRIMARY KEY (CodInspector, CodInspección)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Participación de inspectores en una inspección', 'schema', 'dbo', 'table', 'Inspección_Inspector'
GO

CREATE TABLE Inspector
(
  CodInspector INT          NOT NULL IDENTITY(1,1),
  CodTipoDoc   INT          NOT NULL,
  NumDoc       VARCHAR(50) ,
  Nombres      VARCHAR(80)  NOT NULL,
  Apellidos    VARCHAR(80)  NOT NULL,
  Cargo        VARCHAR(60)  NOT NULL,
  Teléfono     VARCHAR(15)  NOT NULL,
  Correo       VARCHAR(100) NOT NULL,
  Estado       VARCHAR(15)  NOT NULL,
  CONSTRAINT PK_Inspector PRIMARY KEY (CodInspector)
)
GO

ALTER TABLE Inspector
  ADD CONSTRAINT UQ_Inspector_Correo UNIQUE (Correo)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra al personal que realiza las inspecciones.', 'schema', 'dbo', 'table', 'Inspector'
GO

CREATE TABLE NivelGravedad
(
  CodNivelGravedad    INT          NOT NULL IDENTITY(1,1),
  NombreNivelGravedad VARCHAR(100) NOT NULL,
  Descripción         VARCHAR(250),
  CONSTRAINT PK_NivelGravedad PRIMARY KEY (CodNivelGravedad)
)
GO

ALTER TABLE NivelGravedad
  ADD CONSTRAINT UQ_NivelGravedad_NombreNivelGravedad UNIQUE (NombreNivelGravedad)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Catálogo de gravedad para TipoInfracción', 'schema', 'dbo', 'table', 'NivelGravedad'
GO

CREATE TABLE NivelRiesgo
(
  CodNivelRiesgo INT          NOT NULL IDENTITY(1,1),
  NombreRiesgo   VARCHAR(80)  NOT NULL,
  Descripción    VARCHAR(250) NOT NULL,
  CONSTRAINT PK_NivelRiesgo PRIMARY KEY (CodNivelRiesgo)
)
GO

ALTER TABLE NivelRiesgo
  ADD CONSTRAINT UQ_NivelRiesgo_NombreRiesgo UNIQUE (NombreRiesgo)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Catálogo de Nivel de Riesgo para TipoFalla', 'schema', 'dbo', 'table', 'NivelRiesgo'
GO

CREATE TABLE Observación
(
  CodObservación   INT          NOT NULL IDENTITY(1,1),
  CodCilindro      INT          NOT NULL,
  CodFalla         INT          NOT NULL,
  CodInspección    INT          NOT NULL,
  Descripción      VARCHAR(300) NOT NULL,
  FechaObservación DATE         NOT NULL,
  PlazoSubsanación DATE        ,
  Estado           VARCHAR(20)  NOT NULL,
  CONSTRAINT PK_Observación PRIMARY KEY (CodObservación)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra las observaciones o hallazgos detectados durante una inspección .', 'schema', 'dbo', 'table', 'Observación'
GO

CREATE TABLE PlantaEnvasadora
(
  CodPlan            INT          NOT NULL IDENTITY(1,1),
  CodUbigeo          CHAR(6)      NOT NULL,
  RazonSocial        VARCHAR(150) NOT NULL,
  RUC                CHAR(11)     NOT NULL,
  CodOsinergmin      VARCHAR(20)  NOT NULL,
  Dirección          VARCHAR(200) NOT NULL,
  Teléfono           VARCHAR(15)  NOT NULL,
  Correo             VARCHAR(100) NOT NULL,
  RepresentanteLegal VARCHAR(120) NOT NULL,
  Estado             VARCHAR(15)  NOT NULL,
  CONSTRAINT PK_PlantaEnvasadora PRIMARY KEY (CodPlan)
)
GO

ALTER TABLE PlantaEnvasadora
  ADD CONSTRAINT UQ_PlantaEnvasadora_CodOsinergmin UNIQUE (CodOsinergmin)
GO

ALTER TABLE PlantaEnvasadora
  ADD CONSTRAINT UQ_PlantaEnvasadora_RUC UNIQUE (RUC)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Almacena información de las plantas inspeccionadas.', 'schema', 'dbo', 'table', 'PlantaEnvasadora'
GO

CREATE TABLE Rol
(
  CodRol      INT          NOT NULL IDENTITY(1,1),
  NombreRol   VARCHAR(40)  NOT NULL,
  Descripción VARCHAR(200),
  Estado      VARCHAR(15)  NOT NULL,
  CONSTRAINT PK_Rol PRIMARY KEY (CodRol)
)
GO

ALTER TABLE Rol
  ADD CONSTRAINT UQ_Rol_NombreRol UNIQUE (NombreRol)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Roles de acceso al sistema', 'schema', 'dbo', 'table', 'Rol'
GO

CREATE TABLE Sanción
(
  CodSanción      INT           NOT NULL IDENTITY(1,1),
  CodInfracción   INT           NOT NULL,
  Monto           DECIMAL(10,2) NOT NULL,
  NroResolución   VARCHAR(30)   NOT NULL,
  FechaResolución DATE          NOT NULL,
  Estado          VARCHAR(20)   NOT NULL,
  CONSTRAINT PK_Sanción PRIMARY KEY (CodSanción)
)
GO

ALTER TABLE Sanción
  ADD CONSTRAINT UQ_Sanción_NroResolución UNIQUE (NroResolución)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra las sanciones aplicadas como consecuencia de las infracciones', 'schema', 'dbo', 'table', 'Sanción'
GO

CREATE TABLE Subsanación
(
  CodSubsanación   INT          NOT NULL IDENTITY(1,1),
  CodUsuario       INT          NOT NULL,
  CodObservación   INT          NOT NULL,
  FechaSubsanación DATE         NOT NULL,
  TipoAcción       VARCHAR(40)  NOT NULL,
  Descripción      VARCHAR(300) NOT NULL,
  Documento        VARCHAR(200),
  Resultado        VARCHAR(30) ,
  Estado           VARCHAR(20)  NOT NULL,
  CONSTRAINT PK_Subsanación PRIMARY KEY (CodSubsanación)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra  acciones realizadas para corregir las observaciones', 'schema', 'dbo', 'table', 'Subsanación'
GO

CREATE TABLE TipoArchivo
(
  CodTipoArchivo INT          NOT NULL IDENTITY(1,1),
  Extensión      VARCHAR(10)  NOT NULL,
  Descripción    VARCHAR(100),
  CONSTRAINT PK_TipoArchivo PRIMARY KEY (CodTipoArchivo)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Catalogo de tipo de archivo para tabla Evidencia', 'schema', 'dbo', 'table', 'TipoArchivo'
GO

CREATE TABLE TipoDocumento
(
  CodTipoDoc  INT         NOT NULL IDENTITY(1,1),
  Descripción VARCHAR(50) NOT NULL,
  CONSTRAINT PK_TipoDocumento PRIMARY KEY (CodTipoDoc)
)
GO

ALTER TABLE TipoDocumento
  ADD CONSTRAINT UQ_TipoDocumento_Descripción UNIQUE (Descripción)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Tipo de Documento', 'schema', 'dbo', 'table', 'TipoDocumento'
GO

CREATE TABLE TipoFalla
(
  CodFalla       INT          NOT NULL IDENTITY(1,1),
  CodNivelRiesgo INT          NOT NULL,
  NombreFalla    VARCHAR(80)  NOT NULL,
  Descripción    VARCHAR(250) NOT NULL,
  CONSTRAINT PK_TipoFalla PRIMARY KEY (CodFalla)
)
GO

ALTER TABLE TipoFalla
  ADD CONSTRAINT UQ_TipoFalla_NombreFalla UNIQUE (NombreFalla)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Catálogo de posibles fallas detectadas durante las inspecciones.', 'schema', 'dbo', 'table', 'TipoFalla'
GO

CREATE TABLE TipoFalla_Acción
(
  CodFalla  INT NOT NULL,
  CodAcción INT NOT NULL,
  CONSTRAINT PK_TipoFalla_Acción PRIMARY KEY (CodFalla, CodAcción)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Tabla Intermedia para Acciones Recomendadas con Falla', 'schema', 'dbo', 'table', 'TipoFalla_Acción'
GO

CREATE TABLE TipoInfracción
(
  CodTipoInfracción    INT          NOT NULL IDENTITY(1,1),
  CodNivelGravedad     INT          NOT NULL,
  NombreTipoInfracción VARCHAR(100) NOT NULL,
  Descripción          VARCHAR(250),
  MultaUIT             DECIMAL(6,2) NOT NULL,
  BaseLegal            VARCHAR(150) NOT NULL,
  CONSTRAINT PK_TipoInfracción PRIMARY KEY (CodTipoInfracción)
)
GO

ALTER TABLE TipoInfracción
  ADD CONSTRAINT UQ_TipoInfracción_NombreTipoInfracción UNIQUE (NombreTipoInfracción)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Catálogo de tipos de infracción', 'schema', 'dbo', 'table', 'TipoInfracción'
GO

CREATE TABLE TipoInspección
(
  CodTipoInspección    INT          NOT NULL IDENTITY(1,1),
  NombreTipoInspección VARCHAR(100) NOT NULL,
  Descripción          VARCHAR(200) NOT NULL,
  CONSTRAINT PK_TipoInspección PRIMARY KEY (CodTipoInspección)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Tabla catalogo de tipo de Inspección para Inspección', 'schema', 'dbo', 'table', 'TipoInspección'
GO

CREATE TABLE Ubigeo
(
  CodUbigeo    CHAR(6)     NOT NULL,
  Departamento VARCHAR(50) NOT NULL,
  Provincia    VARCHAR(50) NOT NULL,
  Distrito     VARCHAR(50) NOT NULL,
  CONSTRAINT PK_Ubigeo PRIMARY KEY (CodUbigeo)
)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Guarda los datos del ubigeo', 'schema', 'dbo', 'table', 'Ubigeo'
GO

CREATE TABLE Usuario
(
  CodUsuario     INT          NOT NULL IDENTITY(1,1),
  CodPlan        INT          NOT NULL,
  CodRol         INT          NOT NULL,
  CodTipoDoc     INT          NOT NULL,
  NumDoc         VARCHAR(50) ,
  Nombres        VARCHAR(80)  NOT NULL,
  Apellidos      VARCHAR(80)  NOT NULL,
  Correo         VARCHAR(100) NOT NULL,
  ContrasenaHash VARCHAR(255) NOT NULL,
  Estado         VARCHAR(15)  NOT NULL,
  FechaRegistro  DATETIME     NOT NULL,
  UltimoAcceso   DATETIME    ,
  CONSTRAINT PK_Usuario PRIMARY KEY (CodUsuario)
)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT UQ_Usuario_Correo UNIQUE (Correo)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT UQ_Usuario_NumDoc UNIQUE (NumDoc)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra a las personas que utilizan el sistema ', 'schema', 'dbo', 'table', 'Usuario'
GO

CREATE TABLE Válvula
(
  CodVálvula       INT          NOT NULL IDENTITY(1,1),
  CodCilindro      INT          NOT NULL,
  TipoVálvula      VARCHAR(40)  NOT NULL,
  Marca            VARCHAR(60)  NOT NULL,
  NroSerie         VARCHAR(30)  NOT NULL,
  FechaInstalación DATE         NOT NULL,
  Estado           VARCHAR(20)  NOT NULL,
  Observación      VARCHAR(200),
  CONSTRAINT PK_Válvula PRIMARY KEY (CodVálvula)
)
GO

ALTER TABLE Válvula
  ADD CONSTRAINT UQ_Válvula_NroSerie UNIQUE (NroSerie)
GO

EXECUTE sys.sp_addextendedproperty 'MS_Description',
  N'Registra la válvula asociada al cilindro.', 'schema', 'dbo', 'table', 'Válvula'
GO

ALTER TABLE Cilindro
  ADD CONSTRAINT FK_EstadoCilindro_TO_Cilindro
    FOREIGN KEY (CodEstado)
    REFERENCES EstadoCilindro (CodEstado)
GO

ALTER TABLE Cilindro
  ADD CONSTRAINT FK_PlantaEnvasadora_TO_Cilindro
    FOREIGN KEY (CodPlan)
    REFERENCES PlantaEnvasadora (CodPlan)
GO

ALTER TABLE Cilindro_Estado
  ADD CONSTRAINT FK_Cilindro_TO_Cilindro_Estado
    FOREIGN KEY (CodCilindro)
    REFERENCES Cilindro (CodCilindro)
GO

ALTER TABLE Cilindro_Estado
  ADD CONSTRAINT FK_EstadoCilindro_TO_Cilindro_Estado
    FOREIGN KEY (CodEstado)
    REFERENCES EstadoCilindro (CodEstado)
GO

ALTER TABLE Cilindro_Planta
  ADD CONSTRAINT FK_Cilindro_TO_Cilindro_Planta
    FOREIGN KEY (CodCilindro)
    REFERENCES Cilindro (CodCilindro)
GO

ALTER TABLE Cilindro_Planta
  ADD CONSTRAINT FK_PlantaEnvasadora_TO_Cilindro_Planta
    FOREIGN KEY (CodPlan)
    REFERENCES PlantaEnvasadora (CodPlan)
GO

ALTER TABLE Evidencia
  ADD CONSTRAINT FK_Observación_TO_Evidencia
    FOREIGN KEY (CodObservación)
    REFERENCES Observación (CodObservación)
GO

ALTER TABLE Evidencia
  ADD CONSTRAINT FK_TipoArchivo_TO_Evidencia
    FOREIGN KEY (CodTipoArchivo)
    REFERENCES TipoArchivo (CodTipoArchivo)
GO

ALTER TABLE Infracción
  ADD CONSTRAINT FK_Inspección_TO_Infracción
    FOREIGN KEY (CodInspección)
    REFERENCES Inspección (CodInspección)
GO

ALTER TABLE Infracción
  ADD CONSTRAINT FK_TipoInfracción_TO_Infracción
    FOREIGN KEY (CodTipoInfracción)
    REFERENCES TipoInfracción (CodTipoInfracción)
GO

ALTER TABLE Inmovilización
  ADD CONSTRAINT FK_Observación_TO_Inmovilización
    FOREIGN KEY (CodObservación)
    REFERENCES Observación (CodObservación)
GO

ALTER TABLE Inspección
  ADD CONSTRAINT FK_PlantaEnvasadora_TO_Inspección
    FOREIGN KEY (CodPlan)
    REFERENCES PlantaEnvasadora (CodPlan)
GO

ALTER TABLE Inspección
  ADD CONSTRAINT FK_TipoInspección_TO_Inspección
    FOREIGN KEY (CodTipoInspección)
    REFERENCES TipoInspección (CodTipoInspección)
GO

ALTER TABLE Inspección_Cilindro
  ADD CONSTRAINT FK_Cilindro_TO_Inspección_Cilindro
    FOREIGN KEY (CodCilindro)
    REFERENCES Cilindro (CodCilindro)
GO

ALTER TABLE Inspección_Cilindro
  ADD CONSTRAINT FK_Inspección_TO_Inspección_Cilindro
    FOREIGN KEY (CodInspección)
    REFERENCES Inspección (CodInspección)
GO

ALTER TABLE Inspección_Condición
  ADD CONSTRAINT FK_CondiciónDeSeguridad_TO_Inspección_Condición
    FOREIGN KEY (CodCondición)
    REFERENCES CondiciónDeSeguridad (CodCondición)
GO

ALTER TABLE Inspección_Condición
  ADD CONSTRAINT FK_Inspección_TO_Inspección_Condición
    FOREIGN KEY (CodInspección)
    REFERENCES Inspección (CodInspección)
GO

ALTER TABLE Inspección_Inspector
  ADD CONSTRAINT FK_Inspección_TO_Inspección_Inspector
    FOREIGN KEY (CodInspección)
    REFERENCES Inspección (CodInspección)
GO

ALTER TABLE Inspección_Inspector
  ADD CONSTRAINT FK_Inspector_TO_Inspección_Inspector
    FOREIGN KEY (CodInspector)
    REFERENCES Inspector (CodInspector)
GO

ALTER TABLE Inspector
  ADD CONSTRAINT FK_TipoDocumento_TO_Inspector
    FOREIGN KEY (CodTipoDoc)
    REFERENCES TipoDocumento (CodTipoDoc)
GO

ALTER TABLE Observación
  ADD CONSTRAINT FK_Cilindro_TO_Observación
    FOREIGN KEY (CodCilindro)
    REFERENCES Cilindro (CodCilindro)
GO

ALTER TABLE Observación
  ADD CONSTRAINT FK_Inspección_TO_Observación
    FOREIGN KEY (CodInspección)
    REFERENCES Inspección (CodInspección)
GO

ALTER TABLE Observación
  ADD CONSTRAINT FK_TipoFalla_TO_Observación
    FOREIGN KEY (CodFalla)
    REFERENCES TipoFalla (CodFalla)
GO

ALTER TABLE PlantaEnvasadora
  ADD CONSTRAINT FK_Ubigeo_TO_PlantaEnvasadora
    FOREIGN KEY (CodUbigeo)
    REFERENCES Ubigeo (CodUbigeo)
GO

ALTER TABLE Sanción
  ADD CONSTRAINT FK_Infracción_TO_Sanción
    FOREIGN KEY (CodInfracción)
    REFERENCES Infracción (CodInfracción)
GO

ALTER TABLE Subsanación
  ADD CONSTRAINT FK_Observación_TO_Subsanación
    FOREIGN KEY (CodObservación)
    REFERENCES Observación (CodObservación)
GO

ALTER TABLE Subsanación
  ADD CONSTRAINT FK_Usuario_TO_Subsanación
    FOREIGN KEY (CodUsuario)
    REFERENCES Usuario (CodUsuario)
GO

ALTER TABLE TipoFalla
  ADD CONSTRAINT FK_NivelRiesgo_TO_TipoFalla
    FOREIGN KEY (CodNivelRiesgo)
    REFERENCES NivelRiesgo (CodNivelRiesgo)
GO

ALTER TABLE TipoFalla_Acción
  ADD CONSTRAINT FK_AcciónRecomendada_TO_TipoFalla_Acción
    FOREIGN KEY (CodAcción)
    REFERENCES AcciónRecomendada (CodAcción)
GO

ALTER TABLE TipoFalla_Acción
  ADD CONSTRAINT FK_TipoFalla_TO_TipoFalla_Acción
    FOREIGN KEY (CodFalla)
    REFERENCES TipoFalla (CodFalla)
GO

ALTER TABLE TipoInfracción
  ADD CONSTRAINT FK_NivelGravedad_TO_TipoInfracción
    FOREIGN KEY (CodNivelGravedad)
    REFERENCES NivelGravedad (CodNivelGravedad)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT FK_PlantaEnvasadora_TO_Usuario
    FOREIGN KEY (CodPlan)
    REFERENCES PlantaEnvasadora (CodPlan)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT FK_Rol_TO_Usuario
    FOREIGN KEY (CodRol)
    REFERENCES Rol (CodRol)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT FK_TipoDocumento_TO_Usuario
    FOREIGN KEY (CodTipoDoc)
    REFERENCES TipoDocumento (CodTipoDoc)
GO

ALTER TABLE Válvula
  ADD CONSTRAINT FK_Cilindro_TO_Válvula
    FOREIGN KEY (CodCilindro)
    REFERENCES Cilindro (CodCilindro)
GO

