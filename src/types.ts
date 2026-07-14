export interface RunUser {
  uid: string;
  displayName: string;
  photoURL: string;
}

export interface RunRecord {
  id: string;
  uid: string;
  displayName: string;
  photoURL: string;
  date: string;
  distanceKm: number;
  durationMin: number;
  memo: string;
  createdAt: number;
  boostUids: string[];
  boostCount: number;
}

export interface Comment {
  id: string;
  recordId: string;
  uid: string;
  displayName: string;
  photoURL: string;
  text: string;
  createdAt: number;
}
