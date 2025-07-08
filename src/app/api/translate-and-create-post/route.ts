import { NextRequest, NextResponse } from "next/server";
import { getAuthContext, requireAuth } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase";
import { v2 as TranslateAPI } from "@google-cloud/translate";
import { gql, GraphQLClient } from "graphql-request";

const translate = new TranslateAPI.Translate({
  keyFilename: "shootinggame-1547031803800-9d72557efb72.json",
});

interface ParsedRecord {
  word: string;
  sentence: string;
}

// 🔍 Google Custom Search config
const GOOGLE_API_KEY = "AIzaSyDhSPErqY29GpIKJaydpbzPmszuequWors";
const CUSTOM_SEARCH_CX = "005357025438319005378:47442hllu9g";

// 🔍 Fetch image from Google Custom Search
async function fetchImageUrl(word: string): Promise<string | null> {
  const url = `https://www.googleapis.com/customsearch/v1?start=1&num=1&key=${GOOGLE_API_KEY}&cx=${CUSTOM_SEARCH_CX}&searchType=image&imgSize=large&q=${encodeURIComponent(
    word
  )}`;

  try {
    const res = await fetch(url);
    const json = await res.json();

    if (json.items && json.items.length > 0) {
      return json.items[0].link;
    }
  } catch (err) {
    console.error(`Error fetching image for word "${word}":`, err);
  }

  return null;
}

function parseCSV(csv: string): ParsedRecord[] {
  const lines = csv.split("\n").filter((line) => line.trim() !== "");
  const records: ParsedRecord[] = [];

  for (const [index, line] of lines.entries()) {
    const parts = line.split(",").map((p) => p.trim());

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error(`Invalid format on line ${index + 1}: "${line}"`);
    }

    const [word, sentence] = parts;
    records.push({ word, sentence });
  }

  return records;
}

async function translateText(text: string[], targetLanguage: string = "zh-CN") {
  const [translations] = await translate.translate(text, targetLanguage);
  return translations;
}

export async function POST(request: NextRequest) {
  try {
    const authContext = await getAuthContext(request);
    const user = requireAuth(authContext);

    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const allowedTypes = ["text/csv", "text/plain"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only CSV and TXT are allowed." },
        { status: 400 }
      );
    }

    const fileName = file.name;
    const fileContent = await file.text();

    const records = parseCSV(fileContent);
    const words = records.map((r) => r.word);
    const sentences = records.map((r) => r.sentence);

    const [translatedWords, translatedSentences] = await Promise.all([
      translateText(words),
      translateText(sentences),
    ]);

    // 👇 Fetch images in parallel
    const imageUrls = await Promise.all(words.map(fetchImageUrl));

    const content = records.map((record, index) => ({
      word: record.word,
      word_in_native_language: translatedWords[index],
      image_url: imageUrls[index],
      sentence: record.sentence,
      sentence_in_native_language: translatedSentences[index],
    }));

    const client = new GraphQLClient(
      new URL("/api/graphql", request.url).toString(),
      {
        headers: {
          Authorization: request.headers.get("Authorization") || "",
        },
      }
    );

    const mutation = gql`
      mutation CreatePost($input: CreatePostInput!) {
        createPost(input: $input) {
          id
        }
      }
    `;

    const variables = {
      input: {
        title: fileName,
        content: JSON.stringify(content),
      },
    };

    await client.request(mutation, variables);

    return NextResponse.json({ message: "Book uploaded successfully" });
  } catch (error: any) {
    console.error("Upload API error:", error);

    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: error.message === "Authentication required" ? 401 : 500 }
    );
  }
}
