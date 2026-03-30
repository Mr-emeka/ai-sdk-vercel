import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export async function POST(request: Request) {
  try {
    // get the prompt from the request body
    const { prompt } = await request.json();

    /**
     * it's either you use model: 'google/gemini-3-pro-preview"' or model: google('gemini-2.5-flash') but not both
     * - the first one is the old way of doing it and the second one is the new way of doing it
     * - you can choose either one but not both
     */

    const { text } = await generateText({
      // model: 'google/gemini-3-pro-preview"',
      model: google("gemini-2.5-flash"),
      prompt,
    });

    return Response.json({ response: text });
  } catch (error) {
    console.error("Error generating text:", error);
    return Response.json({ error: "Failed to generate text" }, { status: 500 });
  }
}
