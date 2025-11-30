import hamburgerMenuSvg from "../image/hamburgerMenu1.svg";

function HamburgerMenu({ isActive, setIsActive, setCurrentPage }) {
  return (
    <>
      <div
        className={`  bg-gray-700 w-55 h-129 absolute z-10 ${
          isActive ? "" : "-translate-x-full"
        }  `}
      >
        {/* hamburger icon */}
        <div className="w-full h-10 border-b border-black flex flex-row items-center">
          <img
            src={hamburgerMenuSvg}
            className="w-8 h-8 ml-3 hover:opacity-50 cursor-pointer"
            onClick={() => {
              isActive ? setIsActive(false) : setIsActive(true);
            }}
          />
        </div>

        {/* select page */}
        <div className="flex flex-col items-center">
          <span
            className="text-md font-bold text-black cursor-pointer mt-5 hover:opacity-50"
            onClick={() => {
              setCurrentPage("Log Page");
              setIsActive(false);
            }}
          >
            Log
          </span>
          <span
            className="text-md font-bold text-black cursor-pointer mt-5 hover:opacity-50"
            onClick={() => {
              setCurrentPage("Mission Page");
              setIsActive(false);
            }}
          >
            Mission
          </span>
          <span
            className="text-md font-bold text-black cursor-pointer mt-5 hover:opacity-50"
            onClick={() => {
              setCurrentPage("Reward Page");
              setIsActive(false);
            }}
          >
            Reward
          </span>
        </div>
      </div>
    </>
  );
}

export default HamburgerMenu;
