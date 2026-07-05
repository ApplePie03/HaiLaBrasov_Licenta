const SubFeatureCard = (props) => {
  const Icon = props.icon;
  return (
    <div
      className={`col-span-1 row-span-1 gap-3 ${props.bgColor} flex flex-col justify-between items-start rounded-2xl p-7 hover:scale-[1.02] ${props.hoverBgColor} transition-all duration-300`}
    >
      <div className=" bg-white/40 h-12 w-12 md:h-20 md:w-20 rounded-2xl flex items-center justify-center">
        <Icon className="h-8 w-8 md:h-10 md:w-10 text-white" />
      </div>

      <div className="w-full text-left">
        <h3 className="text-white font-bold md:text-lg lg:text-xl">
          {props.header}
        </h3>
      </div>

      <div className="w-full text-left">
        <p className="text-white md:text-base lg:text-lg ">{props.text}</p>
      </div>
    </div>
  );
};

export default SubFeatureCard;
