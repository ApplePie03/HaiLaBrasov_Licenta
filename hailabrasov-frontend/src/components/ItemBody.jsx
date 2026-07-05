import ItemDetails from "./ItemDetails";
import ItemPlanner from "./ItemPlanner";
import ItemReviews from "./ItemReviews";

const ItemBody = ({ item, isEvent = false }) => {
  if (!item) return null;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start max-w-[95vw] mx-auto lg:px-6 py-10">
      <div className="lg:col-span-2 space-y-12">
        <ItemDetails item={item} isEvent={isEvent} />

        <ItemReviews {...item} isEvent={isEvent} />
      </div>

      <aside className="lg:col-span-1 space-y-6">
        <ItemPlanner item={item} isEvent={isEvent} />
      </aside>
    </section>
  );
};

export default ItemBody;
