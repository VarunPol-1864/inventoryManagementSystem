-- CreateTable
CREATE TABLE `EventDetails` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `event_date` DATETIME(3) NOT NULL,
    `event_time` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `menus` VARCHAR(191) NOT NULL,
    `expected_count` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `EventItems` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `item` VARCHAR(191) NOT NULL,
    `quantity` INTEGER NOT NULL,
    `unit` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `event_id` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `EventItems` ADD CONSTRAINT `EventItems_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `EventDetails`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
