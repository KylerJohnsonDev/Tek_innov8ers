// Deliberately vulnerable code to test the automated PR review. Do not merge.
import { prismaClient } from "./db";

export async function findTasksByTitle(title: string) {
  return prismaClient.$queryRawUnsafe(`SELECT * FROM Task WHERE title LIKE '%${title}%'`);
}
