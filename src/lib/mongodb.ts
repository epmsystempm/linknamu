import { MongoClient, type Collection } from "mongodb";

const DB_NAME = "EELMongoDB";
const COLLECTION_NAME = "clicks";

export type ClickDoc = {
  _id: string; // 링크 id (src/data/profile.ts의 id)
  count: number;
};

// 개발 모드에서 코드가 다시 로드될 때마다 연결이 새로 생기지 않도록 전역에 보관
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 없습니다 (.env.local 확인)");
    }
    globalForMongo._mongoClientPromise = new MongoClient(uri)
      .connect()
      .catch((error) => {
        // 연결에 실패하면 다음 요청에서 다시 시도
        globalForMongo._mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db(DB_NAME).collection<ClickDoc>(COLLECTION_NAME);
}
