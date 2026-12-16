import { HomeController } from "@/controllers/home.controller";
import { HomeView } from "@/views/pages/HomeView";

export default function Page() {
  return <HomeView {...HomeController.index()} />;
}
