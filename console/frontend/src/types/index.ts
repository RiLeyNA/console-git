// User Types
export interface User {
  id: number;
  fid: number | null;
  department: number | null;
  steamId: string | null;
  mutedButtons: number;
  notebook: string | null;
  name: string | null;
  wallpaper: string;
}

// Character Types
export interface Character {
  id: number;
  owner: number | null;
  name: string | null;
  birth: string;
  sex: number;
  race: number;
  drivingLicense: number;
  gunLicense: number;
  address: string;
  work: string;
  description: string;
  ssn: string;
  medDiseases: string;
  medAllergy: string;
  medDrugs: string;
  medContact: string;
  medHeight: string;
  medWeight: string;
  image: string;
}

export interface CharacterVehicle {
  id: number;
  owner: number;
  charId: number;
  mark: string;
  model: string;
  plate: string;
  color: string;
  description: string;
  vin: string;
}

export interface CharacterWeapon {
  id: number;
  owner: number;
  charId: number;
  model: string;
  serial: string;
}

// Situation Types
export interface Situation {
  id: number;
  creator: number | null;
  street: string | null;
  intersectedStreet: string | null;
  block: string | null;
  issuerName: string | null;
  description: string | null;
  displayTitle: string | null;
  displayType: string | null;
  status: number;
  code4: number;
}

export interface SituationAttached {
  id: number;
  sitId: number | null;
  unitId: number | null;
  arrived: number | null;
}

export interface SituationLog {
  id: number;
  sitId: number | null;
  isAuto: number | null;
  creatorName: string | null;
  message: string | null;
}

// Unit Types
export interface Unit {
  id: number;
  uid: number | null;
  type: number | null;
  status: number | null;
  dept: number | null;
}

// BOLO Types
export interface BoloPeople {
  id: number;
  creator: number | null;
  target: string | null;
  reason: string | null;
  description: string | null;
  lastLocation: string | null;
  priority: number | null;
}

export interface BoloVehicle {
  id: number;
  creator: number | null;
  target: string | null;
  reason: string | null;
  description: string | null;
  lastLocation: string | null;
  priority: number | null;
}

// Citation Types
export interface Citation {
  id: number;
  charId: number;
  creator: number;
  reasons: string;
  time: string;
  details: string;
  amount: number;
  location: string;
  title: string;
  payTime: number | null;
  status: number | null;
  createdTime: number;
}

// Warrant Types
export interface Warrant {
  id: number;
  type: number;
  name: string;
  description: string;
  issuedBy: number;
  date: string;
  status: number;
  additional: string;
}

// Department Types
export interface Department {
  id: number;
  name: string | null;
  groups: string | null;
  trainingField: string | null;
  type: number | null;
  supervisorGroup: number | null;
}

// Settings Types
export interface ServerStatus {
  signal100: boolean;
  panic: boolean;
  priority: boolean;
  gamezone: string;
}
