import { Book, UserProgress, User } from "@shared/schema";
import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "DATABASE.json");
const USER_DB_PATH = path.join(process.cwd(), "DATABASEUSER.json");

interface DatabaseSchema {
  books: Book[];
  progress: Record<string, UserProgress>;
}

interface UserDatabaseSchema {
  users: User[];
}

const DEFAULT_DB: DatabaseSchema = {
  books: [
    {
      id: "1",
      title: "The Rebellion",
      author: "Victor Hugo",
      coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
      pdfUrl: "/books/sample.pdf",
      description: "A beautiful translation of Victor Hugo's masterpiece.",
      totalPages: 300,
    },
    {
      id: "2",
      title: "This is My Religion",
      author: "Mahatma Gandhi",
      coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop",
      pdfUrl: "/books/gandhi.pdf",
      description: "The spiritual and philosophical thoughts of Mahatma Gandhi.",
      totalPages: 215,
    }
  ],
  progress: {}
};

const DEFAULT_USER_DB: UserDatabaseSchema = {
  users: [
    { id: "1", username: "admin", password: "$2b$10$Pj2/nC.yp0duV1/FvWb/l.8HpNOmIcbMPNHb98q3HW1KtRYZkeSh." }
  ]
};

async function readDb(): Promise<DatabaseSchema> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if ((error as any).code === "ENOENT") {
      await writeDb(DEFAULT_DB);
      return DEFAULT_DB;
    }
    throw error;
  }
}

async function writeDb(data: DatabaseSchema): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

async function readUserDb(): Promise<UserDatabaseSchema> {
  try {
    const data = await fs.readFile(USER_DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if ((error as any).code === "ENOENT") {
      await fs.writeFile(USER_DB_PATH, JSON.stringify(DEFAULT_USER_DB, null, 2), "utf-8");
      return DEFAULT_USER_DB;
    }
    throw error;
  }
}

export interface IStorage {
  getBooks(): Promise<Book[]>;
  getBook(id: string): Promise<Book | undefined>;
  getProgress(bookId: string): Promise<UserProgress | undefined>;
  updateProgress(bookId: string, currentPage: number): Promise<UserProgress>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: Omit<User, "id">): Promise<User>;
}

export class JsonStorage implements IStorage {
  async getBooks(): Promise<Book[]> {
    const db = await readDb();
    return db.books;
  }

  async getBook(id: string): Promise<Book | undefined> {
    const db = await readDb();
    return db.books.find(b => b.id === id);
  }

  async getProgress(bookId: string): Promise<UserProgress | undefined> {
    const db = await readDb();
    return db.progress[bookId];
  }

  async updateProgress(bookId: string, currentPage: number): Promise<UserProgress> {
    const db = await readDb();
    const progress: UserProgress = {
      bookId,
      currentPage,
      lastRead: new Date().toISOString(),
    };
    db.progress[bookId] = progress;
    await writeDb(db);
    return progress;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const db = await readUserDb();
    return db.users.find(u => u.username === username);
  }

  async createUser(user: Omit<User, "id">): Promise<User> {
    const db = await readUserDb();
    const newUser = { ...user, id: (db.users.length + 1).toString() };
    db.users.push(newUser);
    await fs.writeFile(USER_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
    return newUser;
  }
}

export const storage = new JsonStorage();
