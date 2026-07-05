import { Calendar, MapPin, Navigation } from "lucide-react";

const formatGoogleCalendarDate = (dateString, timeString) => {
  if (!dateString) return "";
  const monthsMap = {
    ianuarie: "01",
    februarie: "02",
    martie: "03",
    aprilie: "04",
    mai: "05",
    iunie: "06",
    iulie: "07",
    august: "08",
    septembrie: "09",
    octombrie: "10",
    noiembrie: "11",
    decembrie: "12",
  };

  const dateParts = dateString.split(" ");
  const day = dateParts[0].padStart(2, "0");
  const monthText = dateParts[1]?.toLowerCase();
  const month = monthsMap[monthText] || "01";
  const year = "2026";
  const cleanTime = timeString ? timeString.replace(":", "") : "0000";
  return `${year}${month}${day}T${cleanTime}00Z`;
};

const ItemPlanner = ({ item, isEvent = false }) => {
  if (!item) return null;

  const targetLocation = isEvent ? item.location || item.address : item.address;
  const targetName = item.name || item.title;

  const handleAddToCalendar = () => {
    if (!isEvent || !item.date) return;
    const baseCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE`;
    const formattedDate = formatGoogleCalendarDate(item.date, item.time);
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: targetName,
      dates: `${formattedDate}/${formattedDate}`,
      location: targetLocation,
    });
    window.open(`${baseCalendarUrl}&${params.toString()}`, "_blank");
  };

  const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(targetLocation + " Brasov")}&zoom=15&size=600x400&markers=color:orange|${encodeURIComponent(targetLocation)}&key=AIzaSyC6C_Ea_szUbV1W4lte9yZkwPESyRf4vlM`;
  const eventLocationUrl = `http://google.com/maps/search/?api=1&query=${encodeURIComponent(targetLocation + " Brasov")}`;

  return (
    <section className="flex flex-col gap-5 rounded-xl bg-[#FFFBF4] w-full shadow-lg p-7 text-left">
      <div className="flex flex-row items-center">
        <div className="w-2 h-7 bg-amber-600 rounded-3xl mr-2" />
        <h3 className="text-amber-700 text-2xl font-bold">
          {isEvent ? "Planifică-ți Vizita" : "Informații Utile"}
        </h3>
      </div>

      {isEvent && (
        <button
          onClick={handleAddToCalendar}
          className="flex flex-row justify-center items-center gap-2 rounded-2xl bg-amber-600 p-2.5 hover:bg-amber-700 hover:cursor-pointer transition-all duration-300 text-white font-medium"
        >
          <Calendar className="w-5 h-5" />
          <span>Adaugă în Calendar</span>
        </button>
      )}

      <div className="flex flex-col gap-4 bg-white rounded-2xl p-5 border border-amber-200">
        <div className="flex flex-row items-center gap-2">
          <MapPin className="w-5 h-5 text-amber-800" />
          <h4 className="text-amber-800 text-lg font-semibold">
            Cum ajungi aici?
          </h4>
        </div>

        {targetLocation ? (
          <a
            href={eventLocationUrl}
            className="relative block w-full h-50 rounded-2xl overflow-hidden group border border-amber-100"
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              src={mapUrl}
              alt="imagineHarta"
            />
          </a>
        ) : (
          <div className="h-50 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200">
            <p className="text-gray-500 text-sm">
              Harta nu este disponibilă (adresă lipsă)
            </p>
          </div>
        )}
      </div>

      <a
        href={eventLocationUrl}
        target="_blank"
        rel="noreferrer"
        className="flex flex-row justify-center items-center gap-3 rounded-2xl bg-amber-600 p-2.5 text-white hover:cursor-pointer hover:bg-amber-700 transition-all duration-300 font-medium"
      >
        <Navigation className="w-5 h-5" />
        <span>{isEvent ? "Accesează locația" : "Deschide în Google Maps"}</span>
      </a>
    </section>
  );
};

export default ItemPlanner;
