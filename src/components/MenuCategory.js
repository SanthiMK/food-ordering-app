import ItemCard from "./ItemCard";

const MenuCategory = (props) => {
  const { expanded, menuCategory, setExpandedPanelIndex } = props;
  const { title, itemCards } = menuCategory?.card?.card;

  const handleClick = () => {
    setExpandedPanelIndex();
  };

  return (
    <div className="mb-5 bg-gray-100 shadow-amber-50 p-4 rounded-lg">
      <div
        className="cursor-pointer duration-100 transition-normal flex justify-between"
        onClick={handleClick}
      >
        <span className="font-bold text-lg">
          {title}({itemCards?.length})
        </span>
        <span>🔽</span>
      </div>
      {expanded && <ItemCard items={itemCards} />}
      {/* <Accordion defaultExpanded={true}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography component="span">
            {title}({itemCards?.length})
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          {
            <div>
              {itemCards?.map((itemCard) => (
                <div
                  key={itemCard?.card?.info?.id}
                  className="flex justify-between items-center py-5 border-b border-gray-100"
                >
                  <div className="flex items-center gap-4">
                    <img
                      className="w-24 h-20 object-cover rounded-md"
                      alt="Menu Item"
                      src={`${MENU_ITEM_IMAGE}${itemCard?.card?.info?.imageId}.jpg`}
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {itemCard?.card?.info?.name}
                      </h3>
                      <p className="text-base font-mono text-gray-600">
                        {itemCard?.card?.info?.description}
                      </p>
                      <p className="text-base font-medium text-green-600">
                        Rs.{" "}
                        {itemCard?.card?.info?.price / 100 ||
                          itemCard?.card?.info?.defaultPrice / 100}
                      </p>
                    </div>
                  </div>
                  <button className="py-2 px-6 border border-black rounded-md bg-white hover:bg-gray-50 transition-colors duration-200 font-medium">
                    ADD
                  </button>
                </div>
              ))}
            </div>
          }
        </AccordionDetails>
      </Accordion> */}
    </div>
  );
};

export default MenuCategory;
