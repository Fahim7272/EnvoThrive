-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 02, 2025 at 04:03 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `plant_monitoring`
--

-- --------------------------------------------------------

--
-- Table structure for table `sensor_data`
--

CREATE TABLE `sensor_data` (
  `id` int(11) NOT NULL,
  `temperature` float NOT NULL,
  `humidity` float NOT NULL,
  `soil_moisture` int(11) NOT NULL,
  `light_intensity` int(11) NOT NULL,
  `timestamp` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sensor_data`
--

INSERT INTO `sensor_data` (`id`, `temperature`, `humidity`, `soil_moisture`, `light_intensity`, `timestamp`) VALUES
(1, 25.5, 60.2, 45, 75, '2025-09-02 12:50:45'),
(2, 26.1, 58.7, 42, 82, '2025-09-02 12:50:45'),
(3, 24.8, 62.1, 48, 68, '2025-09-02 12:50:45'),
(4, 0, 0, 0, 83, '2025-09-02 14:40:55'),
(5, 0, 0, 0, 84, '2025-09-02 14:41:25'),
(6, 0, 0, 0, 84, '2025-09-02 14:41:55'),
(7, 0, 0, 0, 84, '2025-09-02 14:42:26'),
(8, 0, 0, 100, 91, '2025-09-02 14:42:56'),
(9, 0, 0, 100, 93, '2025-09-02 14:43:26'),
(10, 0, 0, 0, 83, '2025-09-02 14:43:57'),
(11, 0, 0, 0, 88, '2025-09-02 14:44:27'),
(12, 0, 0, 0, 88, '2025-09-02 14:44:57'),
(13, 0, 0, 0, 89, '2025-09-02 14:45:27'),
(14, 0, 0, 100, 89, '2025-09-02 14:45:58'),
(15, 0, 0, 0, 91, '2025-09-02 14:46:28'),
(16, 0, 0, 0, 91, '2025-09-02 14:46:58'),
(17, 0, 0, 0, 92, '2025-09-02 14:47:29'),
(18, 0, 0, 0, 91, '2025-09-02 14:47:59'),
(19, 0, 0, 0, 92, '2025-09-02 14:48:29'),
(20, 0, 0, 0, 91, '2025-09-02 14:48:59');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `sensor_data`
--
ALTER TABLE `sensor_data`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_timestamp` (`timestamp`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `sensor_data`
--
ALTER TABLE `sensor_data`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
