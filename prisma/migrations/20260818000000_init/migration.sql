CREATE TABLE "contracts" (
    "id" TEXT NOT NULL,
    "contract_no" TEXT NOT NULL,
    "client_name" TEXT NOT NULL,
    "otr" DECIMAL(18,2) NOT NULL,
    "dp_percent" DECIMAL(5,2) NOT NULL,
    "dp_amount" DECIMAL(18,2) NOT NULL,
    "tenor_months" INTEGER NOT NULL,
    "annual_interest_rate" DECIMAL(7,4) NOT NULL,
    "principal_amount" DECIMAL(18,2) NOT NULL,
    "total_interest" DECIMAL(18,2) NOT NULL,
    "total_financed" DECIMAL(18,2) NOT NULL,
    "base_installment_amount" DECIMAL(18,2) NOT NULL,
    "first_due_date" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,
    CONSTRAINT "contracts_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "contracts_otr_check" CHECK ("otr" > 0),
    CONSTRAINT "contracts_dp_percent_check" CHECK ("dp_percent" >= 0 AND "dp_percent" <= 100),
    CONSTRAINT "contracts_tenor_check" CHECK ("tenor_months" > 0)
);

CREATE TABLE "installment_schedules" (
    "id" TEXT NOT NULL,
    "contract_id" TEXT NOT NULL,
    "installment_no" INTEGER NOT NULL,
    "installment_amount" DECIMAL(18,2) NOT NULL,
    "due_date" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "installment_schedules_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "installment_schedules_number_check" CHECK ("installment_no" > 0),
    CONSTRAINT "installment_schedules_amount_check" CHECK ("installment_amount" > 0)
);

CREATE TABLE "payments" (
    "id" TEXT NOT NULL,
    "installment_id" TEXT NOT NULL,
    "amount" DECIMAL(18,2) NOT NULL,
    "paid_at" DATE NOT NULL,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "payments_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "payments_amount_check" CHECK ("amount" > 0)
);

CREATE UNIQUE INDEX "contracts_contract_no_key" ON "contracts"("contract_no");
CREATE UNIQUE INDEX "installment_schedules_contract_id_installment_no_key" ON "installment_schedules"("contract_id", "installment_no");
CREATE INDEX "installment_schedules_contract_id_due_date_idx" ON "installment_schedules"("contract_id", "due_date");
CREATE UNIQUE INDEX "payments_installment_id_key" ON "payments"("installment_id");

ALTER TABLE "installment_schedules"
ADD CONSTRAINT "installment_schedules_contract_id_fkey"
FOREIGN KEY ("contract_id") REFERENCES "contracts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "payments"
ADD CONSTRAINT "payments_installment_id_fkey"
FOREIGN KEY ("installment_id") REFERENCES "installment_schedules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
