-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: foodshare_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `categorias`
--

DROP TABLE IF EXISTS `categorias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categorias` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categorias`
--

LOCK TABLES `categorias` WRITE;
/*!40000 ALTER TABLE `categorias` DISABLE KEYS */;
INSERT INTO `categorias` VALUES (18,'Abarrotes'),(19,'Frutas'),(20,'Verduras'),(21,'Lácteos'),(22,'Bebidas'),(23,'Panadería'),(24,'Conservas'),(25,'Carnes');
/*!40000 ALTER TABLE `categorias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `donaciones`
--

DROP TABLE IF EXISTS `donaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `donaciones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `cantidad` int DEFAULT NULL,
  `descripcion` varchar(500) DEFAULT NULL,
  `estado` enum('DISPONIBLE','RESERVADA','EN_ENTREGA','ENTREGADA') DEFAULT NULL,
  `fecha_registro` datetime(6) DEFAULT NULL,
  `fecha_vencimiento` date DEFAULT NULL,
  `titulo` varchar(255) DEFAULT NULL,
  `categoria_id` bigint DEFAULT NULL,
  `usuario_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKper6aw44a71tpyqijykuqgpif` (`categoria_id`),
  KEY `FKjpnhxmv4mgfkq83md41i1kf88` (`usuario_id`),
  CONSTRAINT `FKjpnhxmv4mgfkq83md41i1kf88` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `FKper6aw44a71tpyqijykuqgpif` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=131 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `donaciones`
--

LOCK TABLES `donaciones` WRITE;
/*!40000 ALTER TABLE `donaciones` DISABLE KEYS */;
INSERT INTO `donaciones` VALUES (111,25,'Sacos de arroz de 5kg','ENTREGADA','2026-07-10 17:39:53.000000','2026-08-20','Arroz Costeño',18,3),(112,15,'Bolsas de azúcar','ENTREGADA','2026-07-10 17:39:53.000000','2026-08-18','Azúcar Rubia',18,3),(113,30,'Paquetes de fideos','ENTREGADA','2026-07-10 17:39:53.000000','2026-09-01','Fideos Don Vittorio',18,3),(115,10,'Javas de plátanos frescos','ENTREGADA','2026-07-10 17:39:53.000000','2026-07-20','Plátanos',19,3),(116,18,'Cajas de manzanas','ENTREGADA','2026-07-10 17:39:53.000000','2026-07-25','Manzanas',19,3),(117,14,'Frutas recién cosechadas','ENTREGADA','2026-07-10 17:39:53.000000','2026-07-28','Mandarinas',19,3),(118,16,'Bolsas de naranjas','RESERVADA','2026-07-10 17:39:53.000000','2026-07-30','Naranjas',19,3),(121,15,'Cajas de zanahorias','ENTREGADA','2026-07-10 17:39:53.000000','2026-07-29','Zanahorias',20,3),(122,12,'Lechugas frescas','DISPONIBLE','2026-07-10 17:39:53.000000','2026-07-18','Lechugas',20,3),(123,24,'Cajas de leche evaporada','DISPONIBLE','2026-07-10 17:39:53.000000','2026-09-05','Leche Gloria',21,3),(124,8,'Bloques de queso','DISPONIBLE','2026-07-10 17:39:53.000000','2026-07-26','Queso Fresco',21,3),(125,10,'Botellas de yogurt','DISPONIBLE','2026-07-10 17:39:53.000000','2026-08-05','Yogurt',21,3),(126,30,'Paquetes de agua','DISPONIBLE','2026-07-10 17:39:53.000000','2026-12-30','Agua San Luis',22,3),(127,20,'Botellas surtidas','DISPONIBLE','2026-07-10 17:39:53.000000','2026-10-15','Gaseosas',22,3),(128,40,'Bolsas de pan','DISPONIBLE','2026-07-10 17:39:53.000000','2026-07-15','Pan Francés',23,3),(129,25,'Latas de atún','DISPONIBLE','2026-07-10 17:39:53.000000','2027-01-20','Atún Florida',24,3),(130,10,'Pollos listos para consumo','DISPONIBLE','2026-07-10 17:39:53.000000','2026-08-10','Pollo Congelado',25,3);
/*!40000 ALTER TABLE `donaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `solicitudes`
--

DROP TABLE IF EXISTS `solicitudes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `solicitudes` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `estado` enum('PENDIENTE','ACEPTADA','RECHAZADA','CONFIRMADA') DEFAULT NULL,
  `fecha_solicitud` datetime(6) DEFAULT NULL,
  `observacion` varchar(300) DEFAULT NULL,
  `donacion_id` bigint DEFAULT NULL,
  `usuario_id` bigint DEFAULT NULL,
  `fecha_confirmacion` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK1wddtw8j8oxcp6owtsyejied2` (`donacion_id`),
  KEY `FK39q1f7eknic500nwureq0bjlq` (`usuario_id`),
  CONSTRAINT `FK1wddtw8j8oxcp6owtsyejied2` FOREIGN KEY (`donacion_id`) REFERENCES `donaciones` (`id`),
  CONSTRAINT `FK39q1f7eknic500nwureq0bjlq` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `solicitudes`
--

LOCK TABLES `solicitudes` WRITE;
/*!40000 ALTER TABLE `solicitudes` DISABLE KEYS */;
INSERT INTO `solicitudes` VALUES (54,'CONFIRMADA','2026-07-10 17:40:53.212696','Solicitud enviada',111,4,'2026-07-10 17:42:25.948133'),(55,'CONFIRMADA','2026-07-10 17:40:54.558251','Solicitud enviada',112,4,'2026-07-10 17:42:31.242261'),(56,'CONFIRMADA','2026-07-10 17:40:55.755636','Solicitud enviada',113,4,'2026-07-10 17:43:42.822655'),(58,'CONFIRMADA','2026-07-10 17:45:09.414201','Solicitud enviada',115,4,'2026-07-10 17:46:07.546549'),(59,'CONFIRMADA','2026-07-10 17:45:10.946147','Solicitud enviada',116,4,'2026-07-10 18:34:39.433379'),(60,'RECHAZADA','2026-07-10 18:31:39.708785','Solicitud enviada',117,4,NULL),(62,'CONFIRMADA','2026-07-10 18:33:32.568382','Solicitud enviada',117,4,'2026-07-10 18:34:44.095138'),(63,'RECHAZADA','2026-07-10 23:19:19.141664','Solicitud enviada',118,4,NULL),(64,'CONFIRMADA','2026-07-10 23:19:47.899139','Solicitud enviada',121,4,'2026-07-10 23:25:00.271115'),(65,'ACEPTADA','2026-07-10 23:20:30.891702','Solicitud enviada',118,4,NULL);
/*!40000 ALTER TABLE `solicitudes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `apellido` varchar(255) NOT NULL,
  `correo` varchar(255) NOT NULL,
  `fecha_registro` datetime(6) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('ADMIN','DONANTE','ORGANIZACION') DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKcdmw5hxlfj78uf4997i3qyyw5` (`correo`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (2,'Torres','alexistorres@gmail.com','2026-07-09 12:43:10.000000','Alexis','12345','ADMIN','999999999'),(3,'Lopez','juanlopez@gmail.com','2026-07-09 16:12:27.483971','Juan','54321','DONANTE','123456654'),(4,'Perez','omarperez@gmail.com','2026-07-09 16:15:24.111763','Omar','54321','ORGANIZACION','987654321'),(5,'Rojas','jhonrojas@gmail.com','2026-07-09 20:57:48.834616','Jhon','54321','DONANTE','123456789');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-07-11  0:42:11
