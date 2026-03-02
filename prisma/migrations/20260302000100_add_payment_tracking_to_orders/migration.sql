-- Create payment enums
CREATE TYPE "PaymentMethod" AS ENUM ('COD', 'PAYU');
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'FAILED');

-- Add payment tracking fields to orders
ALTER TABLE "orders"
ADD COLUMN "paymentMethod" "PaymentMethod" NOT NULL DEFAULT 'COD',
ADD COLUMN "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN "paymentGateway" TEXT,
ADD COLUMN "paymentTxnId" TEXT,
ADD COLUMN "paymentRefId" TEXT;
