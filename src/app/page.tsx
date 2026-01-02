import Image from "next/image";
import Home1 from "@/app/components/src/assets/pages/Home"
import styles  from "./page.module.css"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black w-full">
      <main className="flex min-h-screen w-full flex-col items-center justify-between dark:bg-black sm:items-start">
        <Home1 />
      </main>
    </div>
  );
}

