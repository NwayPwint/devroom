import { MongoClient } from "mongodb";

export default async function handler(_req: any, res: any) {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    return res.status(500).json({ url: "http://localhost:4000" });
  }
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db();
    const config = await db
      .collection("configs")
      .findOne({ key: "backend_url" });
    return res.status(200).json({
      url: config?.url || "http://localhost:4000",
    });
  } catch (error) {
    console.error("Failed to fetch backend URL:", error);
    return res.status(500).json({ url: "http://localhost:4000" });
  } finally {
    await client.close();
  }
}
