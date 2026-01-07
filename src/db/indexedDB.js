import { openDB } from "idb";

const dbPromise = openDB("examsDB", 1, {
  upgrade(db) {
    db.createObjectStore("exams", { keyPath: "id", autoIncrement: true });
  },
});

export async function saveExamsToDB(exams) {
  const db = await dbPromise;
  const tx = db.transaction("exams", "readwrite");
  const store = tx.objectStore("exams");
  await store.clear();
  for (const exam of exams) await store.put(exam);
  await tx.done;
}

export async function loadExamsFromDB() {
  const db = await dbPromise;
  return await db.getAll("exams");
}
