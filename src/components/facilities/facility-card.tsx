import { Facility } from "@/lib/types";
import { useRouter } from "next/navigation";

type FacilityCardProps = {
  facility: Facility;
};

export default function FacilityCard({
  facility,
}: FacilityCardProps) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/facilities/${facility.id}`)}
      className="relative group cursor-pointer overflow-hidden rounded-2xl w-[480px] md:w-full aspect-[3/2] flex-shrink-0 snap-center">
      {/* IMAGE */}
      <img
        crossOrigin="anonymous"
        src={`${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/facilities/${facility.id}.webp`}
        alt={facility.name}
        className="
          w-full h-full object-cover
          transition duration-500
          group-hover:scale-105
        "
      />

      {/* DARK OVERLAY */}
      <div
        className="absolute inset-0 bg-black/20 group-hover:bg-black/45 transition duration-300
        "
      />

      {/* GRADIENT SHADOW */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent
        "
      />

      {/* CONTENT */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5 md:p-6 text-white transition duration-300
        "
      >
        <h2
          className="
            text-xl md:text-2xl font-bold text-white drop-shadow-lg

            opacity-100 translate-y-0

            md:opacity-0 md:translate-y-6
            md:group-hover:translate-y-0
            md:group-hover:opacity-100

            transition duration-300
          "
        >
          {facility.name}
        </h2>

        <p
          className="
            mt-2 text-sm text-white/80 leading-relaxed

            opacity-100

            md:opacity-0 md:group-hover:opacity-100

            transition duration-300
          "
        >
          Available for booking anytime through our digital reservation
          system.
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/facilities/${facility.id}`);
          }}
          className="
            mt-4 px-4 py-2 rounded-lg
            bg-white text-black
            text-sm font-medium
            hover:bg-white/90
            transition

            opacity-100

            md:opacity-0 md:group-hover:opacity-100

            cursor-pointer
          "
        >
          Check Availability
        </button>
      </div>
    </div>
  );
}