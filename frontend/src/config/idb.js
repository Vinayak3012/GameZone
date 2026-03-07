import { openDB } from "idb";

const DB_NAME = import.meta.env.VITE_DB_NAME;
const STORE_NAME = import.meta.env.VITE_STORE_NAME;

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    },
  });
};

export const addUser = async (user) => {
  const db = await initDB();
  return db.put(STORE_NAME, user);
};

export const getUser = async (id) => {
  const db = await initDB();
  return db.get(STORE_NAME, id);
};

export const updateUser = async (user) => {
  const db = await initDB();
  await db.put("users", user);
};

export const deleteUser = async (id) => {
  const db = await initDB();
  await db.delete("users", id);
};

export const getAllUser = async () => {
  const db = await initDB();
  const res = await db.getAll(STORE_NAME);
  console.log(res);
};
