import Link from "next/link";
import { ModeToggle } from "./ModeToggle";

export default async function Appbar() {
  return (
    <div className="flex justify-between items-center p-7 shadow-sm">
      <Link href="/">
        <h2 className="text-xl text-primary font-semibold">Seo Validator</h2>
      </Link>
      <div className="flex gap-5 items-center ">
        <ModeToggle />
        <Link href="/manual-check">
          <h2 className="cursor-pointer">Manually</h2>
        </Link>
        <Link href="/url-check">
          <h2 className="cursor-pointer">URL</h2>
        </Link>
      </div>
    </div>
  );
}
