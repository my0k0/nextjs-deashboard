import { lusitana } from "./font";
import { GlobeAltIcon } from '@heroicons/react/24/outline';

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex items-center leading-none text-white`}>
      <GlobeAltIcon className="h-12 w-12 rotate-15 text-black" />
      <p className="text-[44px] text-black">Acme</p>
    </div>
  );
}
