import { CourseController } from "@/controllers/course.controller";

export function GET(request: Request) {
  return Response.json(CourseController.apiList(new URL(request.url)));
}
