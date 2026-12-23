import { serverRunInterview, DifyServerError } from "@/lib/difyServer";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { jd?: string; file_id?: string };

    if (!body.jd?.trim()) {
      return Response.json({ error: "Paste the job description to continue." }, { status: 400 });
    }
    if (!body.file_id) {
      return Response.json({ error: "Upload your resume to continue." }, { status: 400 });
    }

    const output = await serverRunInterview(body.jd, body.file_id);
    return Response.json({ output });
  } catch (err) {
    const status = err instanceof DifyServerError ? err.status : 500;
    const message = status === 429
      ? "Too many requests. Wait a moment and try again."
      : "We couldn’t prepare your interview questions. Please try again.";
    return Response.json({ error: message, code: err instanceof DifyServerError ? "DIFY_ERROR" : "INTERNAL" }, { status });
  }
}
