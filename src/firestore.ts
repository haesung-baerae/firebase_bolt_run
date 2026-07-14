import {
  collection,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
  serverTimestamp,
  getDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { RunRecord, Comment, RunUser } from './types';

const RUNS = 'run_bolt';
const COMMENTS = 'comments';

export function subscribeRuns(cb: (records: RunRecord[]) => void) {
  const q = query(collection(db, RUNS), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => {
    const records = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: data.uid,
        displayName: data.displayName,
        photoURL: data.photoURL,
        date: data.date,
        distanceKm: data.distanceKm,
        durationMin: data.durationMin,
        memo: data.memo,
        createdAt:
          data.createdAt instanceof Timestamp
            ? data.createdAt.toMillis()
            : typeof data.createdAt === 'number'
              ? data.createdAt
              : Date.now(),
        boostUids: data.boostUids ?? [],
        boostCount: (data.boostUids ?? []).length,
      } as RunRecord;
    });
    cb(records);
  });
}

export async function addRun(
  user: RunUser,
  data: { date: string; distanceKm: number; durationMin: number; memo: string },
) {
  await addDoc(collection(db, RUNS), {
    uid: user.uid,
    displayName: user.displayName,
    photoURL: user.photoURL,
    date: data.date,
    distanceKm: data.distanceKm,
    durationMin: data.durationMin,
    memo: data.memo,
    createdAt: serverTimestamp(),
    boostUids: [],
  });
}

export async function deleteRun(recordId: string) {
  await deleteDoc(doc(db, RUNS, recordId));
}

export async function toggleBoost(recordId: string, uid: string, hasBoosted: boolean) {
  const ref = doc(db, RUNS, recordId);
  if (hasBoosted) {
    await updateDoc(ref, { boostUids: arrayRemove(uid) });
  } else {
    await updateDoc(ref, { boostUids: arrayUnion(uid) });
  }
}

export function subscribeComments(recordId: string, cb: (comments: Comment[]) => void) {
  const q = query(collection(db, RUNS, recordId, COMMENTS), orderBy('createdAt', 'asc'));
  return onSnapshot(q, (snap) => {
    const comments = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        recordId,
        uid: data.uid,
        displayName: data.displayName,
        photoURL: data.photoURL,
        text: data.text,
        createdAt:
          data.createdAt instanceof Timestamp
            ? data.createdAt.toMillis()
            : typeof data.createdAt === 'number'
              ? data.createdAt
              : Date.now(),
      } as Comment;
    });
    cb(comments);
  });
}

export async function addComment(
  recordId: string,
  user: RunUser,
  text: string,
) {
  await addDoc(collection(db, RUNS, recordId, COMMENTS), {
    uid: user.uid,
    displayName: user.displayName,
    photoURL: user.photoURL,
    text,
    createdAt: serverTimestamp(),
  });
}

export async function deleteComment(recordId: string, commentId: string) {
  await deleteDoc(doc(db, RUNS, recordId, COMMENTS, commentId));
}

export async function getRunOwnerUid(recordId: string): Promise<string | null> {
  const ref = doc(db, RUNS, recordId);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data().uid;
  return null;
}
