import { EMAIL, LINKEDIN } from "../site";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-[#c9d5e3]">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-white">Kamora Technologies</p>
          <p className="mt-1 text-[15px]">Kochi, Kerala, India</p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
          <a href={`mailto:${EMAIL}`} className="py-2 hover:text-white">
            {EMAIL}
          </a>
          <a href={LINKEDIN} className="py-2 hover:text-white">
            LinkedIn
          </a>
        </div>
        <p className="text-[15px]">&copy; {new Date().getFullYear()} Kamora Technologies</p>
      </div>
    </footer>
  );
}
