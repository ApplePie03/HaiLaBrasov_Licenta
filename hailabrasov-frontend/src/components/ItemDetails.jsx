import { Calendar, Clock, MapPin, Tag, Users } from "lucide-react";

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("ro-RO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
};

const formatTime = (timeStr) => {
  if (!timeStr) return null;
  const parts = timeStr.split(":");
  if (parts.length >= 2) return `${parts[0]}:${parts[1]}`;
  return timeStr;
};

const ItemDetails = ({ item, isEvent = false }) => {
  const infoConfig = isEvent
    ? [
        { id: 1, label: "Data", value: formatDate(item.date), icon: Calendar },
        { id: 2, label: "Ora", value: formatTime(item.time), icon: Clock },
        {
          id: 3,
          label: "Locație",
          value: item.location || item.address,
          icon: MapPin,
        },
        {
          id: 4,
          label: "Preț Bilet",
          value: !item.price
            ? null
            : item.price === "Gratuit"
              ? "Gratuit"
              : `${item.price} RON`,
          icon: Tag,
        },
        { id: 5, label: "Organizator", value: item.organizer, icon: Users },
      ]
    : [
        {
          id: 1,
          label: "Adresă",
          value: item.address || item.location,
          icon: MapPin,
        },
      ];

  return (
    <section className="flex flex-col rounded-xl bg-[#FFFBF4] shadow-lg justify-self-center w-full">
      {/* titlu */}
      <h2 className="text-[#8B4513] font-semibold text-3xl lg:text-4xl p-6 lg:p-8 mt-2 text-left">
        {isEvent ? "Detalii Eveniment" : "Detalii Locație"}
      </h2>

      <p className="text-[#654321] px-6 py-2 lg:px-8 lg:text-lg leading-loose text-left whitespace-pre-line">
        {item.description || "Descrierea nu este disponibilă pentru moment."}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 px-5 gap-4 my-5">
        {infoConfig.map((card) => {
          const Icon = card.icon;

          if (!card.value) return null;

          return (
            <div
              key={card.id}
              className="flex flex-col rounded-xl p-4 bg-amber-100/70 last:md:col-span-2"
            >
              <div className="flex flex-row items-center gap-2 ml-2 mb-2">
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-amber-900" />
                <p className="text-amber-900 lg:text-lg font-semibold">
                  {card.label}
                </p>
              </div>
              <p className="text-[#654321] ml-2 lg:text-lg text-left">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ItemDetails;
