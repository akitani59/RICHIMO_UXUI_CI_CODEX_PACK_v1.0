import type { MachineSnapshot } from "@/domain/machine/contracts";

export type BranchCapability =
  | "SELF_SERVICE_WASH"
  | "SELF_SERVICE_DRY"
  | "WATER_VENDING"
  | "ICE_VENDING"
  | "EV_CHARGING"
  | "LAUNDRY_LOCKER"
  | "DROP_OFF_LAUNDRY"
  | "PICKUP_DELIVERY"
  | "MEMBERSHIP"
  | "COUPON"
  | "COIN_PAYMENT"
  | "QR_PAYMENT";

export type ServiceDefinition = {
  id: "wash" | "dry" | "water" | "ice";
  capability: BranchCapability;
  name: string;
  description: string;
};

export type ProgramDefinition = {
  id: "standard" | "warm" | "quick";
  name: string;
  suitableFor: string;
  temperature: string;
  durationMinutes: number;
  price: number;
};

export const demoBranch = {
  id: "branch-sukhumvit",
  name: "RICHIMO สุขุมวิท 71",
  address: "ใกล้ทางเข้าสาขา ถนนสุขุมวิท 71",
  capabilities: [
    "SELF_SERVICE_WASH",
    "SELF_SERVICE_DRY",
    "QR_PAYMENT",
    "COIN_PAYMENT",
    "COUPON",
  ] satisfies BranchCapability[],
};

export const serviceCatalog: readonly ServiceDefinition[] = [
  {
    id: "wash",
    capability: "SELF_SERVICE_WASH",
    name: "ซักผ้า",
    description: "เลือกเครื่องและโปรแกรมที่เหมาะกับคุณ",
  },
  {
    id: "dry",
    capability: "SELF_SERVICE_DRY",
    name: "อบผ้า",
    description: "อบผ้าให้แห้งพร้อมใช้งาน",
  },
  {
    id: "water",
    capability: "WATER_VENDING",
    name: "ตู้น้ำดื่ม",
    description: "บริการน้ำดื่มสะอาด",
  },
  {
    id: "ice",
    capability: "ICE_VENDING",
    name: "ตู้น้ำแข็ง",
    description: "บริการน้ำแข็งอัตโนมัติ",
  },
];

export const programs: readonly ProgramDefinition[] = [
  {
    id: "standard",
    name: "ซักมาตรฐาน",
    suitableFor: "เหมาะสำหรับเสื้อผ้าทั่วไป",
    temperature: "น้ำอุณหภูมิปกติ",
    durationMinutes: 35,
    price: 60,
  },
  {
    id: "warm",
    name: "ซักน้ำอุ่น",
    suitableFor: "เหมาะสำหรับผ้าที่ต้องการดูแลเพิ่ม",
    temperature: "40°C",
    durationMinutes: 42,
    price: 75,
  },
  {
    id: "quick",
    name: "ซักด่วน",
    suitableFor: "เหมาะสำหรับผ้าน้อยและไม่สกปรกมาก",
    temperature: "น้ำอุณหภูมิปกติ",
    durationMinutes: 25,
    price: 50,
  },
];

export const demoMachines: readonly MachineSnapshot[] = [
  {
    machineId: "washer-03",
    branchId: demoBranch.id,
    state: "AVAILABLE",
    observedAt: "2026-06-16T00:00:00.000Z",
    lastEventId: "event-machine-03-ready",
  },
  {
    machineId: "washer-04",
    branchId: demoBranch.id,
    state: "MAINTENANCE",
    observedAt: "2026-06-16T00:00:00.000Z",
    lastEventId: "event-machine-04-maintenance",
  },
];

export function getEnabledServices(capabilities: readonly BranchCapability[]) {
  return serviceCatalog.filter((service) =>
    capabilities.includes(service.capability),
  );
}

export function getProgram(programId: string | null | undefined) {
  return programs.find((program) => program.id === programId) ?? null;
}

export function getMachine(machineId: string | null | undefined) {
  return demoMachines.find((machine) => machine.machineId === machineId) ?? null;
}
